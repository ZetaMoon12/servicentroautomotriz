/**
 * @file src/models/types.ts
 * @description Core domain interfaces and types for the Grúas 24 Horas application.
 *              These interfaces define the contract between the data layer and the UI.
 */

// ─── Service Types ──────────────────────────────────────────────────────────

/**
 * Discriminated union of all available service categories.
 * Used by ServiceFactory to instantiate the correct concrete class.
 */
export type ServiceType =
  | 'light-vehicle'
  | 'heavy-machinery'
  | 'motorcycle'
  | 'road-rescue'
  | 'boom-crane';

/**
 * Visual configuration returned by each VehicleService subclass.
 * Drives the polymorphic rendering in <ServiceCard />.
 */
export interface CardStyleConfig {
  /** Tailwind v4 background gradient classes */
  gradientClasses: string;
  /** Tailwind v4 accent/highlight color class for borders & text */
  accentClass: string;
  /** Tailwind v4 badge background class */
  badgeClass: string;
  /** Label displayed on the card badge */
  badgeLabel: string;
}

// ─── WordPress REST API Response Shapes ─────────────────────────────────────

/** Raw response shape returned by WordPress REST API for a service post */
export interface WPServiceResponse {
  id: number;
  slug: string;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  acf?: {
    service_type?: ServiceType;
    price_from?: number;
    capabilities?: string[];
    icon_name?: string;
    coverage_area?: string;
  };
  _embedded?: {
    'wp:featuredmedia'?: Array<{
      source_url: string;
      alt_text: string;
    }>;
  };
}

/** Raw response shape for WordPress testimonial posts */
export interface WPTestimonialResponse {
  id: number;
  title: { rendered: string };
  acf?: {
    rating?: number;
    customer_name?: string;
    customer_location?: string;
    service_type?: ServiceType;
  };
  excerpt: { rendered: string };
}

/** Raw response shape for WordPress coverage zone posts */
export interface WPCoverageZoneResponse {
  id: number;
  slug: string;
  title: { rendered: string };
  acf?: {
    avg_response_time_minutes?: number;
    is_primary?: boolean;
  };
}

// ─── Domain Models (UI-ready, decoupled from WP) ───────────────────────────

/** Testimonial as used by the UI */
export interface ITestimonial {
  id: number;
  customerName: string;
  customerLocation: string;
  rating: number;        // 1–5
  text: string;
  serviceType: ServiceType;
}

/** Coverage zone as used by the UI */
export interface ICoverageZone {
  id: number;
  slug: string;
  name: string;
  avgResponseMinutes: number;
  isPrimary: boolean;
}

/** Contact form submission shape */
export interface IContactFormData {
  name: string;
  phone: string;
  vehicleType: string;
  originLocation: string;
  destinationLocation: string;
  message: string;
}

/** Stats shown in the Trust section */
export interface ITrustStat {
  value: string;
  label: string;
  icon: string;
}
