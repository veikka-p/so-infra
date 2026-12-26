import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { CompanyPage } from './pages/CompanyPage'
import { ContactPage } from './pages/ContactPage'
import { EquipmentPage } from './pages/EquipmentPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ReferencesPage } from './pages/ReferencesPage'
import { ServicesPage } from './pages/ServicesPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/palvelut" element={<ServicesPage />} />
        <Route path="/kalusto" element={<EquipmentPage />} />
        <Route path="/yritys" element={<CompanyPage />} />
        <Route path="/referenssit" element={<ReferencesPage />} />
        <Route path="/yhteystiedot" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
