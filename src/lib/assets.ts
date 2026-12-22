export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Prefixes root-relative static asset paths (e.g. /images/...) with NEXT_PUBLIC_BASE_PATH
 * when exported under a subpath such as GitHub Pages.
 */
export function assetSrc(path: string): string {
  if (!path || path.startsWith("http") || path.startsWith("data:")) {
    return path;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (BASE_PATH && (normalized === BASE_PATH || normalized.startsWith(`${BASE_PATH}/`))) {
    return normalized;
  }
  return `${BASE_PATH}${normalized}`;
}
