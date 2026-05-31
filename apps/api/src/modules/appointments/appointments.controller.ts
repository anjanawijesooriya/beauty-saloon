import { Controller, Get, Post, Patch, Body, Param, Query, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AppointmentsService } from './appointments.service';
import { AppointmentStatus } from '@glowher/db';

@Controller('appointments')
@UseGuards(AuthGuard('jwt'))
export class AppointmentsController {
  constructor(private appointmentsService: AppointmentsService) {}

  @Get()
  findAll(@Query('page') page = 1, @Query('status') status?: AppointmentStatus) {
    return this.appointmentsService.findAll(+page, 20, status);
  }

  @Get('my')
  findMine(@Request() req: { user: { id: string } }) {
    return this.appointmentsService.findByCustomer(req.user.id);
  }

  @Post()
  create(
    @Request() req: { user: { id: string } },
    @Body() body: { stylist_id: string; service_id: string; scheduled_at: string; notes?: string }
  ) {
    return this.appointmentsService.create(req.user.id, {
      ...body,
      scheduled_at: new Date(body.scheduled_at),
    });
  }

  @Patch(':id/status')
  updateStatus(@Param('id') id: string, @Body() body: { status: AppointmentStatus }) {
    return this.appointmentsService.updateStatus(id, body.status);
  }

  @Patch(':id/cancel')
  cancel(@Param('id') id: string) {
    return this.appointmentsService.cancel(id);
  }
}
