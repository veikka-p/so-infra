import { CtaBand } from '../components/CtaBand'
import { PageHero } from '../components/PageHero'
import { WorksitePhoto } from '../components/WorksitePhoto'
import { equipment, photos } from '../data/site'

export function EquipmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Kalusto"
        title="Monipuolinen kalusto vaativiinkin työolosuhteisiin"
        intro="Oma kalustomme mahdollistaa tehokkaan työskentelyn sekä joustavat siirtymiset työmaiden välillä."
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-5 md:grid-cols-2">
          {equipment.map((machine) => (
            <article key={machine.title} className="border-2 border-charcoal p-6">
              <h2 className="font-display text-2xl font-bold">{machine.title}</h2>
              <ul className="mt-5 space-y-2">
                {machine.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 bg-brand" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <WorksitePhoto {...photos[0]} />
          <WorksitePhoto {...photos[1]} />
        </div>
      </section>

      <CtaBand />
    </>
  )
}
