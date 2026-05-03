/**
 * @file src/models/BoomCraneService.ts
 * @description Concrete service for boom cranes (grúas pluma).
 *              Used for vehicle rescue, container lifting, and special operations.
 */

import { VehicleService } from './VehicleService';
import type { CardStyleConfig, ServiceType } from './types';

export class BoomCraneService extends VehicleService {
  getType(): ServiceType {
    return 'boom-crane';
  }

  getIconName(): string {
    return 'crane';
  }

  getCardStyle(): CardStyleConfig {
    return {
      gradientClasses: 'from-red-950 via-red-900 to-orange-800',
      accentClass:     'text-orange-300 border-orange-400',
      badgeClass:      'bg-orange-500/20 text-orange-200',
      badgeLabel:      'Grúas Pluma',
    };
  }

  getCapabilities(): string[] {
    return [
      'Rescate de vehículos volcados o atrapados',
      'Carga y descarga de containers',
      'Izaje de maquinaria industrial',
      'Operaciones en espacios reducidos',
      'Grúas pluma de diferentes capacidades',
      'Personal certificado para trabajo en alturas',
    ];
  }

  override getFormattedPrice(): string {
    return 'Cotización según operación';
  }

  override getWhatsAppMessage(): string {
    return `Hola, necesito una *grúa pluma* para una operación especial. ¿Pueden cotizarme?`;
  }
}
