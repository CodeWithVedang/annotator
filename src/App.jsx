import React, { useState, useEffect } from 'react';
import Login from './pages/Login';
import Annotation from './pages/Annotation';

function App() {
  const [user, setUser] = useState(null);

  // Load stored auth on mount (supports sessionStorage or localStorage)
  useEffect(() => {
    try {
      const raw = localStorage.getItem('auth_user') || sessionStorage.getItem('auth_user');
      if (raw) {
        setUser(JSON.parse(raw));
      }
    } catch (err) {
      // ignore parse errors
    }
  }, []);

  const handleLogin = (userData, token, remember) => {
    // store token and user
    try {
      const raw = JSON.stringify(userData);
      if (remember) {
        localStorage.setItem('auth_token', token);
        localStorage.setItem('auth_user', raw);
      } else {
        sessionStorage.setItem('auth_token', token);
        sessionStorage.setItem('auth_user', raw);
      }
    } catch (err) {
      // ignore storage errors
    }
    setUser(userData);
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('auth_user');
      sessionStorage.removeItem('auth_token');
      sessionStorage.removeItem('auth_user');
    } catch (err) {}
    setUser(null);
  };

  return (
    <div className="w-full min-h-screen font-sans antialiased">
      {user ? (
        <Annotation user={user} onLogout={handleLogout} />
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;
