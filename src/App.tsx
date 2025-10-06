import { useState, useEffect } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { Home } from './pages/Home';
import { AdminLogin } from './pages/AdminLogin';
import { AdminDashboard } from './pages/AdminDashboard';
import { ProtectedRoute } from './components/ProtectedRoute';

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const renderRoute = () => {
    if (currentPath === '/adminpanel') {
      return <AdminLogin />;
    }
    if (currentPath === '/adminpanel/dashboard') {
      return (
        <ProtectedRoute>
          <AdminDashboard />
        </ProtectedRoute>
      );
    }
    return <Home />;
  };

  return (
    <AuthProvider>
      {renderRoute()}
    </AuthProvider>
  );
}

export default App;
