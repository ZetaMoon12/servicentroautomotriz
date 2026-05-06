# Servicentro Automotriz - Grúas 24 Horas

Bienvenido al repositorio del sitio web de "Grúas 24 Horas Bogotá". Este proyecto es una **Landing Page de Alta Conversión** diseñada específicamente para servicios de emergencia (grúas y rescate en carretera).

## 🚀 Tecnologías Principales

Este proyecto está construido con un stack moderno y orientado al máximo rendimiento (SSG):

*   **Astro (v5+)**: Framework principal. Usamos SSR/SSG con el concepto de "*Zero JS by Default*" para asegurar tiempos de carga menores a 1.5s en redes 3G.
*   **TypeScript (Strict Mode)**: Todo el código está fuertemente tipado para evitar errores en tiempo de ejecución.
*   **Tailwind CSS (v4)**: Utilizado para todo el styling a través del plugin oficial de Vite (`@tailwindcss/vite`). No existe archivo `tailwind.config.js`, la configuración usa la directiva `@theme` en `src/styles/global.css`.
*   **WordPress Headless (REST API)**: El contenido dinámico (servicios, testimonios, zonas de cobertura) se administra desde WordPress y se consume vía API REST.

## 🏗️ Arquitectura del Software,,

El proyecto no es un simple "ensamblado de componentes". Implementa patrones de diseño de la **Programación Orientada a Objetos (OOP)** adaptados al entorno funcional de Astro.

### 1. Modelado de Dominio y Polimorfismo (`src/models/`)
Se implementó una arquitectura basada en polimorfismo para manejar los diferentes servicios de grúas sin llenar la UI de condicionales `if/else`.
*   Existe una clase abstracta `VehicleService`.
*   Existen subclases concretas (`LightVehicleService`, `HeavyMachineryService`, etc.) que definen la **identidad visual**, los **iconos** y **capacidades** de cada servicio.
*   `ServiceFactory.ts`: Se encarga de instanciar la clase correcta basándose en los datos recibidos de WordPress.

### 2. Patrón Repository (`src/services/`)
La capa de UI no sabe ni le interesa de dónde vienen los datos.
*   **`IRepository.ts`**: Define el contrato (interfaz) que los repositorios deben cumplir.
*   **`WordPressRepository.ts`**: Implementación que hace fetch a la API de WordPress real.
*   **`MockRepository.ts`**: Implementación con datos de prueba realistas ("quemados"). Ideal para desarrollar el frontend cuando WordPress no está disponible.
*   **Inyección de Dependencias (`repository.ts`)**: Es el único lugar que decide qué repositorio usar, basándose en la variable de entorno `USE_MOCK`.

### 3. Archivos Barril (Barrel Files: `index.ts`)
Los directorios `models` y `services` usan `index.ts` para exportar de forma limpia las clases e interfaces.
*Nota: En Astro, los archivos `.astro` no se pueden exportar a través de barrel files por limitaciones del framework, deben importarse de forma directa.*

## 📂 Estructura de Directorios

```text
src/
├── components/
│   ├── sections/    # Secciones completas de página (Hero, Coverage, Trust, etc.)
│   └── ui/          # Componentes reutilizables aislados (Button, Input, Cards)
├── layouts/         # Envolturas base de página (MainLayout con SEO y Nav/Footer)
├── models/          # Lógica de negocio pura (Clases OOP, Interfaces)
├── pages/           # Enrutamiento basado en archivos
│   ├── servicios/   # Rutas dinámicas SSG generadas desde el repositorio
│   ├── contacto.astro
│   └── index.astro
├── services/        # Capa de datos (Repository pattern, fetch)
├── styles/          # Hojas de estilo globales (Tailwind v4 tokens)
└── env.d.ts         # Tipado estricto para variables de entorno
```

## ⚙️ Configuración y Ejecución Local

### Prerrequisitos
*   Node.js v18+
*   NPM o PNPM

### Instalación
1. Clona el repositorio.
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Configura el entorno: Copia el archivo `.env.example` a `.env`
   ```bash
   cp .env.example .env
   ```

### Variables de Entorno (`.env`)
```env
# URL de API de tu instalación WordPress
WP_API_URL=https://tu-wordpress.com

# Modo de datos (true = usa datos falsos / false = conecta con WordPress)
USE_MOCK=true

# Contacto
PUBLIC_PHONE=3124271563
PUBLIC_WHATSAPP=573124271563
```

### Scripts Disponibles
*   `npm run dev`: Inicia el servidor de desarrollo local en `http://localhost:4321`
*   `npm run build`: Genera la versión de producción estática (SSG) en la carpeta `dist/`
*   `npm run preview`: Previsualiza el build de producción localmente
*   `npx astro check`: Corre la verificación de tipos estáticos (TypeScript) en todo el proyecto. **Debes correr esto antes de crear un commit.**

## 🎨 Temática y Estilos Globales
El sistema utiliza clases utilitarias construidas alrededor de una paleta definida en `src/styles/global.css`:
*   **Primary (Azul Marino)**: Utilizados en fondos. Transmiten confianza y autoridad.
*   **Accent (Ámbar/Naranja)**: Elementos de atención o maquinaria pesada.
*   **Emergency (Rojo)**: Llamados a la acción urgentes y rescate.
*   **Success (Verde)**: Botones predominantes de **WhatsApp**.

## ✨ Convenciones de Desarrollo
1. **Componentes Polimórficos**: Si agregas un nuevo "tipo de grúa", no modifiques `ServiceCard.astro`. Solo crea una nueva clase en `src/models/`, regístrala en la `ServiceFactory`, y el componente se adaptará y renderizará automáticamente los nuevos colores/iconos.
2. **Consultar Datos**: Jamás uses `fetch()` directamente desde un archivo `.astro` o un componente. Usa `getRepository().get...()`.
3. **Estilos**: Utiliza siempre las utilidades de Tailwind. Si necesitas CSS global, agrégalo a `global.css` como utilidad custom (ej. `.glass-card`).
