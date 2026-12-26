import { Check } from 'lucide-react'
import { CtaBand } from '../components/CtaBand'
import { PageHero } from '../components/PageHero'
import { services } from '../data/site'

export function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Palvelut"
        title="Sähköverkostorakentaminen ja maanrakennus"
        intro="Tarjoamme sähköverkosto- ja maanrakennuspalveluita Pohjois-Suomen alueella verkkoyhtiöille, urakoitsijoille, kunnille ja yksityisille asiakkaille."
      />

      <div className="mx-auto max-w-6xl space-y-8 px-4 py-14 sm:px-6">
        {services.map((service, index) => (
          <article
            key={service.id}
            id={service.id}
            className="border-2 border-charcoal bg-white p-6 md:p-8"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-charcoal/60">
              0{index + 1}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold">{service.title}</h2>
            <p className="mt-4 max-w-3xl text-lg text-charcoal/85">{service.summary}</p>
            {'bullets' in service && service.bullets ? (
              <ul className="mt-6 grid gap-3 md:grid-cols-2">
                {service.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            {'extra' in service && service.extra ? (
              <p className="mt-6 border-l-4 border-brand pl-4 text-charcoal/85">
                {service.extra}
              </p>
            ) : null}
          </article>
        ))}
      </div>

      <CtaBand title="Kerro työmaastasi – pyydä tarjous." />
    </>
  )
}
