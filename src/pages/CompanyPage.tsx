import { CtaBand } from '../components/CtaBand'
import { PageHero } from '../components/PageHero'
import { cornerstones } from '../data/site'

export function CompanyPage() {
  return (
    <>
      <PageHero
        eyebrow="Yritys"
        title="Uusi yritys – vuosikymmenten kokemus"
        intro="SO Infra Oy on vuonna 2026 perustettu taivalkoskelainen infra-alan yritys."
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-5 text-lg leading-relaxed text-charcoal/90">
            <p>
              Yrityksen perustajalla Sauli Ohtamaalla on lähes 40 vuoden kokemus
              maanrakennuksesta, infra-alan urakoinnista ja yrittäjyydestä.
            </p>
            <p>
              Vaikka yritys on uusi, sen taustalla on vuosikymmenten käytännön
              kokemus erilaisista työmaista ja vaativista työolosuhteista.
            </p>
            <p>
              Tavoitteenamme on rakentaa kestäviä asiakassuhteita ja olla
              yhteistyökumppani, jonka tekemiseen voi luottaa.
            </p>
            <p>
              Kotipaikkamme on Taivalkoski, ja toimimme erityisesti
              Pohjois-Pohjanmaan, Kainuun ja Lapin alueella.
            </p>
          </div>

          <aside className="border-2 border-charcoal bg-charcoal p-6 text-white">
            <h2 className="font-display text-2xl font-bold text-brand">
              Toimintamme kulmakivet
            </h2>
            <ul className="mt-5 space-y-3">
              {cornerstones.map((item) => (
                <li key={item} className="border-b border-white/15 pb-3 last:border-b-0">
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
