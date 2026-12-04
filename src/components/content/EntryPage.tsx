import { notFound } from 'next/navigation'
import { getContentBySlug } from '@/content'
import { getCustomView } from '@/content/custom-views'
import type { ContentType } from '@/content/types'
import ContentPageTemplate from './ContentPageTemplate'

export default function EntryPage({ type, slug }: { type: ContentType; slug: string }) {
  const entry = getContentBySlug(type, slug)
  if (!entry) notFound()

  const view = getCustomView(type, slug)
  const Page = view?.Page
  return Page ? <Page /> : <ContentPageTemplate entry={entry} Body={view?.Body} />
}
