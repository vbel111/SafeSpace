import { useEffect, useState } from 'react'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'

import {
  AboutSection,
  BackgroundDecor,
  ContactSection,
  CounsellorSpace,
  EntryChoiceModal,
  Footer,
  HeroSection,
  Navbar,
  NotFoundPage,
  VentSpace,
} from './components'

function App() {
  const [isEntryModalOpen, setIsEntryModalOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if (location.pathname !== '/') {
      setIsEntryModalOpen(false)
      return
    }

    if (location.hash) {
      const id = location.hash.replace('#', '')
      const section = document.getElementById(id)
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }, [location])

  const goToVentSpace = () => {
    navigate('/vent')
    setIsEntryModalOpen(false)
  }

  const goToCounsellorSpace = () => {
    navigate('/counsellor')
    setIsEntryModalOpen(false)
  }

  const goBackHome = () => {
    navigate('/')
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-stone-100 text-zinc-900">
      <BackgroundDecor />
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <HeroSection onEnterSafespace={() => setIsEntryModalOpen(true)} />
              <AboutSection />
              <ContactSection />
              <Footer />
            </>
          }
        />
        <Route path="/vent" element={<VentSpace onBackHome={goBackHome} />} />
        <Route
          path="/counsellor"
          element={<CounsellorSpace onBackHome={goBackHome} />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <EntryChoiceModal
        isOpen={isEntryModalOpen}
        onClose={() => setIsEntryModalOpen(false)}
        onJoinVentSpace={goToVentSpace}
        onConnectCounsellor={goToCounsellorSpace}
      />
    </main>
  )
}

export default App
