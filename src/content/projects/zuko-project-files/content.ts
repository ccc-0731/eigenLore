import type { ContentItem } from '@/content/types'
import { publicFile } from '@/lib/site'
import { video } from '../zuko-shared/media'

export default {
  title: 'Zuko project files',
  description: 'Design files, schematics, and a summer design walkthrough.',
  date: '2026 Summer',
  slug: 'zuko-project-files',
  type: 'project',
  unlisted: true,
  content: `
## Zuko project files

- <a href="/zuko_documentation/Zuko%20KiCAD.zip" download>Download the KiCad project (.zip)</a>
- <a href="/zuko_documentation/Zuko.epro" download>Download the EasyEDA project (.epro)</a>

### Schematic PDF

<iframe class="zuko-pdf" src="${publicFile('/zuko_documentation/zuko_schematic.pdf')}" title="Zuko schematic PDF" loading="lazy"></iframe>

[Open Schematic PDF](/zuko_documentation/zuko_schematic.pdf)

### PCB Layout PDF

<iframe class="zuko-pdf" src="${publicFile('/zuko_documentation/zuko_layout.pdf')}" title="Zuko PCB layout PDF" loading="lazy"></iframe>

[Open PCB Layout PDF](/zuko_documentation/zuko_layout.pdf)


## Me over summer attempting to explain my questionable design choices before design review

I went over most of the schematic but the screen recording apparently froze before I showed the pcb layout so it's just kinda me talking

${video('WQ5MDKXryGE', 'Zuko summer design review')}

[Assembling Zuko, Fall 2026](/projects/zuko-v1)
`
} satisfies ContentItem
