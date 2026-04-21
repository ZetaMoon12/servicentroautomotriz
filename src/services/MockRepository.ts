/**
 * @file src/services/MockRepository.ts
 * @description Development repository with hardcoded realistic mock data.
 *
 * Identical interface to WordPressRepository — swap with zero UI changes.
 * Activate by setting USE_MOCK=true in .env (default for local development).
 *
 * Tip: Update mock data here to preview UI changes without a live WordPress instance.
 */

import type { IServiceRepository } from './IRepository';
import type { ITestimonial, ICoverageZone } from '@models/types';
import type { VehicleService } from '@models/VehicleService';
import {
  LightVehicleService,
  HeavyMachineryService,
  MotorcycleService,
  RoadRescueService,
} from '@models/index';

// ─── Mock Data ───────────────────────────────────────────────────────────────

const MOCK_SERVICES: VehicleService[] = [
  new LightVehicleService({
    id: 1,
    slug: 'grua-vehiculo-liviano',
    title: 'Grúa para Vehículos Livianos',
    excerpt: 'Servicio profesional de grúa para automóviles, SUVs y pickups en Bogotá y la Sabana.',
    description: `Nuestro servicio de grúa para vehículos livianos está diseñado para atender 
      automóviles, camionetas SUV y pickups de hasta 3.5 toneladas. Contamos con plataformas 
      hidráulicas de última generación que garantizan el traslado sin daños a la carrocería de 
      su vehículo. Operamos 24 horas al día, 7 días a la semana, incluyendo festivos.`,
    priceFrom: 150000,
  }),
  new HeavyMachineryService({
    id: 2,
    slug: 'grua-maquinaria-pesada',
    title: 'Grúa para Maquinaria Pesada',
    excerpt: 'Especialistas en traslado de camiones, buses y maquinaria de construcción en Colombia.',
    description: `Servicio especializado para el traslado y rescate de vehículos pesados. 
      Nuestros operadores certificados manejan equipos de alto tonelaje con experiencia en 
      coordinación con autoridades de tránsito y manejo de carga especial en vía.`,
    priceFrom: null,
  }),
  new MotorcycleService({
    id: 3,
    slug: 'grua-para-motos',
    title: 'Grúa para Motocicletas',
    excerpt: 'Traslado seguro de motos de cualquier cilindraje, con soporte especializado anti-daños.',
    description: `Servicio de grúa diseñado específicamente para motocicletas de todo tipo. 
      Utilizamos soportes especiales que protegen la moto durante el traslado. Atendemos 
      scooters, motos deportivas, adventure y bicicletas eléctricas en toda Bogotá.`,
    priceFrom: 80000,
  }),
  new RoadRescueService({
    id: 4,
    slug: 'rescate-en-carretera',
    title: 'Rescate en Carretera',
    excerpt: 'Respuesta de emergencia para accidentes y varadas en carreteras nacionales.',
    description: `Equipo especializado de rescate para emergencias en vías nacionales y autopistas. 
      Coordinamos con la Policía de Tránsito, señalizamos la escena para seguridad de todos 
      los involucrados y trasladamos el vehículo al taller más cercano o al de su preferencia.`,
    priceFrom: null,
  }),
];

const MOCK_TESTIMONIALS: ITestimonial[] = [
  {
    id: 1,
    customerName: 'Carlos Rodríguez',
    customerLocation: 'Suba, Bogotá',
    rating: 5,
    text: 'Increíble servicio. Mi carro quedó varado a las 2am y en menos de 25 minutos ya tenía la grúa conmigo. El operador fue muy profesional y cuidadoso con el vehículo.',
    serviceType: 'light-vehicle',
  },
  {
    id: 2,
    customerName: 'María Fernanda López',
    customerLocation: 'Chía, Cundinamarca',
    rating: 5,
    text: 'Tuve un accidente en la vía Bogotá-Zipaquirá y estos señores llegaron rapidísimo. Gestionaron todo con mi aseguradora. Excelente atención en un momento muy difícil.',
    serviceType: 'road-rescue',
  },
  {
    id: 3,
    customerName: 'Andrés Martínez',
    customerLocation: 'Usaquén, Bogotá',
    rating: 5,
    text: 'Puntualidad y profesionalismo al 100%. Usé el servicio para mi moto y la trataron con mucho cuidado. El precio fue muy razonable. Los recomiendo totalmente.',
    serviceType: 'motorcycle',
  },
  {
    id: 4,
    customerName: 'Transportes Bogotá S.A.S',
    customerLocation: 'Puente Aranda, Bogotá',
    rating: 5,
    text: 'Llevamos más de 2 años usando su servicio para nuestra flota de camiones. Son confiables, rápidos y tienen el equipo necesario para maquinaria pesada. Nuestra empresa de confianza.',
    serviceType: 'heavy-machinery',
  },
];

const MOCK_COVERAGE_ZONES: ICoverageZone[] = [
  { id: 1, slug: 'bogota-norte',   name: 'Bogotá Norte',       avgResponseMinutes: 20, isPrimary: true  },
  { id: 2, slug: 'bogota-sur',     name: 'Bogotá Sur',         avgResponseMinutes: 25, isPrimary: true  },
  { id: 3, slug: 'bogota-centro',  name: 'Centro de Bogotá',   avgResponseMinutes: 15, isPrimary: true  },
  { id: 4, slug: 'chia',           name: 'Chía',               avgResponseMinutes: 30, isPrimary: false },
  { id: 5, slug: 'zipaquira',      name: 'Zipaquirá',          avgResponseMinutes: 40, isPrimary: false },
  { id: 6, slug: 'facatativa',     name: 'Facatativá',         avgResponseMinutes: 45, isPrimary: false },
  { id: 7, slug: 'soacha',         name: 'Soacha',             avgResponseMinutes: 30, isPrimary: false },
  { id: 8, slug: 'cota',           name: 'Cota',               avgResponseMinutes: 25, isPrimary: false },
  { id: 9, slug: 'la-calera',      name: 'La Calera',          avgResponseMinutes: 35, isPrimary: false },
  { id: 10, slug: 'cajica',        name: 'Cajicá',             avgResponseMinutes: 35, isPrimary: false },
];

// ─── Repository Implementation ───────────────────────────────────────────────

export class MockRepository implements IServiceRepository {
  async getServices(): Promise<VehicleService[]> {
    // Simulates async API call
    return Promise.resolve(MOCK_SERVICES);
  }

  async getServiceBySlug(slug: string): Promise<VehicleService | null> {
    const service = MOCK_SERVICES.find(s => s.slug === slug) ?? null;
    return Promise.resolve(service);
  }

  async getTestimonials(): Promise<ITestimonial[]> {
    return Promise.resolve(MOCK_TESTIMONIALS);
  }

  async getCoverageZones(): Promise<ICoverageZone[]> {
    return Promise.resolve(MOCK_COVERAGE_ZONES);
  }
}
