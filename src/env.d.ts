/**
 * @file src/env.d.ts
 * @description Type definitions for environment variables used throughout the project.
 *              Extends Astro's ImportMetaEnv to provide type safety for all .env variables.
 */

/// <reference path="../.astro/types.d.ts" />

interface ImportMetaEnv {
  /** Base URL of the headless WordPress installation (no trailing slash) */
  readonly WP_API_URL: string;

  /** Whether to use MockRepository instead of WordPressRepository */
  readonly USE_MOCK: string;

  /** Phone number (Colombia format, digits only) */
  readonly PUBLIC_PHONE: string;

  /** WhatsApp number with country code, digits only (e.g. 573124271563) */
  readonly PUBLIC_WHATSAPP: string;

  /** Predefined WhatsApp message (will be URL-encoded) */
  readonly PUBLIC_WA_MESSAGE: string;

  /** Canonical site URL for SEO */
  readonly PUBLIC_SITE_URL: string;

  /** Contact email address */
  readonly PUBLIC_EMAIL: string;

  /** Google Ads/Analytics tag ID (e.g. AW-10925634362) */
  readonly PUBLIC_GA_ID: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
