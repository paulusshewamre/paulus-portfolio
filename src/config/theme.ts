export type ThemeMode = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'theme';

/**
 * Temporary default fallback theme when neither `localStorage` nor OS
 * `prefers-color-scheme` specifies a preference.
 *
 * Outstanding decision: OQ-008 (`docs/requirements/PRODUCT_DECISIONS.md`).
 * Keep synchronized with the inline pre-paint script in `index.html`.
 */
export const DEFAULT_THEME_FALLBACK: ThemeMode = 'dark';

export const THEME_META_COLORS: Record<ThemeMode, string> = {
  light: '#F8F7F4',
  dark: '#0B0E11',
};
