import { Injectable } from '@nestjs/common';
import {
  federalUniversities,
  stateUniversities,
  polytechnics,
  cities,
  areasByCity,
} from './locations.data';

@Injectable()
export class LocationsService {
  getAll() {
    return {
      federalUniversities,
      stateUniversities,
      polytechnics,
      cities,
      areasByCity,
    };
  }

  getFederalUniversities() {
    return federalUniversities;
  }

  getStateUniversities() {
    return stateUniversities;
  }

  getPolytechnics() {
    return polytechnics;
  }

  getCities() {
    return cities;
  }

  getAreasByCity() {
    return areasByCity;
  }
}
