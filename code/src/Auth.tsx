import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Mail, Lock, User, AtSign, ArrowRight, Music, Disc3, Headphones, Sparkles } from 'lucide-react';

interface AuthProps {
  onShowToast: (msg: string, type: 'success' | 'error') => void;
}

const MUSIC_NOTES = ['♪', '♫', '♬', '♩', '🎵', '🎶', '🎸', '🥁', '🎹', '🎷'];

export const Auth: React.FC<AuthProps> = ({ onShowToast }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');
  const [floatingNotes, setFloatingNotes] = useState<{ id: number; note: string; x: number; delay: number }[]>([]);

  useEffect(() => {
    setFloatingNotes(
      Array.from({ length: 8 }, (_, i) => ({
        id: i,
        note: MUSIC_NOTES[Math.floor(Math.random() * MUSIC_NOTES.length)],
        x: 10 + Math.random() * 80,
        delay: Math.random() * 5,
      }))
    );
  }, []);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        onShowToast('Welcome back to MelodyBlend! 🎧', 'success');
      } else {
        const trimmedUsername = username.trim().toLowerCase();
        if (trimmedUsername.length < 3) throw new Error('Username must be at least 3 characters.');

        const { data: existingUser } = await supabase
          .from('profiles')
          .select('username')
          .eq('username', trimmedUsername)
          .maybeSingle();

        if (existingUser) throw new Error('Username already taken. Please choose another.');

        const { data: authData, error: signupErr } = await supabase.auth.signUp({ email, password });
        if (signupErr) throw signupErr;
        if (!authData.user) throw new Error('Sign up failed. Please try again.');

        const userId = authData.user.id;

        await supabase.from('profiles').insert({
          id: userId,
          username: trimmedUsername,
          display_name: displayName.trim() || trimmedUsername,
          bio: bio.trim() || 'MelodyBlend listener',
          avatar_url: `https://api.dicebear.com/7.x/adventurer/svg?seed=${trimmedUsername}`,
        });

        await supabase.from('user_preferences').insert({
          user_id: userId,
          preferred_genres: ['Pop', 'Bollywood'],
          preferred_moods: ['Chill'],
          preferred_eras: ['2020s'],
        });

        await supabase.from('listening_streaks').insert({
          user_id: userId,
          current_streak: 0,
          longest_streak: 0,
          last_listened_date: null,
        });

        onShowToast('Account created! Welcome to MelodyBlend 🎶', 'success');
      }
    } catch (err: any) {
      onShowToast(err.message || 'Authentication error', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    if (loading) return;
    setLoading(true);
    try {
      await supabase.auth.signInWithPassword({ email: 'demo@melodyblend.com', password: 'demopass123' });
      onShowToast('Signed in as Demo User! 🎵', 'success');
    } catch (e: any) {
      onShowToast(e.message || 'Demo login failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full bg-darkBg/80 border border-darkBorder rounded-xl pl-10 pr-4 py-3 text-sm text-textPrimary placeholder-textSecondary/50 focus:outline-none focus:border-brandPrimary/60 focus:ring-2 focus:ring-brandPrimary/10 transition-all duration-200";

  return (
    <div className="relative flex items-center justify-center min-h-[90vh] px-4 overflow-hidden">
      
      {/* ─── Ambient Background ─── */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-96 h-96 rounded-full opacity-20 blur-3xl animate-glow"
          style={{ background: 'radial-gradient(circle, #6366f1, transparent 70%)', top: '-10%', right: '-5%' }}
        />
        <div className="absolute w-64 h-64 rounded-full opacity-15 blur-3xl animate-glow"
          style={{ background: 'radial-gradient(circle, #a855f7, transparent 70%)', bottom: '10%', left: '-5%', animationDelay: '2s' }}
        />
        {/* Floating notes */}
        {floatingNotes.map((n) => (
          <div
            key={n.id}
            className="absolute text-2xl opacity-10 animate-float select-none pointer-events-none"
            style={{ left: `${n.x}%`, bottom: '-20px', animationDelay: `${n.delay}s`, animationDuration: `${8 + n.delay}s` }}
          >
            {n.note}
          </div>
        ))}
      </div>

      {/* ─── Auth Card ─── */}
      <div className="relative w-full max-w-md z-10">
        {/* Logo */}
        <div className="text-center mb-8 animate-slide-up">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="relative">
              <Disc3 size={40} className="text-brandPrimary animate-spin-slow" />
              <div className="absolute inset-0 blur-lg rounded-full bg-brandPrimary/30 animate-glow" />
            </div>
            <h1 className="text-3xl font-extrabold">
              Melody<span className="gradient-text">Blend</span>
            </h1>
          </div>
          <p className="text-textSecondary text-sm">Your ultimate music discovery platform</p>
        </div>

        <div className="glass rounded-3xl overflow-hidden shadow-2xl">
          {/* Tab Switcher */}
          <div className="flex border-b border-darkBorder/50">
            {[
              { label: '🎧 Sign In', value: true },
              { label: '🎶 Sign Up', value: false },
            ].map(({ label, value }) => (
              <button
                key={label}
                onClick={() => setIsLogin(value)}
                className={`flex-1 py-4 text-sm font-bold transition-all duration-200 ${
                  isLogin === value
                    ? 'text-brandPrimary border-b-2 border-brandPrimary bg-brandPrimary/5'
                    : 'text-textSecondary hover:text-textPrimary'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="p-8">
            {/* Header */}
            <div className="mb-6">
              <h2 className="text-2xl font-extrabold text-textPrimary">
                {isLogin ? 'Welcome back ✨' : 'Join the Blend 🎵'}
              </h2>
              <p className="text-textSecondary text-xs mt-1">
                {isLogin
                  ? 'Sign in to access your personalized music dashboard.'
                  : 'Create your account and start discovering music.'}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {!isLogin && (
                <>
                  <div>
                    <label className="text-xs font-bold text-textSecondary mb-1.5 block uppercase tracking-wider">Username</label>
                    <div className="relative">
                      <AtSign size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-textSecondary" />
                      <input type="text" placeholder="john_doe" value={username} onChange={(e) => setUsername(e.target.value)} className={inputClass} required />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-textSecondary mb-1.5 block uppercase tracking-wider">Display Name</label>
                    <div className="relative">
                      <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-textSecondary" />
                      <input type="text" placeholder="John Doe" value={displayName} onChange={(e) => setDisplayName(e.target.value)} className={inputClass} required />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-textSecondary mb-1.5 block uppercase tracking-wider">Bio (Optional)</label>
                    <textarea
                      placeholder="Tell us your music vibe..."
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className="w-full bg-darkBg/80 border border-darkBorder rounded-xl px-4 py-3 text-sm text-textPrimary placeholder-textSecondary/50 focus:outline-none focus:border-brandPrimary/60 focus:ring-2 focus:ring-brandPrimary/10 transition-all duration-200 min-h-[70px] resize-none"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="text-xs font-bold text-textSecondary mb-1.5 block uppercase tracking-wider">Email</label>
                <div className="relative">
                  <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-textSecondary" />
                  <input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} required />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-textSecondary mb-1.5 block uppercase tracking-wider">Password</label>
                <div className="relative">
                  <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-textSecondary" />
                  <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} className={inputClass} required />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary text-white font-bold text-sm py-3.5 px-4 rounded-xl shadow-lg flex items-center justify-center gap-2 mt-2 transition-all duration-200 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <div className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    {isLogin ? 'Sign In' : 'Create Account'}
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-3 my-5">
              <div className="flex-1 h-px bg-darkBorder/50" />
              <span className="text-xs text-textSecondary font-semibold">OR</span>
              <div className="flex-1 h-px bg-darkBorder/50" />
            </div>

            {/* Demo Button */}
            <button
              onClick={handleDemoLogin}
              disabled={loading}
              className="w-full glass-light text-textPrimary font-bold text-sm py-3.5 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 hover:border-brandPrimary/30 disabled:opacity-50"
            >
              <Sparkles size={16} className="text-brandPrimary" />
              ⚡ Quick Demo Access (Instant Login)
            </button>

            <p className="text-center text-[10px] text-textSecondary mt-4">
              Demo account has full access to all features with 1500+ songs
            </p>
          </div>
        </div>

        {/* Feature badges */}
        <div className="flex justify-center gap-4 mt-6 flex-wrap">
          {[
            { icon: Music, text: '1500+ Songs' },
            { icon: Headphones, text: 'Free Preview' },
            { icon: Sparkles, text: 'AI Discovery' },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-1.5 text-xs text-textSecondary glass-light px-3 py-1.5 rounded-full border border-darkBorder/30">
              <Icon size={12} className="text-brandPrimary" />
              {text}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Auth;
