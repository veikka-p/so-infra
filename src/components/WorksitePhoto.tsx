import { Camera } from 'lucide-react'
import { useState } from 'react'

type WorksitePhotoProps = {
  src: string
  filename: string
  caption: string
  className?: string
}

export function WorksitePhoto({
  src,
  filename,
  caption,
  className = '',
}: WorksitePhotoProps) {
  const [failed, setFailed] = useState(false)

  return (
    <figure className={`overflow-hidden border-2 border-charcoal bg-charcoal ${className}`}>
      <div className="relative aspect-[4/3] bg-charcoal">
        {!failed ? (
          <img
            src={src}
            alt={caption}
            className="h-full w-full object-cover"
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 px-5 text-center">
            <span className="pointer-events-none absolute inset-3 border border-brand/70" />
            <span className="pointer-events-none absolute left-3 top-3 h-4 w-4 border-l-2 border-t-2 border-brand" />
            <span className="pointer-events-none absolute right-3 top-3 h-4 w-4 border-r-2 border-t-2 border-brand" />
            <span className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-brand" />
            <span className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b-2 border-r-2 border-brand" />
            <Camera className="h-8 w-8 text-brand" aria-hidden="true" />
            <p className="font-display text-lg font-semibold text-white">{caption}</p>
            <p className="max-w-xs text-sm text-white/80">
              Työmaakuva lisätään myöhemmin. Tallenna tiedosto nimellä{' '}
              <span className="font-semibold text-brand">{filename}</span> kansioon{' '}
              <span className="font-semibold text-brand">public/photos/</span>.
            </p>
          </div>
        )}
      </div>
      <figcaption className="border-t-2 border-brand bg-charcoal px-4 py-3 text-sm font-medium text-white">
        {caption}
      </figcaption>
    </figure>
  )
}
