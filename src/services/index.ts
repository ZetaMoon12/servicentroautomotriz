/**
 * @file src/services/index.ts
 * @description Barrel export for all service layer modules.
 *
 * Usage:
 *   import { getRepository }        from '@services/index';
 *   import type { IServiceRepository } from '@services/index';
 *
 * Concrete classes (MockRepository, WordPressRepository) are NOT exported
 * here intentionally — consumers should ALWAYS go through getRepository().
 * This enforces the Dependency Inversion Principle at the import level.
 */

// ─── DI Provider (primary entry point for all pages) ────────────────────────
export { getRepository } from './repository';

// ─── Interface (for type annotations) ────────────────────────────────────────
export type { IServiceRepository } from './IRepository';

// ─── WP API Utilities (available if needed for advanced use cases) ───────────
export { wpFetch, WP_ENDPOINTS, WP_API_BASE } from './wp-api';
