import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Stripe from 'stripe';
import { PrismaService } from '../../common/prisma.service';
import { PromotionsService } from '../promotions/promotions.service';
import { ProductsService } from '../products/products.service';
import { OrderStatus, PaymentMethod } from '@glowher/db';

interface OrderItemInput {
  product_id: string;
  quantity: number;
}

interface CreateOrderDto {
  items: OrderItemInput[];
  delivery_address: string;
  payment_method: PaymentMethod;
  promo_code?: string;
}

@Injectable()
export class OrdersService {
  private stripe: Stripe;

  constructor(
    private prisma: PrismaService,
    private config: ConfigService,
    private promotionsService: PromotionsService,
    private productsService: ProductsService,
  ) {
    this.stripe = new Stripe(this.config.get('STRIPE_SECRET_KEY')!);
  }

  async create(customerId: string, dto: CreateOrderDto) {
    // 1. Fetch products and validate stock
    const products = await Promise.all(
      dto.items.map(async (item) => {
        const product = await this.productsService.findOne(item.product_id);
        if (product.stock_qty < item.quantity) {
          throw new BadRequestException(`Insufficient stock for "${product.name}"`);
        }
        return { product, quantity: item.quantity };
      }),
    );

    // 2. Calculate subtotal
    const subtotal = products.reduce(
      (sum, { product, quantity }) => sum + Number(product.price) * quantity,
      0,
    );

    // 3. Apply promo code if provided
    let discountAmount = 0;
    let promotionId: string | undefined;

    if (dto.promo_code) {
      const { promo, discount } = await this.promotionsService.validate(
        dto.promo_code,
        subtotal,
        'products',
      );
      discountAmount = discount;
      promotionId = promo.id;
    }

    const totalAmount = subtotal - discountAmount;

    // 4. Create Stripe PaymentIntent (only for card payments)
    let paymentIntentId: string | undefined;
    let clientSecret: string | undefined;

    if (dto.payment_method === 'card') {
      const intent = await this.stripe.paymentIntents.create({
        amount: Math.round(totalAmount * 100), // Stripe uses cents
        currency: 'lkr',
        metadata: { customerId },
      });
      paymentIntentId = intent.id;
      clientSecret = intent.client_secret!;
    }

    // 5. Create order + items in a transaction
    const order = await this.prisma.$transaction(async (tx) => {
      const created = await tx.order.create({
        data: {
          customer_id: customerId,
          total_amount: totalAmount,
          discount_amount: discountAmount > 0 ? discountAmount : null,
          status: dto.payment_method === 'cash' ? 'placed' : 'placed',
          payment_method: dto.payment_method,
          delivery_address: dto.delivery_address,
          promotion_id: promotionId ?? null,
          stripe_payment_intent_id: paymentIntentId ?? null,
          items: {
            create: products.map(({ product, quantity }) => ({
              product_id: product.id,
              quantity,
              unit_price: product.price,
            })),
          },
        },
        include: { items: { include: { product: true } } },
      });

      // Decrement stock
      await Promise.all(
        products.map(({ product, quantity }) =>
          tx.product.update({
            where: { id: product.id },
            data: { stock_qty: { decrement: quantity } },
          }),
        ),
      );

      return created;
    });

    // 6. Increment promo uses
    if (promotionId) {
      await this.promotionsService.incrementUses(promotionId);
    }

    return { order, clientSecret };
  }

  findByCustomer(customerId: string) {
    return this.prisma.order.findMany({
      where: { customer_id: customerId },
      include: { items: { include: { product: true } } },
      orderBy: { created_at: 'desc' },
    });
  }

  async findOne(id: string) {
    const order = await this.prisma.order.findUnique({
      where: { id },
      include: {
        items: { include: { product: true } },
        customer: { select: { full_name: true, email: true, phone: true } },
        promotion: true,
      },
    });
    if (!order) throw new NotFoundException('Order not found');
    return order;
  }

  findAll(page = 1, limit = 20, status?: OrderStatus) {
    return this.prisma.order.findMany({
      where: status ? { status } : {},
      include: {
        customer: { select: { full_name: true, email: true } },
        items: { include: { product: { select: { name: true } } } },
      },
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { created_at: 'desc' },
    });
  }

  async updateStatus(id: string, status: OrderStatus, trackingNumber?: string) {
    await this.findOne(id);
    return this.prisma.order.update({
      where: { id },
      data: { status, ...(trackingNumber ? { tracking_number: trackingNumber } : {}) },
    });
  }

  async cancel(id: string) {
    const order = await this.findOne(id);
    if (['delivered', 'cancelled'].includes(order.status)) {
      throw new BadRequestException('Order cannot be cancelled at this stage');
    }

    // Restore stock
    await Promise.all(
      order.items.map((item) =>
        this.productsService.restoreStock(item.product_id, item.quantity),
      ),
    );

    // Cancel Stripe PaymentIntent if present
    if (order.stripe_payment_intent_id) {
      await this.stripe.paymentIntents.cancel(order.stripe_payment_intent_id);
    }

    return this.prisma.order.update({ where: { id }, data: { status: 'cancelled' } });
  }

  async confirmPayment(paymentIntentId: string) {
    const order = await this.prisma.order.findFirst({
      where: { stripe_payment_intent_id: paymentIntentId },
    });
    if (!order) return;
    await this.prisma.order.update({
      where: { id: order.id },
      data: { status: 'processing' },
    });
  }

  async failPayment(paymentIntentId: string) {
    const order = await this.prisma.order.findFirst({
      where: { stripe_payment_intent_id: paymentIntentId },
    });
    if (!order) return;

    // Restore stock on payment failure
    const fullOrder = await this.findOne(order.id);
    await Promise.all(
      fullOrder.items.map((item) =>
        this.productsService.restoreStock(item.product_id, item.quantity),
      ),
    );

    await this.prisma.order.update({ where: { id: order.id }, data: { status: 'cancelled' } });
  }
}
