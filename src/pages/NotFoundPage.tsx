import { ButtonLink } from '../components/ButtonLink'
import { PageHero } from '../components/PageHero'

export function NotFoundPage() {
  return (
    <>
      <PageHero
        eyebrow="404"
        title="Sivua ei löytynyt"
        intro="Tarkista osoite tai palaa etusivulle."
      />
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <ButtonLink to="/" variant="ghost">
          Etusivulle
        </ButtonLink>
      </div>
    </>
  )
}
