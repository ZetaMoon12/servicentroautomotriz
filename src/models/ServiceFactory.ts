/**
 * @file src/models/ServiceFactory.ts
 * @description Factory Method pattern — creates the correct VehicleService subclass
 *              based on the `service_type` value from the WordPress ACF field.
 *
 * Adding a new service type:
 *  1. Create a new class extending VehicleService
 *  2. Add the new type to ServiceType union in types.ts
 *  3. Add a case to the switch below
 *  — The UI requires NO changes.
 */

import type { WPServiceResponse, ServiceType } from './types';
import { VehicleService }       from './VehicleService';
import { LightVehicleService }  from './LightVehicleService';
import { HeavyMachineryService } from './HeavyMachineryService';
import { MotorcycleService }    from './MotorcycleService';
import { RoadRescueService }    from './RoadRescueService';
import { BoomCraneService }     from './BoomCraneService';

/** Helper to strip HTML tags returned by WordPress rendered fields */
const stripHtml = (html: string): string =>
  html.replace(/<[^>]*>/g, '').trim();

export class ServiceFactory {
  /**
   * Creates the appropriate VehicleService subclass from a raw WordPress REST API response.
   *
   * @param wpData - Raw response object from the WP REST API
   * @returns      A concrete VehicleService instance
   */
  static create(wpData: WPServiceResponse): VehicleService {
    const params = {
      id:          wpData.id,
      slug:        wpData.slug,
      title:       stripHtml(wpData.title.rendered),
      description: stripHtml(wpData.content.rendered),
      excerpt:     stripHtml(wpData.excerpt.rendered),
      priceFrom:   wpData.acf?.price_from ?? null,
      imageUrl:    wpData._embedded?.['wp:featuredmedia']?.[0]?.source_url ?? null,
      imageAlt:    wpData._embedded?.['wp:featuredmedia']?.[0]?.alt_text ?? '',
    };

    const type: ServiceType = wpData.acf?.service_type ?? 'light-vehicle';

    switch (type) {
      case 'light-vehicle':    return new LightVehicleService(params);
      case 'heavy-machinery':  return new HeavyMachineryService(params);
      case 'motorcycle':       return new MotorcycleService(params);
      case 'road-rescue':      return new RoadRescueService(params);
      case 'boom-crane':       return new BoomCraneService(params);
      default:
        // TypeScript exhaustive check — if a new type is added without a case, this will error
        const _exhaustive: never = type;
        throw new Error(`Unknown service type: ${_exhaustive}`);
    }
  }

  /**
   * Batch-creates service instances from an array of WP responses.
   * Used by the repository layer when fetching all services.
   */
  static createMany(wpDataArray: WPServiceResponse[]): VehicleService[] {
    return wpDataArray.map(ServiceFactory.create);
  }
}
