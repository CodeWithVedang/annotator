import React, { useState } from 'react';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [remember, setRemember] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.endsWith('@nvdia.com')) {
      setError('Use company email');
      return;
    }
    setError('');

    // Create a simple token encoding email:password (base64)
    const token = btoa(`${email}:${password}`);

    // pass remember so parent can persist correctly
    onLogin({ email }, token, remember);
  };

  return (
    <div className="min-h-screen flex items-center justify-center login-bg px-6">
      <div className="glass-card w-full max-w-md">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-extrabold tracking-wide text-white">IntelliLabel</h1>
          <p className="text-sm text-zinc-200/70 mt-1 font-medium">Autonomous Driving Annotation</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs uppercase tracking-wider text-zinc-300 mb-2 font-semibold">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              className="glass-input w-full text-sm px-4 py-3"
              placeholder="user@nvdia.com"
              required
            />
            {error && (
              <span className="block text-xs text-rose-400 mt-2 font-medium">
                {error}
              </span>
            )}
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-zinc-300 mb-2 font-semibold">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="glass-input w-full text-sm px-4 py-3"
              placeholder="••••••••"
              required
            />
          </div>

          <div className="flex items-center justify-between text-xs">
            <label className="flex items-center gap-2 text-zinc-300">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="accent-blue-400" />
              Remember me
            </label>
            <button type="button" className="text-blue-200/80 hover:underline text-xs">Forgot?</button>
          </div>

          <button
            type="submit"
            className="primary-btn w-full text-sm font-semibold py-3"
          >
            Sign in
          </button>

          <div className="text-center text-xs text-zinc-300/70">
            or continue with
          </div>

          <div className="flex gap-3 justify-center">
            <button type="button" className="social-btn">G</button>
            <button type="button" className="social-btn">in</button>
            <button type="button" className="social-btn">f</button>
          </div>
        </form>
      </div>
    </div>
  );
}
