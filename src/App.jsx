import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell.jsx'
import { PhoneFrame } from './components/PhoneFrame.jsx'
import { DemoModeProvider } from './context/DemoModeContext.jsx'
import { LanguageProvider } from './context/LanguageContext.jsx'
import { OfflineMarksProvider } from './context/OfflineMarksContext.jsx'
import { useAppConfig, useUiStrings } from './hooks/useAppData.js'
import { EmpowerCategoryPage } from './pages/EmpowerCategoryPage.jsx'
import { EmpowerPage } from './pages/EmpowerPage.jsx'
import { EmpowerSectionPage } from './pages/EmpowerSectionPage.jsx'
import { GuidePage } from './pages/GuidePage.jsx'
import { InfoCardDetailPage } from './pages/InfoCardDetailPage.jsx'
import { LandingPage } from './pages/LandingPage.jsx'
import { MorePage } from './pages/MorePage.jsx'
import { OptionsPage } from './pages/OptionsPage.jsx'
import { RightsPage } from './pages/RightsPage.jsx'
import { ServicesPage } from './pages/ServicesPage.jsx'
import { SupportDetailPage } from './pages/SupportDetailPage.jsx'
import { UssdPage } from './pages/UssdPage.jsx'

function AppRoutes({ config }) {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/guide" element={<GuidePage />} />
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
      <Route path="/options/:pathwayId" element={<SupportDetailPage />} />
      <Route path="/services" element={<ServicesPage config={config} />} />
      <Route path="/more" element={<MorePage />} />
      <Route path="/ussd" element={<UssdPage />} />
      <Route path="/empower" element={<EmpowerPage />} />
      <Route
        path="/empower/vocational"
        element={<EmpowerSectionPage sectionId="vocational" />}
      />
      <Route
        path="/empower/vocational/:categoryId"
        element={<EmpowerCategoryPage sectionId="vocational" />}
      />
      <Route
        path="/empower/financial-literacy"
        element={<EmpowerSectionPage sectionId="financial_literacy" />}
      />
      <Route
        path="/empower/digital-skills"
        element={<EmpowerSectionPage sectionId="digital_skills" />}
      />
      <Route
        path="/empower/digital-skills/:categoryId"
        element={<EmpowerCategoryPage sectionId="digital_skills" />}
      />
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
  const { data: config, loading: configLoading, error: configError } =
    useAppConfig()
  const {
    data: strings,
    loading: stringsLoading,
    error: stringsError,
  } = useUiStrings()

  if (configError || stringsError) {
    return (
      <PhoneFrame>
        <div className="flex-1 flex items-center justify-center px-4 text-sm text-[#5C524B]">
          Could not load app data. Check that public/data/ is synced.
        </div>
      </PhoneFrame>
    )
  }

  if (configLoading || stringsLoading || !config || !strings) {
    return (
      <PhoneFrame>
        <div className="flex-1 flex items-center justify-center px-4 text-sm text-[#5C524B]">
          Loading…
        </div>
      </PhoneFrame>
    )
  }

  return (
    <LanguageProvider
      strings={strings}
      defaultLanguage={config.default_language ?? 'en'}
      supportedLanguages={config.languages ?? ['en', 'am']}
    >
      <DemoModeProvider>
        <OfflineMarksProvider>
          <PhoneFrame>
            <AppShell neutralUrl={config?.quick_exit?.neutral_url ?? null}>
              <AppRoutes config={config} />
            </AppShell>
          </PhoneFrame>
        </OfflineMarksProvider>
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
