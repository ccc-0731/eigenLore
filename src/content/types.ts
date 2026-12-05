export type ContentType = 'blog' | 'project' | 'story'

interface EntryMetadata {
  type: ContentType
  slug: string
  title: string
  description: string
  seoTitle?: string
  seoDescription?: string
  date: string
  tags?: string[]
  image?: string
  unlisted?: boolean
}

interface ArticleOptions {
  heroImage?: string
  pdf?: string
  backgroundImage?: string
  showDescription?: boolean
  layout?: 'wide'
  articleClassName?: string
}

export interface ContentItem extends EntryMetadata, ArticleOptions {
  content?: string
}
