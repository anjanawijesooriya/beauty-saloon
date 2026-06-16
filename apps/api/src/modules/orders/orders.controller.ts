import { Controller, Get, Post, Patch, Body, Param, Query, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { OrdersService } from './orders.service';
import { RolesGuard } from '../../common/roles.guard';
import { Roles } from '../../common/roles.decorator';
import { OrderStatus, PaymentMethod } from '@glowher/db';

@Controller('orders')
@UseGuards(AuthGuard('jwt'))
export class OrdersController {
  constructor(private ordersService: OrdersService) {}

  @Post()
  create(
    @Request() req: { user: { id: string } },
    @Body() body: {
      items: { product_id: string; quantity: number }[];
      delivery_address: string;
      payment_method: PaymentMethod;
      promo_code?: string;
    },
  ) {
    return this.ordersService.create(req.user.id, body);
  }

  @Get('my')
  findMine(@Request() req: { user: { id: string } }) {
    return this.ordersService.findByCustomer(req.user.id);
  }

  @Get()
  @UseGuards(RolesGuard)
  @Roles('admin')
  findAll(@Query('page') page = 1, @Query('status') status?: OrderStatus) {
    return this.ordersService.findAll(+page, 20, status);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ordersService.findOne(id);
  }

  @Patch(':id/status')
  @UseGuards(RolesGuard)
  @Roles('admin')
  updateStatus(
    @Param('id') id: string,
    @Body() body: { status: OrderStatus; tracking_number?: string },
  ) {
    return this.ordersService.updateStatus(id, body.status, body.tracking_number);
  }

  @Patch(':id/cancel')
  cancel(@Param('id') id: string) {
    return this.ordersService.cancel(id);
  }
}
