/**
 * @file src/models/LightVehicleService.ts
 * @description Concrete service for light vehicles (cars, SUVs, pickups).
 */

import { VehicleService } from './VehicleService';
import type { CardStyleConfig, ServiceType } from './types';

export class LightVehicleService extends VehicleService {
  getType(): ServiceType {
    return 'light-vehicle';
  }

  getIconName(): string {
    return 'car';
  }

  getCardStyle(): CardStyleConfig {
    return {
      gradientClasses: 'from-blue-900 via-blue-800 to-blue-700',
      accentClass:     'text-blue-300 border-blue-400',
      badgeClass:      'bg-blue-500/20 text-blue-200',
      badgeLabel:      'Vehículo Liviano',
    };
  }

  getCapabilities(): string[] {
    return [
      'Automóviles, SUVs y pickups hasta 3.5 toneladas',
      'Plataforma hidráulica de última generación',
      'Sin rayones garantizados en la carrocería',
      'Cobertura Bogotá - Sabana completa',
      'Traslado a concesionarios y talleres',
      'Disponible 24/7 incluyendo festivos',
    ];
  }

  override getWhatsAppMessage(): string {
    return `Hola, necesito una grúa para mi *vehículo liviano* (auto/SUV/pickup). ¿Pueden atenderme?`;
  }
}
