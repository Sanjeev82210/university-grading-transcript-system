import React from 'react';
import { useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import AuthenticatedApp from './AuthenticatedApp';

const App: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen font-sans bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-950 text-slate-800 dark:text-slate-300 transition-colors duration-300">
      {user ? <AuthenticatedApp /> : <LoginPage />}
    </div>
  );
};

export default App;