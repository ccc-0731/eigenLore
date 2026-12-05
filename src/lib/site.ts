export const siteBasePath = '/eigenLore'
const siteOrigin = 'https://ccc-0731.github.io'

/** Prefix a public-file path for the GitHub Pages subdirectory. */
export function publicFile(path: string) {
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${siteBasePath}${normalized}`
}

export function siteUrl(path: string) {
  return new URL(publicFile(path), siteOrigin).href
}
