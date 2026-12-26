import { CtaBand } from '../components/CtaBand'
import { PageHero } from '../components/PageHero'
import { WorksitePhoto } from '../components/WorksitePhoto'
import { photos } from '../data/site'

export function ReferencesPage() {
  return (
    <>
      <PageHero
        eyebrow="Referenssit"
        title="Osaamista käytännössä"
        intro="Toteutamme sähköverkostorakentamisen ja maanrakennuksen töitä vaihtelevissa ja vaativissa olosuhteissa."
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <article className="border-2 border-charcoal p-6 md:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-charcoal/60">
            Referenssi
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold">
            Sähköverkon saneeraus – Taivalkoski 2026
          </h2>
          <ul className="mt-6 grid gap-3 md:grid-cols-3">
            {[
              'Maakaapelointi',
              'Kaapelien auraus ja esiauraus',
              'Sähköverkostorakentamisen maanrakennustyöt',
            ].map((item) => (
              <li key={item} className="border-l-4 border-brand pl-3">
                {item}
              </li>
            ))}
          </ul>
        </article>

        <p className="mt-10 text-lg text-charcoal/85">
          Tutustu työmaakuviimme ja seuraa toimintaamme sosiaalisessa mediassa.
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {photos.map((photo) => (
            <WorksitePhoto key={photo.id} {...photo} />
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  )
}
