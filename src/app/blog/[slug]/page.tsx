import EntryPage from '@/components/content/EntryPage'
import { getStaticParams } from '@/content'
import { entryMetadata } from '@/lib/seo'

export function generateStaticParams() {
  return getStaticParams('blog')
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  return entryMetadata('blog', params.slug)
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  return <EntryPage type="blog" slug={params.slug} />
}
