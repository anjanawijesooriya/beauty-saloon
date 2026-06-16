import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma.service';
import { PromotionType, PromotionTarget } from '@glowher/db';

interface CreatePromotionDto {
  code: string;
  type: PromotionType;
  value: number;
  applies_to: PromotionTarget;
  min_order_value?: number;
  max_uses?: number;
  valid_from: Date;
  valid_until: Date;
}

@Injectable()
export class PromotionsService {
  constructor(private prisma: PrismaService) {}

  async validate(code: string, orderAmount: number, target: PromotionTarget) {
    const promo = await this.prisma.promotion.findUnique({ where: { code: code.toUpperCase() } });
    if (!promo || !promo.is_active) throw new BadRequestException('Invalid or expired promo code');

    const now = new Date();
    if (now < promo.valid_from || now > promo.valid_until) {
      throw new BadRequestException('Promo code is not valid at this time');
    }

    if (promo.max_uses !== null && promo.uses_count >= promo.max_uses) {
      throw new BadRequestException('Promo code has reached its usage limit');
    }

    if (promo.applies_to !== 'both' && promo.applies_to !== target) {
      throw new BadRequestException('Promo code is not applicable for this order type');
    }

    if (promo.min_order_value !== null && orderAmount < Number(promo.min_order_value)) {
      throw new BadRequestException(
        `Minimum order value of LKR ${promo.min_order_value} required for this code`,
      );
    }

    const discount =
      promo.type === 'percentage'
        ? (orderAmount * Number(promo.value)) / 100
        : Number(promo.value);

    return { promo, discount: Math.min(discount, orderAmount) };
  }

  findAll() {
    return this.prisma.promotion.findMany({ orderBy: { valid_until: 'desc' } });
  }

  async findOne(id: string) {
    const promo = await this.prisma.promotion.findUnique({ where: { id } });
    if (!promo) throw new NotFoundException('Promotion not found');
    return promo;
  }

  create(dto: CreatePromotionDto) {
    return this.prisma.promotion.create({
      data: { ...dto, code: dto.code.toUpperCase() },
    });
  }

  async update(id: string, dto: Partial<CreatePromotionDto>) {
    await this.findOne(id);
    return this.prisma.promotion.update({ where: { id }, data: dto });
  }

  async deactivate(id: string) {
    await this.findOne(id);
    return this.prisma.promotion.update({ where: { id }, data: { is_active: false } });
  }

  incrementUses(id: string) {
    return this.prisma.promotion.update({
      where: { id },
      data: { uses_count: { increment: 1 } },
    });
  }
}
