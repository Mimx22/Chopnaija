import { Controller, Get, Post, Delete, Query, Param, Body } from '@nestjs/common';
import { MealsService } from './meals.service';
import { Meal } from './schemas/meal.schema';

@Controller('meals')
export class MealsController {
  constructor(private readonly mealsService: MealsService) {}

  @Get()
  async findAll(
    @Query('city') city?: string,
    @Query('area') area?: string,
    @Query('street') street?: string,
    @Query('vendorId') vendorId?: string,
  ): Promise<any[]> {
    return this.mealsService.findAll({ city, area, street, vendorId });
  }

  /**
   * POST /meals
   * Vendor creates a new meal. vendorId must be sent in the body.
   */
  @Post()
  async create(@Body() body: Partial<Meal>): Promise<Meal> {
    return this.mealsService.createMeal(body);
  }

  /**
   * DELETE /meals/:id
   * Vendor deletes one of their meals.
   */
  @Delete(':id')
  async delete(@Param('id') id: string): Promise<{ deleted: boolean }> {
    return this.mealsService.deleteMeal(id);
  }
}
