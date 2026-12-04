import EntryPage from '@/components/content/EntryPage'
import { getStaticParams } from '@/content'

export function generateStaticParams() {
  return getStaticParams('story')
}

export default function StoryPage({ params }: { params: { slug: string } }) {
  return <EntryPage type="story" slug={params.slug} />
}
