/**
 * @file src/models/VehicleService.ts
 * @description Abstract base class for all vehicle service types.
 *
 * Design pattern: Template Method + Polymorphism
 * —————————————————————————————————————————————
 * Each concrete subclass MUST implement the abstract methods, which define
 * the unique visual identity and capabilities of that service type.
 * The <ServiceCard /> component calls these methods without knowing the
 * concrete type — true polymorphism, no if/else required.
 */

import type { CardStyleConfig, ServiceType } from './types';

export abstract class VehicleService {
  // ─── Public Properties ─────────────────────────────────────────────────
  readonly id:          number;
  readonly slug:        string;
  readonly title:       string;
  readonly description: string;
  readonly excerpt:     string;
  readonly priceFrom:   number | null;
  readonly imageUrl:    string | null;
  readonly imageAlt:    string;

  constructor(params: {
    id:          number;
    slug:        string;
    title:       string;
    description: string;
    excerpt:     string;
    priceFrom?:  number | null;
    imageUrl?:   string | null;
    imageAlt?:   string;
  }) {
    this.id          = params.id;
    this.slug        = params.slug;
    this.title       = params.title;
    this.description = params.description;
    this.excerpt     = params.excerpt;
    this.priceFrom   = params.priceFrom ?? null;
    this.imageUrl    = params.imageUrl  ?? null;
    this.imageAlt    = params.imageAlt  ?? params.title;
  }

  // ─── Abstract Methods (Polymorphic Interface) ───────────────────────────

  /** Returns the discriminated type identifier of this service */
  abstract getType(): ServiceType;

  /**
   * Returns the SVG icon identifier string.
   * Used by <ServiceCard /> to select the correct inline SVG.
   */
  abstract getIconName(): string;

  /**
   * Returns Tailwind CSS configuration for the card's visual identity.
   * Each subclass defines its own color palette — NO if/else in the component.
   */
  abstract getCardStyle(): CardStyleConfig;

  /**
   * Returns a list of key capabilities/features for this service type.
   * Rendered as bullet points inside the service card modal/detail.
   */
  abstract getCapabilities(): string[];

  /**
   * Returns the formatted price string. Subclasses can override
   * to apply custom units (e.g., "Desde $250.000" vs "Cotización personalizada").
   */
  getFormattedPrice(): string {
    if (this.priceFrom === null) return 'Cotización personalizada';
    return `Desde $${this.priceFrom.toLocaleString('es-CO')}`;
  }

  /**
   * Returns the WhatsApp deep-link message for this specific service.
   * Allows each service to customize the inquiry pre-fill message.
   */
  getWhatsAppMessage(): string {
    return `Hola, necesito el servicio de *${this.title}*. ¿Pueden ayudarme?`;
  }
}
