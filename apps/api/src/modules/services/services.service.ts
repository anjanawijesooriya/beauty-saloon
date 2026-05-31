import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma.service';
import { ServiceCategory } from '@glowher/db';

@Injectable()
export class ServicesService {
  constructor(private prisma: PrismaService) {}

  findAll(category?: ServiceCategory) {
    return this.prisma.service.findMany({
      where: { is_active: true, ...(category ? { category } : {}) },
      orderBy: { name: 'asc' },
    });
  }

  findOne(id: string) {
    return this.prisma.service.findUnique({ where: { id }, include: { addons: true } });
  }

  create(data: { name: string; category: ServiceCategory; description: string; duration_min: number; price: number; image_url?: string }) {
    return this.prisma.service.create({ data });
  }

  update(id: string, data: Partial<{ name: string; description: string; duration_min: number; price: number; is_active: boolean }>) {
    return this.prisma.service.update({ where: { id }, data });
  }

  remove(id: string) {
    return this.prisma.service.update({ where: { id }, data: { is_active: false } });
  }
}
