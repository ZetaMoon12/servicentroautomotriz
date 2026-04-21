/**
 * @file src/models/MotorcycleService.ts
 * @description Concrete service for motorcycles and light motorized vehicles.
 */

import { VehicleService } from './VehicleService';
import type { CardStyleConfig, ServiceType } from './types';

export class MotorcycleService extends VehicleService {
  getType(): ServiceType {
    return 'motorcycle';
  }

  getIconName(): string {
    return 'motorcycle';
  }

  getCardStyle(): CardStyleConfig {
    return {
      gradientClasses: 'from-emerald-900 via-emerald-800 to-green-700',
      accentClass:     'text-emerald-300 border-emerald-400',
      badgeClass:      'bg-emerald-500/20 text-emerald-200',
      badgeLabel:      'Motos',
    };
  }

  getCapabilities(): string[] {
    return [
      'Motocicletas de cualquier cilindrada',
      'Scooters y bicicletas eléctricas',
      'Soporte especial anti-daños para motos',
      'Traslado a talleres especializados',
      'Gestión de accidentes con aseguradoras',
      'Respuesta rápida en zonas urbanas',
    ];
  }

  override getWhatsAppMessage(): string {
    return `Hola, necesito el servicio de grúa para mi *moto*. ¿Me pueden ayudar?`;
  }
}
