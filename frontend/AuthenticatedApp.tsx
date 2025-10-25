
import React, { useState, useCallback } from 'react';
import HomePage from './pages/HomePage';
import DashboardPage from './pages/DashboardPage';
import Header from './components/Header';
import ProfileModal from './components/ProfileModal';
import { useAuth } from './context/AuthContext';

type Page = 'home' | 'dashboard';

const AuthenticatedApp: React.FC = () => {
  const { user } = useAuth();
  const [page, setPage] = useState<Page>('home');
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  const navigate = useCallback((targetPage: Page) => {
    setPage(targetPage);
  }, []);

  return (
    <>
      <Header
        onNavigateHome={() => navigate('home')}
        currentPage={page}
        onOpenProfile={() => setIsProfileModalOpen(true)}
      />
      <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        {page === 'home' && <HomePage onNavigate={() => navigate('dashboard')} />}
        {page === 'dashboard' && <DashboardPage />}
      </main>
      {isProfileModalOpen && user && (
        <ProfileModal user={user} onClose={() => setIsProfileModalOpen(false)} />
      )}
    </>
  );
};

export default AuthenticatedApp;