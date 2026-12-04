import type { ComponentType } from 'react'
import EcePortfolioPage from './blog/ece1100/Page'
import ZukoBriefBody from './projects/zuko-v1-brief/Body'
import ZukoBody from './projects/zuko-v1/Body'
import type { ContentType } from './types'

type CustomView =
  | { Page: ComponentType; Body?: never }
  | { Body: ComponentType; Page?: never }

// Imported by entry routes so lists only depend on entry data.
const customViews: Partial<Record<ContentType, ReadonlyMap<string, CustomView>>> = {
  blog: new Map<string, CustomView>([
    ['ece1100', { Page: EcePortfolioPage }],
  ]),
  project: new Map<string, CustomView>([
    ['zuko-v1', { Body: ZukoBody }],
    ['zuko-v1-brief', { Body: ZukoBriefBody }],
  ]),
}

export function getCustomView(type: ContentType, slug: string) {
  return customViews[type]?.get(slug)
}
