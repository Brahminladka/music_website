/**
 * Resolves public asset paths against Vite's configured BASE_URL so assets load
 * both at root (`/`) and under repository sub-path deployments (e.g. GitHub Pages).
 */
export function assetUrl(path: string): string {
  if (!path || /^(https?:|data:|blob:)/.test(path)) {
    return path;
  }
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  return `${base}${path.replace(/^\/+/, '')}`;
}
