import { Controller, Get, Param, Query } from '@nestjs/common';
import { StylistsService } from './stylists.service';

@Controller('stylists')
export class StylistsController {
  constructor(private stylistsService: StylistsService) {}

  @Get()
  findAll() {
    return this.stylistsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.stylistsService.findOne(id);
  }

  @Get(':id/slots')
  getSlots(@Param('id') id: string, @Query('date') dateStr: string) {
    return this.stylistsService.getAvailableSlots(id, new Date(dateStr));
  }
}
