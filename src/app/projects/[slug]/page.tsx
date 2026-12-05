import EntryPage from '@/components/content/EntryPage'
import { getStaticParams } from '@/content'
import { entryMetadata } from '@/lib/seo'

export function generateStaticParams() {
  return getStaticParams('project')
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  return entryMetadata('project', params.slug)
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  return <EntryPage type="project" slug={params.slug} />
}
