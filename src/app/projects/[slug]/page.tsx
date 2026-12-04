import EntryPage from '@/components/content/EntryPage'
import { getStaticParams } from '@/content'

export function generateStaticParams() {
  return getStaticParams('project')
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  return <EntryPage type="project" slug={params.slug} />
}
