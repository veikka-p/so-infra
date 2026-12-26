import { ButtonLink } from './ButtonLink'

type CtaBandProps = {
  title?: string
}

export function CtaBand({
  title = 'Ota yhteyttä – toteutetaan seuraava työmaa yhdessä.',
}: CtaBandProps) {
  return (
    <section className="bg-charcoal">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center">
        <h2 className="max-w-2xl font-display text-3xl font-bold text-white md:text-4xl">
          {title}
        </h2>
        <div className="flex flex-wrap gap-3">
          <ButtonLink to="/yhteystiedot">Ota yhteyttä</ButtonLink>
          <ButtonLink to="/yhteystiedot#tarjous" variant="secondary">
            Pyydä tarjous
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
