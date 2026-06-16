import { Controller, Post, Headers, Req, BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Stripe from 'stripe';
import { OrdersService } from '../orders/orders.service';
import { Request } from 'express';

@Controller('webhooks')
export class StripeController {
  private stripe: Stripe;

  constructor(
    private config: ConfigService,
    private ordersService: OrdersService,
  ) {
    this.stripe = new Stripe(this.config.get('STRIPE_SECRET_KEY')!);
  }

  @Post('stripe')
  async handleStripeWebhook(
    @Headers('stripe-signature') sig: string,
    @Req() req: Request,
  ) {
    const webhookSecret = this.config.get('STRIPE_WEBHOOK_SECRET')!;
    let event: Stripe.Event;

    try {
      event = this.stripe.webhooks.constructEvent(
        (req as any).rawBody,
        sig,
        webhookSecret,
      );
    } catch {
      throw new BadRequestException('Webhook signature verification failed');
    }

    switch (event.type) {
      case 'payment_intent.succeeded': {
        const intent = event.data.object as Stripe.PaymentIntent;
        await this.ordersService.confirmPayment(intent.id);
        break;
      }
      case 'payment_intent.payment_failed': {
        const intent = event.data.object as Stripe.PaymentIntent;
        await this.ordersService.failPayment(intent.id);
        break;
      }
    }

    return { received: true };
  }
}
