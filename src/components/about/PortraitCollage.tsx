import Image from 'next/image'
import { publicFile } from '@/lib/site'

export default function PortraitCollage({ className }: { className: string }) {
  return (
    <div className={className}>
      <div className="about-photo about-photo-circle absolute right-0 top-0 h-64 w-64 rotate-3">
        <Image src={publicFile('/erhai.JPG')} alt="Panda by Erhai Lake" fill priority className="object-cover" />
      </div>
      <div className="about-photo-golden absolute bottom-2 left-0 h-48 w-[19.4rem] -rotate-3">
        <Image src={publicFile('/discGolf.JPG')} alt="Panda playing disc golf" fill priority className="object-cover" />
      </div>
    </div>
  )
}
