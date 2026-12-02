import { OnboardingPage } from './pages/OnboardingPage/OnboardingPage';
import { DashboardPage } from './pages/DashboardPage/DashboardPage';
import { useState } from 'react';
import { AccountPage } from './pages/AccountPage/AccountPage';
import { BrowserRouter, HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage/LandingPage';
import { RegisterPage } from './pages/RegisterPage/RegisterPage';
import { LoginPage } from './pages/LoginPage/LoginPage';
import { EmailConfirmPage } from './pages/EmailConfirm/EmailConfirmPage';
import { EmailConfirmationSuccessfulPage } from './pages/EmailConfirmationSuccessful/EmailConfirmationSuccessfulPage';
import { TwoFactorPage } from './pages/TwoFactorPage/TwoFactorPage';
import { ErrorPage } from './pages/ErrorPage/ErrorPage';
import { PasswordRecoveryPage } from './pages/PasswordRecoveryPage/PasswordRecoveryPage';
import { PortfolioPage } from './pages/PortfolioPage/PortfolioPage';
import { OpportunitiesPage } from './pages/OpportunitiesPage/OpportunitiesPage';
import { AdmissionsPage } from './pages/AdmissionsPage/AdmissionsPage';
import { FavoritesPage } from './pages/FavoritesPage/FavoritesPage';

const Router = import.meta.env.MODE === 'github-pages' ? HashRouter : BrowserRouter;

function App() {
  const [session, setSession] = useState(null);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        {/* Вход и регистрация */}
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={session ? <Navigate to="/account" replace /> : <LoginPage />} />
        <Route path="/password-recovery" element={<PasswordRecoveryPage />} />

        {/* Подтверждение почты и 2FA */}
        <Route path="/email-confirm" element={<EmailConfirmPage onSignIn={setSession} />} />
        <Route
          path="/email-confirmed"
          element={<EmailConfirmationSuccessfulPage />}
        />
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/opportunities" element={<OpportunitiesPage />} />
        <Route path="/admissions" element={<AdmissionsPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/profile" element={<DashboardPage profileOnly />} />
        <Route path="/account" element={<AccountPage session={session} onSignOut={setSession} />} />
        <Route path="/2fa" element={<TwoFactorPage />} />
        <Route path="/404" element={<ErrorPage status={404} />} />
        <Route path="/500" element={<ErrorPage status={500} />} />

        <Route path="*" element={<ErrorPage status={404} />} />
      </Routes>
    </Router>
  );
}

export default App;
