import {
  Handshake,
  MapPinned,
  ShieldCheck,
  Truck,
  Zap,
} from 'lucide-react'
import { ButtonLink } from '../components/ButtonLink'
import { CtaBand } from '../components/CtaBand'
import { WorksitePhoto } from '../components/WorksitePhoto'
import { company, photos, services, strengths } from '../data/site'

const strengthIcons = [ShieldCheck, Truck, Handshake, MapPinned]

export function HomePage() {
  return (
    <>
      <section className="bg-charcoal">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 border border-brand px-3 py-1 text-sm font-semibold text-brand">
              <Zap className="h-4 w-4" aria-hidden="true" />
              Sähköverkostorakentaminen ja maanrakennus
            </p>
            <h1 className="font-display text-4xl font-bold leading-tight text-white md:text-6xl">
              {company.slogan}
            </h1>
            <p className="mt-5 text-xl text-brand">
              Sähköverkostorakentamisen ja maanrakennuksen ammattilainen.
            </p>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-white/90">
              <p>
                SO Infra Oy on taivalkoskelainen infra-alan yritys, joka tarjoaa
                ammattitaitoisia sähköverkosto- ja maanrakennuspalveluita
                Pohjois-Suomen alueella.
              </p>
              <p>
                Toimintamme perustuu lähes 40 vuoden kokemukseen infra-alalta,
                monipuoliseen kalustoon ja vastuulliseen tekemiseen.
              </p>
              <p>
                Palvelemme verkkoyhtiöitä, rakennusliikkeitä, infra-alan
                urakoitsijoita, kuntia, yrityksiä ja yksityisiä asiakkaita.
              </p>
              <p>
                Meille tärkeintä on työn laatu, sovituista asioista kiinni
                pitäminen ja sujuva yhteistyö.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to="/yhteystiedot">Ota yhteyttä</ButtonLink>
              <ButtonLink to="/yhteystiedot#tarjous" variant="secondary">
                Pyydä tarjous
              </ButtonLink>
            </div>
          </div>
          <WorksitePhoto {...photos[0]} />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="font-display text-3xl font-bold text-charcoal">
            Miksi SO Infra Oy
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {strengths.map((item, index) => {
              const Icon = strengthIcons[index]
              return (
                <article
                  key={item}
                  className="border-2 border-charcoal bg-white p-5 transition-colors duration-150 hover:border-brand"
                >
                  <Icon className="h-7 w-7 text-brand" aria-hidden="true" />
                  <p className="mt-4 font-semibold text-charcoal">{item}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="border-y-2 border-charcoal bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-charcoal/70">
                Palvelut
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold">
                Sähköverkostot, maanrakennus ja tiet
              </h2>
            </div>
            <ButtonLink to="/palvelut" variant="ghost">
              Katso palvelut
            </ButtonLink>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {services.map((service) => (
              <article key={service.id} className="border-2 border-charcoal p-6">
                <h3 className="font-display text-2xl font-bold">{service.title}</h3>
                <p className="mt-3 text-charcoal/80">{service.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="font-display text-3xl font-bold">Työmailta</h2>
          <p className="mt-3 max-w-2xl text-charcoal/80">
            Tutustu työmaakuviimme ja seuraa toimintaamme sosiaalisessa mediassa.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <WorksitePhoto {...photos[2]} />
            <WorksitePhoto {...photos[4]} />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
