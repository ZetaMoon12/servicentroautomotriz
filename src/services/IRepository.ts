/**
 * @file src/services/IRepository.ts
 * @description Repository interface — defines the contract that ALL data repositories
 *              must fulfill, regardless of the underlying data source (WordPress, Mock, etc.).
 *
 * Design principle: Dependency Inversion
 * —————————————————————————————————————
 * The UI layer depends on this interface, NOT on concrete implementations.
 * This makes testing trivial (swap WordPressRepository for MockRepository)
 * and future migrations transparent (e.g., switching from REST to WPGraphQL).
 */

import type { VehicleService }  from '@models/VehicleService';
import type { ITestimonial }    from '@models/types';
import type { ICoverageZone }   from '@models/types';

export interface IServiceRepository {
  /**
   * Retrieves all published services from the CMS.
   * @returns Array of typed VehicleService instances (polymorphic)
   */
  getServices(): Promise<VehicleService[]>;

  /**
   * Retrieves a single service by its URL slug.
   * @param slug - The URL slug (e.g. "grua-vehiculo-liviano")
   * @returns     VehicleService instance or null if not found
   */
  getServiceBySlug(slug: string): Promise<VehicleService | null>;

  /**
   * Retrieves all customer testimonials.
   */
  getTestimonials(): Promise<ITestimonial[]>;

  /**
   * Retrieves all coverage zones with response time data.
   */
  getCoverageZones(): Promise<ICoverageZone[]>;
}
