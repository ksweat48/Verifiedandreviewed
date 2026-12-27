import { useState } from 'react';
import { Loader2, Mail, Lock } from 'lucide-react';
import { supabase } from '../../services/supabase';

export default function AdminSignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    const { error: err } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (err) {
      setError('Sign-in failed. Please check your email and password.');
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-12 bg-cream">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <img src="/logo-coral.png" alt="" className="h-12 w-12 object-contain mx-auto mb-4" />
          <h1 className="font-serif text-2xl font-semibold text-ink-900">Verified &amp; Reviewed</h1>
          <p className="text-sm text-ink-500 mt-1">Administrator sign-in</p>
        </div>
        <form onSubmit={handleSubmit} className="card-line rounded-sm p-6 space-y-4">
          {error && (
            <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-sm px-3 py-2">{error}</p>
          )}
          <div>
            <label htmlFor="admin-email" className="input-label">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
              <input id="admin-email" type="email" required autoComplete="email" className="input-field !pl-9"
                value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
          </div>
          <div>
            <label htmlFor="admin-password" className="input-label">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
              <input id="admin-password" type="password" required autoComplete="current-password" className="input-field !pl-9"
                value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
          </div>
          <button type="submit" className="btn-primary w-full" disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Sign in'}
          </button>
        </form>
      </div>
    </main>
  );
}
