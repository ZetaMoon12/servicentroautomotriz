/**
 * @file src/models/HeavyMachineryService.ts
 * @description Concrete service for heavy machinery (tractors, cranes, trucks > 3.5t).
 */

import { VehicleService } from './VehicleService';
import type { CardStyleConfig, ServiceType } from './types';

export class HeavyMachineryService extends VehicleService {
  getType(): ServiceType {
    return 'heavy-machinery';
  }

  getIconName(): string {
    return 'truck';
  }

  getCardStyle(): CardStyleConfig {
    return {
      gradientClasses: 'from-amber-900 via-amber-800 to-yellow-700',
      accentClass:     'text-amber-300 border-amber-400',
      badgeClass:      'bg-amber-500/20 text-amber-200',
      badgeLabel:      'Maquinaria Pesada',
    };
  }

  getCapabilities(): string[] {
    return [
      'Camiones, tractocamiones y buses',
      'Maquinaria de construcción e industrial',
      'Capacidad de carga superior a 3.5 toneladas',
      'Equipo especializado de rescate pesado',
      'Operadores certificados con experiencia',
      'Coordinación con autoridades de tránsito',
    ];
  }

  override getFormattedPrice(): string {
    return 'Cotización según peso/ruta';
  }

  override getWhatsAppMessage(): string {
    return `Hola, necesito asistencia para *maquinaria pesada* (camión/tractor/bus). ¿Pueden ayudarme?`;
  }
}
