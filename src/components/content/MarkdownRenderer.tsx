'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import ReactMarkdown from 'react-markdown'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import rehypeRaw from 'rehype-raw'
import 'katex/dist/katex.min.css'
import { publicFile } from '@/lib/site'

interface MarkdownRendererProps {
  content: string
  gallerySelector?: string
}

export default function MarkdownRenderer({ content, gallerySelector = '[data-image-gallery]' }: MarkdownRendererProps) {
  const closeButton = useRef<HTMLButtonElement>(null)
  const trigger = useRef<HTMLImageElement | null>(null)
  const [gallery, setGallery] = useState<HTMLImageElement[]>([])
  const [index, setIndex] = useState(0)
  const expanded = gallery[index]

  useEffect(() => {
    if (!expanded) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setGallery([])
      if (event.key === 'ArrowRight') setIndex(value => (value + 1) % gallery.length)
      if (event.key === 'ArrowLeft') setIndex(value => (value - 1 + gallery.length) % gallery.length)
      if (event.key === 'Tab') {
        const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('.image-viewer button'))
        const next = buttons.indexOf(document.activeElement as HTMLButtonElement) + (event.shiftKey ? -1 : 1)
        event.preventDefault()
        buttons[(next + buttons.length) % buttons.length]?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKey)
      trigger.current?.focus()
    }
  }, [expanded, gallery.length])

  const expandImage = (target: HTMLImageElement) => {
    trigger.current = target
    const group = target.closest(gallerySelector)
    const images = group ? Array.from(group.querySelectorAll('img')) : [target]
    setGallery(images)
    setIndex(images.indexOf(target))
  }

  // Preprocess tooltips: [hover text]{tooltip content} -> HTML
  const processedContent = content.replace(/\[([^\]]+)\]\{([^\}]+)\}/g, '<span class="tooltip">$1<span class="tooltiptext">$2</span></span>')

  // Custom image component that adds basePath
  const ImageComponent = ({ src, alt, ...props }: any) => {
    // Add basePath to image src if it's a relative path
    const imageSrc = src?.startsWith('/') ? publicFile(src) : src
    return <img src={imageSrc} alt={alt || ''} {...props} role="button" tabIndex={0}
      aria-label="Expand image" onClick={event => { event.preventDefault(); expandImage(event.currentTarget) }}
      onKeyDown={event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          expandImage(event.currentTarget)
        }
      }} />
  }

  const LinkComponent = ({ href, children, ...props }: any) => {
    const linkHref = href?.startsWith('/') ? publicFile(decodeURI(href)) : href
    return <a href={linkHref} {...props}>{children}</a>
  }

  return (
    <div className="markdown-content">
      {expanded && createPortal(
        <div className="image-viewer" role="dialog" aria-modal="true" aria-label="Expanded image"
          onClick={() => setGallery([])}>
          <button ref={closeButton} className="image-viewer-close" aria-label="Close expanded image" onClick={() => setGallery([])}>×</button>
          {gallery.length > 1 && <button className="image-viewer-prev" aria-label="Previous image" onClick={event => { event.stopPropagation(); setIndex((index - 1 + gallery.length) % gallery.length) }}>‹</button>}
          <img src={expanded.src} alt={expanded.alt} onClick={() => setGallery([])} />
          {gallery.length > 1 && <button className="image-viewer-next" aria-label="Next image" onClick={event => { event.stopPropagation(); setIndex((index + 1) % gallery.length) }}>›</button>}
        </div>, document.body
      )}
      <ReactMarkdown
        remarkPlugins={[remarkMath]}
        rehypePlugins={[rehypeKatex, rehypeRaw]}
        components={{
          img: ImageComponent,
          a: LinkComponent,
        }}
      >
        {processedContent}
      </ReactMarkdown>
    </div>
  )
}
