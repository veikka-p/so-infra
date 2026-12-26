import { Building2, Globe, Hash, Mail, MapPin, Phone, User } from 'lucide-react'
import { type FormEvent, useState } from 'react'
import { PageHero } from '../components/PageHero'
import { company, quoteServices } from '../data/site'

type FormState = {
  name: string
  company: string
  phone: string
  email: string
  service: string
  message: string
}

const emptyForm: FormState = {
  name: '',
  company: '',
  phone: '',
  email: '',
  service: '',
  message: '',
}

export function ContactPage() {
  const [form, setForm] = useState<FormState>(emptyForm)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!form.phone.trim() && !form.email.trim()) {
      setError('Anna puhelinnumero tai sähköpostiosoite, jotta voimme ottaa yhteyttä.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  function resetForm() {
    setForm(emptyForm)
    setSubmitted(false)
    setError('')
  }

  return (
    <>
      <PageHero
        eyebrow="Yhteystiedot"
        title="Ota yhteyttä"
        intro="Tarvitsetko kokenutta maanrakennusurakoitsijaa tai luotettavaa yhteistyökumppania sähköverkostorakentamiseen? Ota rohkeasti yhteyttä ja kerro työmaastasi."
      />

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <aside className="border-2 border-charcoal bg-charcoal p-6 text-white md:p-8">
          <h2 className="font-display text-2xl font-bold text-brand">{company.name}</h2>
          <ul className="mt-6 space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <User className="mt-0.5 h-5 w-5 text-brand" aria-hidden="true" />
              <span>
                {company.founder}
                <br />
                {company.role}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 text-brand" aria-hidden="true" />
              <span>{company.location}</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 text-brand" aria-hidden="true" />
              <span>
                Puhelin
                <br />
                {company.phone}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 text-brand" aria-hidden="true" />
              <span>
                Sähköposti
                <br />
                {company.email}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Hash className="mt-0.5 h-5 w-5 text-brand" aria-hidden="true" />
              <span>
                Y-tunnus
                <br />
                {company.businessId}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Globe className="mt-0.5 h-5 w-5 text-brand" aria-hidden="true" />
              <span>
                Verkkosivut
                <br />
                <a
                  href={company.website}
                  className="text-brand underline-offset-2 transition-colors duration-150 hover:text-white hover:underline"
                >
                  {company.website}
                </a>
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Building2 className="mt-0.5 h-5 w-5 text-brand" aria-hidden="true" />
              <span>Sähköverkostorakentaminen ja maanrakennus Pohjois-Suomessa</span>
            </li>
          </ul>
        </aside>

        <div id="tarjous" className="border-2 border-charcoal p-6 md:p-8">
          <h2 className="font-display text-3xl font-bold">Pyydä tarjous</h2>
          <p className="mt-3 text-charcoal/80">
            Täytä lomake, niin palaamme asiaan. Tämä on esittelymuotoinen
            lomake, eikä tietoja lähetetä eteenpäin.
          </p>

          {submitted ? (
            <div className="mt-8 border-2 border-brand bg-brand/15 p-6" role="status">
              <h3 className="font-display text-2xl font-bold">Kiitos yhteydenotosta</h3>
              <p className="mt-3">
                Lomake on esittelymuotoinen mockup/demo, joten viestiä ei
                lähetetty. Oikeassa käytössä ottaisimme yhteyttä mahdollisimman
                pian.
              </p>
              <button
                type="button"
                onClick={resetForm}
                className="mt-6 border-2 border-charcoal bg-charcoal px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-white hover:text-charcoal"
              >
                Lähetä uusi viesti
              </button>
            </div>
          ) : (
            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-semibold">
                  Nimi
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  value={form.name}
                  onChange={(event) => update('name', event.target.value)}
                  className="w-full border-2 border-charcoal px-3 py-3 outline-none transition-colors duration-150 focus:border-brand"
                />
              </div>

              <div>
                <label htmlFor="company" className="mb-2 block text-sm font-semibold">
                  Yritys <span className="font-normal text-charcoal/60">(valinnainen)</span>
                </label>
                <input
                  id="company"
                  name="company"
                  value={form.company}
                  onChange={(event) => update('company', event.target.value)}
                  className="w-full border-2 border-charcoal px-3 py-3 outline-none transition-colors duration-150 focus:border-brand"
                />
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="phone" className="mb-2 block text-sm font-semibold">
                    Puhelin
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(event) => update('phone', event.target.value)}
                    className="w-full border-2 border-charcoal px-3 py-3 outline-none transition-colors duration-150 focus:border-brand"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-semibold">
                    Sähköposti
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(event) => update('email', event.target.value)}
                    className="w-full border-2 border-charcoal px-3 py-3 outline-none transition-colors duration-150 focus:border-brand"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="service" className="mb-2 block text-sm font-semibold">
                  Palvelu
                </label>
                <select
                  id="service"
                  name="service"
                  required
                  value={form.service}
                  onChange={(event) => update('service', event.target.value)}
                  className="w-full border-2 border-charcoal bg-white px-3 py-3 outline-none transition-colors duration-150 focus:border-brand"
                >
                  <option value="">Valitse palvelu</option>
                  {quoteServices.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-semibold">
                  Viesti
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(event) => update('message', event.target.value)}
                  className="w-full border-2 border-charcoal px-3 py-3 outline-none transition-colors duration-150 focus:border-brand"
                />
              </div>

              {error ? (
                <p className="border-2 border-charcoal bg-brand px-4 py-3 text-sm font-medium text-charcoal" role="alert">
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                className="w-full border-2 border-brand bg-brand px-5 py-3 text-sm font-semibold text-charcoal transition-colors duration-150 hover:bg-charcoal hover:text-white md:w-auto"
              >
                Pyydä tarjous
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
