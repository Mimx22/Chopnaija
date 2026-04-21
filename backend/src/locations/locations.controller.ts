import { Controller, Get } from '@nestjs/common';
import { LocationsService } from './locations.service';

@Controller('locations')
export class LocationsController {
  constructor(private readonly locationsService: LocationsService) {}

  // GET /locations — returns everything
  @Get()
  getAll() {
    return this.locationsService.getAll();
  }

  // GET /locations/federal-universities
  @Get('federal-universities')
  getFederalUniversities() {
    return this.locationsService.getFederalUniversities();
  }

  // GET /locations/state-universities
  @Get('state-universities')
  getStateUniversities() {
    return this.locationsService.getStateUniversities();
  }

  // GET /locations/polytechnics
  @Get('polytechnics')
  getPolytechnics() {
    return this.locationsService.getPolytechnics();
  }

  // GET /locations/cities
  @Get('cities')
  getCities() {
    return this.locationsService.getCities();
  }
}
