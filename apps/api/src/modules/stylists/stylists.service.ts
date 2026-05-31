import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma.service';

@Injectable()
export class StylistsService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.stylist.findMany({
      where: { is_active: true },
      include: { user: { select: { full_name: true, avatar_url: true, email: true } }, portfolio: true },
      orderBy: { avg_rating: 'desc' },
    });
  }

  findOne(id: string) {
    return this.prisma.stylist.findUnique({
      where: { id },
      include: {
        user: { select: { full_name: true, avatar_url: true, email: true, phone: true } },
        portfolio: true,
        reviews: {
          where: { is_visible: true },
          include: { customer: { select: { full_name: true, avatar_url: true } } },
          orderBy: { created_at: 'desc' },
          take: 10,
        },
      },
    });
  }

  getAvailableSlots(stylistId: string, date: Date) {
    // Returns booked appointments on the given date
    return this.prisma.appointment.findMany({
      where: {
        stylist_id: stylistId,
        scheduled_at: {
          gte: new Date(date.setHours(0, 0, 0, 0)),
          lt: new Date(date.setHours(23, 59, 59, 999)),
        },
        status: { notIn: ['cancelled', 'no_show'] },
      },
      select: { scheduled_at: true, duration_min: true },
    });
  }
}
