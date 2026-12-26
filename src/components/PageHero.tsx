type PageHeroProps = {
  eyebrow?: string
  title: string
  intro?: string
}

export function PageHero({ eyebrow, title, intro }: PageHeroProps) {
  return (
    <section className="border-b-4 border-brand bg-charcoal">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-16">
        {eyebrow ? (
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="max-w-3xl font-display text-4xl font-bold text-white md:text-5xl">
          {title}
        </h1>
        {intro ? <p className="mt-5 max-w-3xl text-lg text-white/85">{intro}</p> : null}
      </div>
    </section>
  )
}
