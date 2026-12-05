import EntryPage from '@/components/content/EntryPage'
import { getStaticParams } from '@/content'
import { entryMetadata } from '@/lib/seo'

export function generateStaticParams() {
  return getStaticParams('story')
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  return entryMetadata('story', params.slug)
}

export default function StoryPage({ params }: { params: { slug: string } }) {
  return <EntryPage type="story" slug={params.slug} />
}
