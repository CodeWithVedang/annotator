import React, { useState } from 'react';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.endsWith('@nvdia.com')) {
      setError('Use company email');
      return;
    }
    setError('');
    onLogin({ email });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#141414] text-[#e0e0e0] font-sans">
      <div className="w-[360px] bg-[#1e1e1e] border border-[#2d2d2d] p-6 rounded shadow-none">
        <div className="text-center mb-6">
          <h1 className="text-xl font-semibold tracking-wider text-white">IntelliLabel</h1>
          <p className="text-xs text-zinc-500 mt-1 font-mono">Autonomous Driving Annotation</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-zinc-400 mb-1 font-medium">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              className="w-full bg-[#252525] border border-[#333] text-sm text-[#e0e0e0] px-3 py-2 rounded-sm focus:border-zinc-500 focus:ring-0 transition-none"
              placeholder="user@nvdia.com"
              required
            />
            {error && (
              <span className="block text-xs text-rose-500 mt-1 font-medium">
                {error}
              </span>
            )}
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-zinc-400 mb-1 font-medium">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#252525] border border-[#333] text-sm text-[#e0e0e0] px-3 py-2 rounded-sm focus:border-zinc-500 focus:ring-0 transition-none"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-zinc-700 hover:bg-zinc-650 text-white py-2 rounded-sm text-sm font-medium border border-zinc-600 transition-none cursor-pointer"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
