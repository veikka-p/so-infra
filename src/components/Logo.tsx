import { Link } from 'react-router-dom'

type LogoProps = {
  inverted?: boolean
}

export function Logo({ inverted = false }: LogoProps) {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-3 no-underline"
      aria-label="SO Infra Oy, etusivu"
    >
      <span className="grid h-10 w-10 place-items-center border-2 border-brand bg-charcoal font-display text-lg font-bold tracking-wide text-brand">
        SO
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-bold tracking-wide ${
            inverted ? 'text-white' : 'text-charcoal'
          }`}
        >
          SO Infra Oy
        </span>
        <span
          className={`mt-1 text-xs ${inverted ? 'text-white/80' : 'text-charcoal/70'}`}
        >
          Taivalkoski
        </span>
      </span>
    </Link>
  )
}
