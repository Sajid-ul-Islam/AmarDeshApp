/**
 * Normalizes a dynamic Expo Router param (`string | string[] | undefined`)
 * into a trimmed, non-empty string, or returns `null` if missing/invalid.
 */
export function normalizeRouteParam(
  value: string | string[] | undefined
): string | null {
  const raw = Array.isArray(value) ? value[0] : value;
  if (typeof raw !== 'string') {
    return null;
  }
  const trimmed = raw.trim();
  return trimmed.length > 0 ? trimmed : null;
}

/**
 * Validates a category slug param, falling back to `'latest'` when
 * missing, empty, or containing unexpected characters.
 */
export function parseCategorySlug(
  value: string | string[] | undefined
): string {
  const normalized = normalizeRouteParam(value);
  if (!normalized || !/^[a-zA-Z0-9_-]+$/.test(normalized)) {
    return 'latest';
  }
  return normalized;
}
