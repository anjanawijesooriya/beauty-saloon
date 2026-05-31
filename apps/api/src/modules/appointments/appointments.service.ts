import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma.service';
import { AppointmentStatus } from '@glowher/db';
import { addMinutes } from 'date-fns';

@Injectable()
export class AppointmentsService {
  constructor(private prisma: PrismaService) {}

  async create(customerId: string, data: {
    stylist_id: string;
    service_id: string;
    scheduled_at: Date;
    notes?: string;
  }) {
    const service = await this.prisma.service.findUnique({ where: { id: data.service_id } });
    if (!service) throw new BadRequestException('Service not found');

    // Conflict check
    const endTime = addMinutes(new Date(data.scheduled_at), service.duration_min);
    const conflict = await this.prisma.appointment.findFirst({
      where: {
        stylist_id: data.stylist_id,
        status: { notIn: ['cancelled', 'no_show'] },
        AND: [
          { scheduled_at: { lt: endTime } },
          {
            // appointment end overlaps requested start
            scheduled_at: {
              gt: new Date(new Date(data.scheduled_at).getTime() - service.duration_min * 60000),
            },
          },
        ],
      },
    });

    if (conflict) throw new BadRequestException('Time slot is not available');

    return this.prisma.appointment.create({
      data: {
        customer_id: customerId,
        stylist_id: data.stylist_id,
        service_id: data.service_id,
        scheduled_at: new Date(data.scheduled_at),
        duration_min: service.duration_min,
        notes: data.notes,
        status: 'pending',
      },
      include: { service: true, stylist: { include: { user: true } } },
    });
  }

  findByCustomer(customerId: string) {
    return this.prisma.appointment.findMany({
      where: { customer_id: customerId },
      include: { service: true, stylist: { include: { user: { select: { full_name: true, avatar_url: true } } } } },
      orderBy: { scheduled_at: 'desc' },
    });
  }

  findAll(page = 1, limit = 20, status?: AppointmentStatus) {
    return this.prisma.appointment.findMany({
      where: status ? { status } : {},
      include: {
        customer: { select: { full_name: true, email: true } },
        stylist: { include: { user: { select: { full_name: true } } } },
        service: true,
      },
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { scheduled_at: 'desc' },
    });
  }

  updateStatus(id: string, status: AppointmentStatus) {
    return this.prisma.appointment.update({ where: { id }, data: { status } });
  }

  cancel(id: string) {
    return this.updateStatus(id, 'cancelled');
  }
}
