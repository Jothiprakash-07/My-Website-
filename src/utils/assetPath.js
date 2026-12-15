/**
 * Builds a URL for a file in the `public/` folder that also works when the
 * site is deployed under a sub-path (Vite's `base` option).
 *
 *   assetPath('images/profile/portrait.webp') → '/images/profile/portrait.webp'
 */
export function assetPath(path) {
  return `${import.meta.env.BASE_URL}${path}`
}
