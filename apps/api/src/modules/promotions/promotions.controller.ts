import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { PromotionsService } from './promotions.service';
import { RolesGuard } from '../../common/roles.guard';
import { Roles } from '../../common/roles.decorator';
import { PromotionTarget, PromotionType } from '@glowher/db';

@Controller('promotions')
export class PromotionsController {
  constructor(private promotionsService: PromotionsService) {}

  @Post('validate')
  @UseGuards(AuthGuard('jwt'))
  validate(
    @Body() body: { code: string; order_amount: number; target: PromotionTarget },
  ) {
    return this.promotionsService.validate(body.code, body.order_amount, body.target);
  }

  @Get()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  findAll() {
    return this.promotionsService.findAll();
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  findOne(@Param('id') id: string) {
    return this.promotionsService.findOne(id);
  }

  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  create(
    @Body() body: {
      code: string;
      type: PromotionType;
      value: number;
      applies_to: PromotionTarget;
      min_order_value?: number;
      max_uses?: number;
      valid_from: string;
      valid_until: string;
    },
  ) {
    return this.promotionsService.create({
      ...body,
      valid_from: new Date(body.valid_from),
      valid_until: new Date(body.valid_until),
    });
  }

  @Patch(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  update(@Param('id') id: string, @Body() body: any) {
    return this.promotionsService.update(id, body);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  deactivate(@Param('id') id: string) {
    return this.promotionsService.deactivate(id);
  }
}
