import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Image from 'next/image'
import type { ContentItem } from '@/content/types'
import Link from 'next/link'
import { publicFile } from '@/lib/site'

interface ProjectCardProps {
  item: ContentItem
  showLink?: boolean
  showDate?: boolean
}

/**
 * Project-style card component (with images)
 * Used for projects and stories
 */
export default function ProjectCard({ item, showLink = false, showDate = false }: ProjectCardProps) {
  const imagePath = item.image || '/eigenPi_confused.png'
  const imageSrc = imagePath ? publicFile(imagePath) : undefined

  const CardContent = () => (
    <Card className="group h-full overflow-hidden rounded-3xl border-border/80 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
      {imagePath && (
        <div className="aspect-video relative overflow-hidden rounded-t-lg">
          <Image
            src={imageSrc || ''}
            alt={`${item.title} preview`}
            fill
            className={`object-cover object-center ${item.slug === 'europa' ? 'scale-[1.2]' : ''}`}
          />
        </div>
      )}
      <CardHeader>
        <CardTitle className="text-xl">{item.title}</CardTitle>
        <CardDescription>{item.description}</CardDescription>
        {showDate && (
          <time className="text-sm text-muted-foreground">{item.date}</time>
        )}
      </CardHeader>
      {item.tags && item.tags.length > 0 && (
        <div className="p-6 pt-0">
          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag, tagIndex) => (
              <span
                key={tagIndex}
                className="px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </Card>
  )

  if (showLink) {
    const href = item.type === 'project' ? `/projects/${item.slug}` : `/stories/${item.slug}`
    return (
      <Link href={href} className="block h-full">
        <CardContent />
      </Link>
    )
  }

  return <CardContent />
}
