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
    imageUrl: '/images/services/vehiculos-livianos.png',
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
    imageUrl: '/images/services/maquinaria-pesada.png',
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
    imageUrl: '/images/services/motocicletas.png',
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
    imageUrl: '/images/services/rescate-carretera.png',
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
    imageUrl: '/images/services/gruas-pluma.png',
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
    customerName: 'Juan Pablo Giraldo',
    customerLocation: 'Medellín, Antioquia',
    rating: 5,
    text: 'Me quedé varado bajando Las Palmas en la madrugada. En menos de 20 minutos ya tenía el rescate ahí. Servicio ágil y seguro, se nota que están a nivel nacional.',
    serviceType: 'road-rescue',
  },
  {
    id: 3,
    customerName: 'María Fernanda López',
    customerLocation: 'Chía, Cundinamarca',
    rating: 5,
    text: 'Tuve un accidente en la vía Bogotá-Zipaquirá y estos señores llegaron rapidísimo. Gestionaron todo con mi aseguradora. Excelente atención en un momento muy difícil.',
    serviceType: 'road-rescue',
  },
  {
    id: 4,
    customerName: 'Logística del Valle',
    customerLocation: 'Cali, Valle del Cauca',
    rating: 5,
    text: 'Transportaron nuestra retroexcavadora desde Cali hasta Buenaventura sin contratiempos. Excelente maniobrabilidad de los operadores y atención oportuna.',
    serviceType: 'heavy-machinery',
  },
  {
    id: 5,
    customerName: 'Andrés Martínez',
    customerLocation: 'Usaquén, Bogotá',
    rating: 5,
    text: 'Puntualidad y profesionalismo al 100%. Usé el servicio para mi moto y la trataron con mucho cuidado. El precio fue muy razonable. Los recomiendo totalmente.',
    serviceType: 'motorcycle',
  },
  {
    id: 6,
    customerName: 'Constructora del Norte',
    customerLocation: 'Barranquilla, Atlántico',
    rating: 5,
    text: 'Necesitábamos izar material a un quinto piso de forma urgente. La grúa pluma llegó puntual y el operador maniobró de forma experta a pesar de la brisa constante.',
    serviceType: 'boom-crane',
  },
  {
    id: 7,
    customerName: 'Transportes Bogotá S.A.S',
    customerLocation: 'Puente Aranda, Bogotá',
    rating: 5,
    text: 'Llevamos más de 2 años usando su servicio para nuestra flota de camiones. Son confiables, rápidos y tienen el equipo necesario para maquinaria pesada.',
    serviceType: 'heavy-machinery',
  },
  {
    id: 8,
    customerName: 'Camila Osorio',
    customerLocation: 'Bucaramanga, Santander',
    rating: 5,
    text: 'Mi carro presentó una falla de motor vía a San Gil. A pesar de lo lejos que estaba, la grúa llegó rápido y me regresaron hasta el taller. Excelente servicio nacional.',
    serviceType: 'light-vehicle',
  },
];

const COVERAGE_ZONES: ICoverageZone[] = [
  { id: 1, slug: 'bogota-dc',      name: 'Bogotá D.C.',        avgResponseMinutes: 15, isPrimary: true  },
  { id: 2, slug: 'medellin',       name: 'Medellín',           avgResponseMinutes: 20, isPrimary: true  },
  { id: 3, slug: 'cali',           name: 'Cali',               avgResponseMinutes: 25, isPrimary: true  },
  { id: 4, slug: 'barranquilla',   name: 'Barranquilla',       avgResponseMinutes: 30, isPrimary: false },
  { id: 5, slug: 'bucaramanga',    name: 'Bucaramanga',        avgResponseMinutes: 35, isPrimary: false },
  { id: 6, slug: 'cartagena',      name: 'Cartagena',          avgResponseMinutes: 40, isPrimary: false },
  { id: 7, slug: 'pereira',        name: 'Pereira',            avgResponseMinutes: 30, isPrimary: false },
  { id: 8, slug: 'cucuta',         name: 'Cúcuta',             avgResponseMinutes: 35, isPrimary: false },
  { id: 9, slug: 'villavicencio',  name: 'Villavicencio',      avgResponseMinutes: 45, isPrimary: false },
  { id: 10, slug: 'santa-marta',   name: 'Santa Marta',        avgResponseMinutes: 40, isPrimary: false },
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
