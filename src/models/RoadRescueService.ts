/**
 * @file src/models/RoadRescueService.ts
 * @description Concrete service for roadside emergency rescue (accidents, breakdowns on highways).
 *              Uses high-urgency red color palette to signal emergency nature.
 */

import { VehicleService } from './VehicleService';
import type { CardStyleConfig, ServiceType } from './types';

export class RoadRescueService extends VehicleService {
  getType(): ServiceType {
    return 'road-rescue';
  }

  getIconName(): string {
    return 'alert-triangle';
  }

  getCardStyle(): CardStyleConfig {
    return {
      gradientClasses: 'from-red-900 via-red-800 to-rose-700',
      accentClass:     'text-red-300 border-red-400',
      badgeClass:      'bg-red-500/20 text-red-200',
      badgeLabel:      'Rescate en Carretera',
    };
  }

  getCapabilities(): string[] {
    return [
      'Accidentes y colisiones en autopistas',
      'Varadas en carreteras nacionales',
      'Coordinación con policía de tránsito',
      'Señalización de peligro en escena',
      'Asistencia médica básica de primera respuesta',
      'Traslado de urgencia al taller más cercano',
    ];
  }

  override getFormattedPrice(): string {
    return '¡Llámenos ya! Tarifa según distancia';
  }

  override getWhatsAppMessage(): string {
    return `🚨 *EMERGENCIA* 🚨 Necesito rescate en carretera. Estoy varado/accidentado. ¿Pueden enviar una grúa?`;
  }
}
