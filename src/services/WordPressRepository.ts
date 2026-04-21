/**
 * @file src/services/WordPressRepository.ts
 * @description Concrete repository implementation backed by WordPress REST API.
 *
 * Activate this repository by setting USE_MOCK=false and WP_API_URL in .env.
 *
 * WordPress Custom Post Types required:
 *  - `services`       → Servicios de grúas (with ACF fields: service_type, price_from, capabilities)
 *  - `testimonials`   → Testimonios de clientes (with ACF: rating, customer_name, customer_location)
 *  - `coverage-zones` → Zonas de cobertura (with ACF: avg_response_time_minutes, is_primary)
 */

import type { IServiceRepository }      from './IRepository';
import type {
  WPServiceResponse,
  WPTestimonialResponse,
  WPCoverageZoneResponse,
  ITestimonial,
  ICoverageZone,
} from '@models/types';
import type { VehicleService }           from '@models/VehicleService';
import { ServiceFactory }                from '@models/ServiceFactory';
import { wpFetch, WP_ENDPOINTS }         from './wp-api';

export class WordPressRepository implements IServiceRepository {
  // Simple in-memory cache to avoid refetching during SSG
  private readonly cache = new Map<string, unknown>();

  private async fetchWithCache<T>(key: string, fetcher: () => Promise<T>): Promise<T> {
    if (this.cache.has(key)) {
      return this.cache.get(key) as T;
    }
    const data = await fetcher();
    this.cache.set(key, data);
    return data;
  }

  async getServices(): Promise<VehicleService[]> {
    return this.fetchWithCache('services', async () => {
      const raw = await wpFetch<WPServiceResponse[]>(WP_ENDPOINTS.services);
      return ServiceFactory.createMany(raw);
    });
  }

  async getServiceBySlug(slug: string): Promise<VehicleService | null> {
    const allServices = await this.getServices();
    return allServices.find(s => s.slug === slug) ?? null;
  }

  async getTestimonials(): Promise<ITestimonial[]> {
    return this.fetchWithCache('testimonials', async () => {
      const raw = await wpFetch<WPTestimonialResponse[]>(WP_ENDPOINTS.testimonials);
      return raw.map((item): ITestimonial => ({
        id:               item.id,
        customerName:     item.acf?.customer_name  ?? item.title.rendered,
        customerLocation: item.acf?.customer_location ?? 'Bogotá',
        rating:           item.acf?.rating ?? 5,
        text:             item.excerpt.rendered.replace(/<[^>]*>/g, '').trim(),
        serviceType:      item.acf?.service_type   ?? 'light-vehicle',
      }));
    });
  }

  async getCoverageZones(): Promise<ICoverageZone[]> {
    return this.fetchWithCache('coverage', async () => {
      const raw = await wpFetch<WPCoverageZoneResponse[]>(WP_ENDPOINTS.coverage);
      return raw.map((item): ICoverageZone => ({
        id:                 item.id,
        slug:               item.slug,
        name:               item.title.rendered,
        avgResponseMinutes: item.acf?.avg_response_time_minutes ?? 30,
        isPrimary:          item.acf?.is_primary ?? false,
      }));
    });
  }
}
