import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell.jsx'
import { PhoneFrame } from './components/PhoneFrame.jsx'
import { DemoModeProvider } from './context/DemoModeContext.jsx'
import { LanguageProvider } from './context/LanguageContext.jsx'
import { useAppConfig, useUiStrings } from './hooks/useAppData.js'
import { EmpowerPage } from './pages/EmpowerPage.jsx'
import { InfoCardDetailPage } from './pages/InfoCardDetailPage.jsx'
import { LandingPage } from './pages/LandingPage.jsx'
import { OptionsPage } from './pages/OptionsPage.jsx'
import { RightsPage } from './pages/RightsPage.jsx'
import { ServicesPage } from './pages/ServicesPage.jsx'

function AppRoutes({ config }) {
  return (
    <Routes>
      <Route path="/" element={<LandingPage config={config} />} />
      <Route path="/rights" element={<RightsPage />} />
      <Route
        path="/rights/:cardId"
        element={
          <InfoCardDetailPage
            backTo="/rights"
            backLabelKey="back_to_rights"
          />
        }
      />
      <Route path="/options" element={<OptionsPage />} />
      <Route
        path="/options/:cardId"
        element={
          <InfoCardDetailPage
            backTo="/options"
            backLabelKey="back_to_options"
          />
        }
      />
      <Route path="/services" element={<ServicesPage config={config} />} />
      <Route path="/empower" element={<EmpowerPage />} />
      <Route
        path="/empower/:cardId"
        element={
          <InfoCardDetailPage
            backTo="/empower"
            backLabelKey="back_to_future"
          />
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

function AppContent() {
  const { data: config, loading: configLoading } = useAppConfig()
  const {
    data: strings,
    loading: stringsLoading,
    error: stringsError,
  } = useUiStrings()

  if (configLoading || stringsLoading) {
    return (
      <PhoneFrame>
        <div className="flex-1 flex items-center justify-center px-4 text-sm text-[#5C524B]">
          Loading…
        </div>
      </PhoneFrame>
    )
  }

  if (stringsError || !strings) {
    return (
      <PhoneFrame>
        <div className="flex-1 flex items-center justify-center px-4 text-sm text-[#5C524B]">
          Could not load interface text.
        </div>
      </PhoneFrame>
    )
  }

  const defaultLanguage = config?.default_language || 'en'
  const supportedLanguages = Array.isArray(config?.languages)
    ? config.languages
    : ['en', 'am']

  return (
    <LanguageProvider
      strings={strings}
      defaultLanguage={defaultLanguage}
      supportedLanguages={supportedLanguages}
    >
      <DemoModeProvider>
        <PhoneFrame>
          <AppShell neutralUrl={config?.quick_exit?.neutral_url ?? null}>
            <AppRoutes config={config} />
          </AppShell>
        </PhoneFrame>
      </DemoModeProvider>
    </LanguageProvider>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}
