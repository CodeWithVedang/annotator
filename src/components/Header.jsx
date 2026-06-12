import React, { useState, useRef, useEffect } from 'react';

export default function Header({ user, onLogout }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  // Extract username from email
  const username = user && user.email ? user.email.split('@')[0] : 'annotator';

  useEffect(() => {
    const onDocClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  return (
    <header className="app-header h-14 flex items-center justify-between px-4 select-none">
      {/* Left side */}
      <div className="flex items-center">
        <h1 className="text-sm font-semibold tracking-wider text-white font-sans uppercase">
          IntelliLabel
        </h1>
      </div>

      {/* Right side - profile with dropdown */}
      <div className="relative" ref={containerRef}>
        <button
          onClick={() => setOpen((s) => !s)}
          aria-haspopup="true"
          aria-expanded={open}
          className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.06)] flex items-center justify-center overflow-hidden">
            <svg className="w-5 h-5 text-[rgba(234,244,255,0.9)]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
          </div>
          <span className="text-[12px] text-[rgba(234,244,255,0.85)] font-medium">{username}</span>
        </button>

        {open && (
          <div className="absolute right-0 mt-2 w-40 bg-[rgba(0,0,0,0.45)] border border-[rgba(255,255,255,0.06)] rounded shadow-lg p-2">
            <button
              onClick={() => { setOpen(false); onLogout && onLogout(); }}
              className="w-full text-left px-3 py-2 text-sm text-[rgba(234,244,255,0.9)] hover:bg-[rgba(255,255,255,0.02)] rounded"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
