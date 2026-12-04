import EntryPage from '@/components/content/EntryPage'
import { getStaticParams } from '@/content'

export function generateStaticParams() {
  return getStaticParams('blog')
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  return <EntryPage type="blog" slug={params.slug} />
}
