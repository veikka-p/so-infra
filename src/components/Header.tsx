import { Menu, Phone, X } from 'lucide-react'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { navItems } from '../data/site'
import { ButtonLink } from './ButtonLink'
import { Logo } from './Logo'

export function Header() {
  const [open, setOpen] = useState(false)

  function closeMenu() {
    setOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 border-b-4 border-brand bg-charcoal">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Logo inverted />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Päävalikko">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'bg-brand text-charcoal'
                    : 'text-white hover:bg-white/10 hover:text-brand'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ButtonLink to="/yhteystiedot" className="gap-2">
            <Phone className="h-4 w-4" aria-hidden="true" />
            Ota yhteyttä
          </ButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center border-2 border-brand p-2 text-brand transition-colors duration-150 hover:bg-brand hover:text-charcoal lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          <span className="sr-only">{open ? 'Sulje valikko' : 'Avaa valikko'}</span>
        </button>
      </div>

      {open ? (
        <div id="mobile-menu" className="border-t border-brand/40 bg-charcoal lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-4 py-3 sm:px-6" aria-label="Mobiilivalikko">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `border-b border-white/10 px-2 py-3 text-base font-medium transition-colors duration-150 ${
                    isActive ? 'text-brand' : 'text-white hover:text-brand'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="flex flex-col gap-3 py-4" onClick={closeMenu}>
              <ButtonLink to="/yhteystiedot">Ota yhteyttä</ButtonLink>
              <ButtonLink to="/yhteystiedot#tarjous" variant="secondary">
                Pyydä tarjous
              </ButtonLink>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
