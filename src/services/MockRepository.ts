/**
 * @file src/services/MockRepository.ts
 * @description Production repository with real content from gruasanivelnacional.com.co.
 *
 * Identical interface to WordPressRepository — swap with zero UI changes.
 * Data sourced from the live site content, adapted for the new Astro architecture.
 */

import type { IServiceRepository } from './IRepository';
import type { ITestimonial, ICoverageZone } from '@models/types';
import type { VehicleService } from '@models/VehicleService';
import {
  LightVehicleService,
  HeavyMachineryService,
  MotorcycleService,
  RoadRescueService,
  BoomCraneService,
} from '@models/index';

// ─── Real Service Data ───────────────────────────────────────────────────────

const SERVICES: VehicleService[] = [
  new LightVehicleService({
    id: 1,
    slug: 'grua-vehiculo-liviano',
    title: 'Grúa para Vehículos Livianos',
    excerpt: 'Servicio de grúa en Bogotá y alrededores las 24 horas, para todo tipo de vehículo liviano: sedán, camioneta y van.',
    description: `Prestamos servicio de grúa en Bogotá y sus alrededores las 24 horas del día,
      los 7 días de la semana, para todo tipo de vehículo liviano. Contamos con plataformas
      hidráulicas modernas que garantizan el traslado seguro de su automóvil, camioneta SUV,
      pickup o van sin ningún daño a la carrocería. Nuestros operadores son profesionales
      certificados con años de experiencia en el manejo cuidadoso de vehículos.`,
    priceFrom: 150000,
  }),
  new HeavyMachineryService({
    id: 2,
    slug: 'grua-maquinaria-pesada',
    title: 'Grúas para Maquinaria Pesada',
    excerpt: 'Transportamos todo tipo de maquinaria en Colombia. Grúas equipadas para cada servicio de carga pesada.',
    description: `Prestamos grúas para transportar todo tipo de maquinaria en Colombia.
      Contamos con grúas equipadas para cada servicio, operadores certificados con experiencia
      en coordinación con autoridades de tránsito y manejo de carga especial en vía.
      Nuestro equipo de alto tonelaje puede mover retroexcavadoras, bulldozers, tractores
      y cualquier maquinaria industrial que necesite trasladar de forma segura.`,
    priceFrom: null,
  }),
  new MotorcycleService({
    id: 3,
    slug: 'grua-para-motos',
    title: 'Grúa para Motocicletas',
    excerpt: 'Traslado seguro de motos de cualquier cilindraje con soporte especializado anti-daños en Bogotá.',
    description: `Servicio de grúa diseñado específicamente para motocicletas de todo tipo.
      Utilizamos soportes especiales que protegen la moto durante el traslado, evitando
      rayones y golpes. Atendemos scooters, motos deportivas, adventure, enduro y
      bicicletas eléctricas en toda Bogotá y municipios cercanos. Servicio rápido
      con tiempos de respuesta menores a 30 minutos.`,
    priceFrom: 80000,
  }),
  new RoadRescueService({
    id: 4,
    slug: 'rescate-en-carretera',
    title: 'Rescate en Carretera',
    excerpt: 'Respuesta de emergencia para accidentes y varadas en carreteras nacionales. Llegamos rápido.',
    description: `Equipo especializado de rescate para emergencias en vías nacionales y autopistas.
      Coordinamos con la Policía de Tránsito, señalizamos la escena para seguridad de todos
      los involucrados y trasladamos el vehículo al taller más cercano o al de su preferencia.
      Cubrimos las principales vías de acceso a Bogotá y las carreteras departamentales.`,
    priceFrom: null,
  }),
  new BoomCraneService({
    id: 5,
    slug: 'gruas-pluma',
    title: 'Grúas Pluma',
    excerpt: 'Grúas tipo pluma para rescate de vehículos, containers y operaciones especiales de izaje.',
    description: `Contamos con grúas tipo pluma para cada evento: rescate de vehículos volcados,
      carga y descarga de containers, izaje de maquinaria industrial y operaciones especiales.
      Nuestras grúas pluma tienen diferentes capacidades de carga para adaptarse a cada
      necesidad. Personal certificado para trabajo en alturas y manejo de cargas suspendidas.
      Disponible para Bogotá y todo el territorio nacional.`,
    priceFrom: null,
  }),
];

const TESTIMONIALS: ITestimonial[] = [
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

const COVERAGE_ZONES: ICoverageZone[] = [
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
    return Promise.resolve(SERVICES);
  }

  async getServiceBySlug(slug: string): Promise<VehicleService | null> {
    const service = SERVICES.find(s => s.slug === slug) ?? null;
    return Promise.resolve(service);
  }

  async getTestimonials(): Promise<ITestimonial[]> {
    return Promise.resolve(TESTIMONIALS);
  }

  async getCoverageZones(): Promise<ICoverageZone[]> {
    return Promise.resolve(COVERAGE_ZONES);
  }
}
