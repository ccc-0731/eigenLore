import MarkdownRenderer from '@/components/content/MarkdownRenderer'

interface ZukoSectionsProps {
  sections: { id: string; content: string }[]
}

export default function ZukoSections({ sections }: ZukoSectionsProps) {
  return sections.map(section => (
    <section key={section.id} id={section.id} className={`zuko-section zuko-${section.id}-card rounded-[2rem] border border-white/70 bg-white/90 p-7 shadow-xl shadow-slate-900/5 sm:p-12`}>
      <MarkdownRenderer content={section.content} gallerySelector=".zuko-gallery" />
    </section>
  ))
}
