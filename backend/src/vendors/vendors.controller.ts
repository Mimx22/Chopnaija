import { Controller, Get, Post, Param, Query, Body } from '@nestjs/common';
import { VendorsService } from './vendors.service';
import { Vendor } from './schemas/vendor.schema';

@Controller('vendors')
export class VendorsController {
  constructor(private readonly vendorsService: VendorsService) {}

  @Get()
  async findAll(
    @Query('city') city?: string,
    @Query('area') area?: string,
    @Query('street') street?: string,
  ): Promise<any[]> {
    return this.vendorsService.findAll(city, area, street);
  }

  /**
   * POST /vendors/login
   * Simple MVP vendor authentication — email/phone + accessCode.
   * This route MUST be declared before @Get(':id') to avoid conflict.
   */
  @Post('login')
  async login(@Body() body: { identifier: string; accessCode: string }) {
    return this.vendorsService.login(body.identifier, body.accessCode);
  }

  @Get(':id')
  async findOneWithMeals(@Param('id') id: string) {
    return this.vendorsService.findOneWithMeals(id);
  }
}

