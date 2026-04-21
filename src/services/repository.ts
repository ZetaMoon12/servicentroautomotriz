/**
 * @file src/services/repository.ts
 * @description Dependency Injection provider for the data repository.
 *
 * This is the ONLY place in the codebase that decides which repository
 * implementation to use. Pages and components NEVER import concrete
 * repositories directly — they call getRepository() instead.
 *
 * Switching data sources:
 *   Development  → USE_MOCK=true  → MockRepository
 *   Production   → USE_MOCK=false → WordPressRepository
 *
 * @example
 *   // In any .astro page frontmatter:
 *   import { getRepository } from '@services/repository';
 *   const repo = getRepository();
 *   const services = await repo.getServices();
 */

import type { IServiceRepository }  from './IRepository';
import { MockRepository }           from './MockRepository';
import { WordPressRepository }      from './WordPressRepository';

/**
 * Factory function that returns the correct repository implementation
 * based on the current environment configuration.
 *
 * Designed for easy testing — you can pass a custom repository instance:
 * @param override - Optional repository instance (useful for unit testing)
 */
export function getRepository(
  override?: IServiceRepository
): IServiceRepository {
  if (override) return override;

  const useMock = import.meta.env.USE_MOCK === 'true';
  return useMock
    ? new MockRepository()
    : new WordPressRepository();
}
