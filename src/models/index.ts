/**
 * @file src/models/index.ts
 * @description Barrel export for all domain models.
 *
 * Usage:
 *   import { VehicleService, ServiceFactory, type ITestimonial } from '@models/index';
 *
 * When adding new models:
 *   1. Create the file in src/models/
 *   2. Add the export line below — done.
 */

// ─── Abstract Base ──────────────────────────────────────────────────────────
export { VehicleService } from './VehicleService';

// ─── Concrete Service Classes ────────────────────────────────────────────────
export { LightVehicleService }   from './LightVehicleService';
export { HeavyMachineryService } from './HeavyMachineryService';
export { MotorcycleService }     from './MotorcycleService';
export { RoadRescueService }     from './RoadRescueService';
export { BoomCraneService }      from './BoomCraneService';

// ─── Factory ─────────────────────────────────────────────────────────────────
export { ServiceFactory } from './ServiceFactory';

// ─── Types & Interfaces ───────────────────────────────────────────────────────
export type {
  ServiceType,
  CardStyleConfig,
  WPServiceResponse,
  WPTestimonialResponse,
  WPCoverageZoneResponse,
  ITestimonial,
  ICoverageZone,
  IContactFormData,
  ITrustStat,
} from './types';
