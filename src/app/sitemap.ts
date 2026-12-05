import type { MetadataRoute } from 'next'
import { getContentByType } from '@/content'
import type { ContentType } from '@/content/types'
import { collectionPaths, entryUrl, staticPages } from '@/lib/seo'
import { siteUrl } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const types = Object.keys(collectionPaths) as ContentType[]

  return [
    ...Object.keys(staticPages).map(path => ({ url: siteUrl(path) })),
    ...types.flatMap(type => getContentByType(type).map(({ slug }) => ({
      url: entryUrl(type, slug),
    }))),
  ]
}
