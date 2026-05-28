import React, { useState } from 'react';
import Login from './pages/Login';
import Annotation from './pages/Annotation';

function App() {
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  return (
    <div className="w-full min-h-screen bg-[#141414] text-[#e0e0e0] font-sans antialiased">
      {user ? (
        <Annotation user={user} />
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;
