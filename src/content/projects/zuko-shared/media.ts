import { publicFile } from '@/lib/site'

export const photo = (folder: string, file: string, caption: string) =>
  `<figure class="zuko-photo"><img src="/zuko_documentation/${folder}/${encodeURIComponent(file)}" alt="${caption}" loading="lazy" />${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`

export const video = (id: string, title: string) =>
  `<iframe class="zuko-video" src="https://www.youtube.com/embed/${id}" title="${title}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`

export const zukoSchematic = `<iframe class="zuko-pdf" src="${publicFile('/zuko_documentation/zuko_schematic.pdf')}" title="Zuko schematic PDF" loading="lazy"></iframe>`

export const zukoProgress = `

### Nov 9 - Fixing the buck converter (W12.1)

${photo('Nov 9 fixing buck converters', 'fixed converter.jpg', '')}

I blew hot air at the buck converter, poked it with some tweezers, and then it decided to work.

${photo('Nov 9 fixing buck converters', 'battery connected.jpg', '')}

I also desoldered to flip the orientation of the battery connector.

${photo('Nov 9 fixing buck converters', 'usb falling off.jpg', '')}

Just when I thought I got everything working and ready for plugging into a computer, the USB connector fell off again when I tried to plug it in. (RIP connector 💀)

### Nov 13 - Soldering the USB connector (W12.5)

It all works (finally)

It’s programmable! I made it the buzzer to buzz fire nation notes.

${photo('Nov 13 Programming', 'leds working.png', '')}

<video class="zuko-video" controls preload="metadata" src="${publicFile('/zuko_documentation/Nov 13 Programming/fire nation.mp4')}"></video>

Also, only one of my neopixels worked because I thought VSS was 5V and VDD was GND (It's the other way around!!!).

${zukoSchematic}
`
