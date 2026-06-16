import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ProductsService } from './products.service';
import { RolesGuard } from '../../common/roles.guard';
import { Roles } from '../../common/roles.decorator';
import { ProductCategory } from '@glowher/db';

@Controller('products')
export class ProductsController {
  constructor(private productsService: ProductsService) {}

  @Get()
  findAll(@Query('category') category?: ProductCategory) {
    return this.productsService.findAll(category);
  }

  @Get('low-stock')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  getLowStock() {
    return this.productsService.getLowStock();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(id);
  }

  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  create(@Body() body: {
    name: string;
    category: ProductCategory;
    description: string;
    price: number;
    cost_price?: number;
    stock_qty?: number;
    low_stock_threshold?: number;
    image_urls?: string[];
  }) {
    return this.productsService.create(body);
  }

  @Patch(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  update(@Param('id') id: string, @Body() body: Partial<{
    name: string;
    category: ProductCategory;
    description: string;
    price: number;
    cost_price: number;
    stock_qty: number;
    low_stock_threshold: number;
    image_urls: string[];
  }>) {
    return this.productsService.update(id, body);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  remove(@Param('id') id: string) {
    return this.productsService.remove(id);
  }
}
