import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma.service';
import { ProductCategory } from '@glowher/db';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  findAll(category?: ProductCategory) {
    return this.prisma.product.findMany({
      where: { is_active: true, ...(category ? { category } : {}) },
      orderBy: { name: 'asc' },
    });
  }

  findOne(id: string) {
    return this.prisma.product.findUnique({ where: { id } });
  }

  getLowStock() {
    // Returns products where stock has dropped at or below the configured threshold
    return this.prisma.$queryRaw`
      SELECT * FROM products
      WHERE is_active = true AND stock_qty <= low_stock_threshold
      ORDER BY stock_qty ASC
    `;
  }
}
