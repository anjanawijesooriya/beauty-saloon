import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  findByEmail(email: string) {
    return this.prisma.user.findUnique({ where: { email } });
  }

  findById(id: string) {
    return this.prisma.user.findUnique({ where: { id }, include: { stylist_profile: true } });
  }

  create(data: {
    full_name: string;
    email: string;
    phone?: string;
    password_hash: string;
    referral_code: string;
  }) {
    return this.prisma.user.create({ data });
  }

  findAll(page = 1, limit = 20) {
    return this.prisma.user.findMany({
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { created_at: 'desc' },
      select: { id: true, full_name: true, email: true, phone: true, role: true, loyalty_points: true, created_at: true },
    });
  }

  count() {
    return this.prisma.user.count();
  }
}
