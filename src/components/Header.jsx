import React from 'react';

export default function Header({ user }) {
  // Extract username from email
  const username = user && user.email ? user.email.split('@')[0] : 'annotator';

  return (
    <header className="h-14 bg-[#1a1a1a] border-b border-[#2d2d2d] flex items-center justify-between px-4 select-none">
      {/* Left side */}
      <div className="flex items-center">
        <h1 className="text-sm font-semibold tracking-wider text-white font-sans uppercase">
          IntelliLabel
        </h1>
      </div>

      {/* Right side */}
      <div className="flex flex-col items-center">
        {/* Circular profile picture */}
        <div className="w-7 h-7 rounded-full bg-zinc-700 border border-zinc-600 flex items-center justify-center overflow-hidden">
          <svg className="w-4 h-4 text-zinc-300" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
          </svg>
        </div>
        {/* Username below profile image */}
        <span className="text-[10px] text-zinc-400 mt-0.5 leading-none font-mono">
          {username}
        </span>
      </div>
    </header>
  );
}
