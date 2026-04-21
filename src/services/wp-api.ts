/**
 * @file src/services/wp-api.ts
 * @description Centralized WordPress REST API configuration and typed fetch utility.
 *
 * All HTTP communication with WordPress goes through `wpFetch<T>()`.
 * Never use `fetch()` directly in repository implementations.
 */

/** Build-time validated WordPress base URL */
const WP_BASE_URL = import.meta.env.WP_API_URL;
const WP_API_PATH = '/wp-json/wp/v2';

/** Full base URL for all API calls */
export const WP_API_BASE = `${WP_BASE_URL}${WP_API_PATH}`;

/** Centralized endpoint paths */
export const WP_ENDPOINTS = {
  services:    `${WP_API_BASE}/services`,
  testimonials:`${WP_API_BASE}/testimonials`,
  coverage:    `${WP_API_BASE}/coverage-zones`,
} as const;

/** Default query params appended to all requests */
const DEFAULT_PARAMS = new URLSearchParams({
  _embed: '1',        // Include featured media in response
  per_page: '100',    // Retrieve up to 100 items (pagination not needed for SSG)
  status: 'publish',
});

/**
 * Typed wrapper around the native fetch API for WordPress REST endpoints.
 *
 * @param endpoint - Full URL to fetch (from WP_ENDPOINTS or custom path)
 * @param options  - Optional RequestInit overrides
 * @returns         Parsed JSON response typed as T
 * @throws          Error with descriptive message on HTTP or network failure
 *
 * @example
 * const services = await wpFetch<WPServiceResponse[]>(WP_ENDPOINTS.services);
 */
export async function wpFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${endpoint}?${DEFAULT_PARAMS.toString()}`;

  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    // Revalidate every hour during ISR — adjust per deployment
    next: { revalidate: 3600 },
    ...options,
  });

  if (!response.ok) {
    throw new Error(
      `[WP API] ${response.status} ${response.statusText} — ${url}`
    );
  }

  return response.json() as Promise<T>;
}
