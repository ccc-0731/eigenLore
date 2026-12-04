import { blog } from './blog'
import { projects } from './projects'
import { stories } from './stories'
import type { ContentItem, ContentType } from './types'

const collections: { [Type in ContentType]: (ContentItem & { type: Type })[] } = {
  blog,
  project: projects,
  story: stories,
}

export function getContentByType(type: ContentType): ContentItem[] {
  return collections[type].filter(item => !item.unlisted)
}

export function getContentBySlug(type: ContentType, slug: string): ContentItem | undefined {
  return collections[type].find(item => item.slug === slug)
}

export function getTopItems(type: ContentType, count = 3): ContentItem[] {
  return getContentByType(type).slice(0, count)
}

// Unlisted entries are hidden from cards and still have a direct URL.
export function getStaticParams(type: ContentType) {
  return collections[type].map(({ slug }) => ({ slug }))
}
