import { Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { company, navItems } from '../data/site'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="border-t-4 border-brand bg-charcoal text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <Logo inverted />
          <p className="mt-4 max-w-xs text-sm text-white/80">{company.slogan}</p>
        </div>

        <div>
          <h2 className="font-display text-lg font-bold text-brand">Sivut</h2>
          <ul className="mt-4 space-y-2">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-sm text-white transition-colors duration-150 hover:text-brand"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-lg font-bold text-brand">Yhteystiedot</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 text-brand" aria-hidden="true" />
              <span>
                {company.name}
                <br />
                {company.founder}, {company.role}
                <br />
                {company.location}
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-brand" aria-hidden="true" />
              <span>{company.phone}</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-brand" aria-hidden="true" />
              <span>{company.email}</span>
            </li>
          </ul>
          <Link
            to="/yhteystiedot#tarjous"
            className="mt-5 inline-flex border-2 border-brand bg-brand px-4 py-2 text-sm font-semibold text-charcoal transition-colors duration-150 hover:bg-white"
          >
            Pyydä tarjous
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-white/70 sm:px-6">
          © 2026 {company.name} · {company.website.replace('https://', '')}
        </p>
      </div>
    </footer>
  )
}
