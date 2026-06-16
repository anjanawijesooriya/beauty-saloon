import { Module } from '@nestjs/common';
import { StripeController } from './stripe.controller';
import { OrdersModule } from '../orders/orders.module';

@Module({
  imports: [OrdersModule],
  controllers: [StripeController],
})
export class WebhooksModule {}
