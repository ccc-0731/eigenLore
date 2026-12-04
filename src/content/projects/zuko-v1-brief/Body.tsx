import ZukoSections from '../zuko-shared/ZukoSections'
import { zukoBriefSections } from './sections'

export default function ZukoBriefBody() {
  return (
    <>
      <ZukoSections sections={zukoBriefSections} />
      <div className="text-base font-normal">
        <a className="text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary" href="https://ccc-0731.github.io/eigenLore/projects/zuko-v1/">Read the more detailed project documentation here!</a>
      </div>
    </>
  )
}
