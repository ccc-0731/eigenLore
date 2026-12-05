import type { Metadata } from 'next'
import { getContentBySlug } from '@/content'
import type { ContentType } from '@/content/types'
import { siteUrl } from './site'

export const siteName = 'EigenLore'

export const staticPages = {
  '/': {
    title: 'EigenLore | Panda Chu’s Subspace on the Internet',
    description: 'Just a kid that wants to be an engineer, mathematician, researcher, fiction writer and a disc golfer.',
  },
  '/about/': {
    title: 'Panda Chu',
    description: '2nd year college student majoring in Electrical Engineering and Math+Computing',
  },
  '/blog/': {
    title: 'EigenLore | Blog',
    description: 'Stuff I like. -- Panda Chu',
  },
  '/projects/': {
    title: 'EigenLore | Projects',
    description: 'Stuff I build. -- Panda Chu',
  },
  '/stories/': {
    title: 'EigenLore | Stories',
    description: 'Original speculative fiction stories that I wrote! -- Panda Chu',
  },
}

export const collectionPaths = {
  blog: '/blog/',
  project: '/projects/',
  story: '/stories/',
} as const satisfies Record<ContentType, keyof typeof staticPages>

export function entryUrl(type: ContentType, slug: string) {
  return siteUrl(`${collectionPaths[type]}${encodeURIComponent(slug)}/`)
}

export function staticPageMetadata(path: keyof typeof staticPages): Metadata {
  const { title, description } = staticPages[path]
  return {
    title: path === '/' ? { absolute: title } : title,
    description,
    alternates: { canonical: siteUrl(path) },
  }
}

export function entryMetadata(type: ContentType, slug: string): Metadata {
  const entry = getContentBySlug(type, slug)
  if (!entry) return {}

  return {
    title: entry.seoTitle?.trim() || entry.title,
    description: entry.seoDescription?.trim() || entry.description.trim() || undefined,
    alternates: { canonical: entryUrl(type, slug) },
    robots: entry.unlisted ? { index: false, follow: true } : undefined,
  }
}
