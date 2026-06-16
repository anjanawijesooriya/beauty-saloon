import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma.service';
import { ProductCategory } from '@glowher/db';

interface ProductDto {
  name: string;
  category: ProductCategory;
  description: string;
  price: number;
  cost_price?: number;
  stock_qty?: number;
  low_stock_threshold?: number;
  image_urls?: string[];
}

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  findAll(category?: ProductCategory) {
    return this.prisma.product.findMany({
      where: { is_active: true, ...(category ? { category } : {}) },
      orderBy: { name: 'asc' },
    });
  }

  async findOne(id: string) {
    const product = await this.prisma.product.findUnique({ where: { id } });
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  create(dto: ProductDto) {
    return this.prisma.product.create({ data: dto });
  }

  async update(id: string, dto: Partial<ProductDto>) {
    await this.findOne(id);
    return this.prisma.product.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.product.update({ where: { id }, data: { is_active: false } });
  }

  getLowStock() {
    return this.prisma.$queryRaw<any[]>`
      SELECT * FROM products
      WHERE is_active = true AND stock_qty <= low_stock_threshold
      ORDER BY stock_qty ASC
    `;
  }

  async decrementStock(id: string, qty: number) {
    const product = await this.findOne(id);
    if (product.stock_qty < qty) {
      throw new BadRequestException(`Insufficient stock for "${product.name}"`);
    }
    return this.prisma.product.update({
      where: { id },
      data: { stock_qty: { decrement: qty } },
    });
  }

  async restoreStock(id: string, qty: number) {
    return this.prisma.product.update({
      where: { id },
      data: { stock_qty: { increment: qty } },
    });
  }
}
