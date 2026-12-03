import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Share2, Flame, Compass, ArrowRight, Music, Play, Headphones, Zap, Star, Users } from 'lucide-react';

const FEATURED_ARTISTS = [
  { name: 'Arijit Singh', genre: 'Bollywood', color: '#6366f1', img: 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg' },
  { name: 'AP Dhillon', genre: 'Punjabi', color: '#a855f7', img: 'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg' },
  { name: 'A.R. Rahman', genre: 'Fusion', color: '#06b6d4', img: 'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a8/92/ca/a892ca65-89ae-7ce3-ce08-e5aef83cfd11/00602527009230.rgb.jpg/500x500bb.jpg' },
  { name: 'Diljit Dosanjh', genre: 'Punjabi', color: '#10b981', img: 'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg' },
  { name: 'Shreya Ghoshal', genre: 'Bollywood', color: '#ec4899', img: 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/500x500bb.jpg' },
  { name: 'Badshah', genre: 'Hip-Hop', color: '#f59e0b', img: 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg' },
];

const STATS = [
  { value: '1500+', label: 'Songs', icon: Music },
  { value: '39+', label: 'Artists', icon: Headphones },
  { value: '10+', label: 'Genres', icon: Sparkles },
  { value: '∞', label: 'Blends', icon: Zap },
];

const FEATURES = [
  {
    icon: Share2,
    title: 'Music Blend',
    description: 'Combine your listening history with friends. Discover mutual taste overlaps and generate a dynamic joint playlist.',
    color: 'from-indigo-600 to-violet-600',
    glowColor: 'rgba(99, 102, 241, 0.3)',
    badge: 'Taste Matching →',
    badgeColor: 'text-indigo-400 bg-indigo-950 border-indigo-900',
  },
  {
    icon: Compass,
    title: 'Personalized Discovery',
    description: 'Filter by Bollywood, Punjabi, Pop & Indie genres. Blend moods and eras for hyper-personalized daily playlists.',
    color: 'from-violet-600 to-pink-600',
    glowColor: 'rgba(168, 85, 247, 0.3)',
    badge: 'AI-Powered →',
    badgeColor: 'text-violet-400 bg-violet-950 border-violet-900',
  },
  {
    icon: Flame,
    title: 'Listening Streaks',
    description: 'Build your daily music habit. Listen every day to maintain your streak and unlock exclusive profile milestones.',
    color: 'from-orange-600 to-red-600',
    glowColor: 'rgba(234, 88, 12, 0.3)',
    badge: 'Gamified →',
    badgeColor: 'text-orange-400 bg-orange-950 border-orange-900',
  },
];

export const LandingPage: React.FC = () => {
  const [currentArtist, setCurrentArtist] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentArtist((prev) => (prev + 1) % FEATURED_ARTISTS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const artist = FEATURED_ARTISTS[currentArtist];

  return (
    <div className="flex flex-col items-center min-h-screen overflow-x-hidden">

      {/* ── Hero Section ── */}
      <section className="relative w-full min-h-[90vh] flex flex-col items-center justify-center text-center px-4 py-20 overflow-hidden">
        
        {/* Ambient Background Blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div 
            className="absolute w-[600px] h-[600px] rounded-full opacity-20 blur-3xl animate-glow transition-all duration-1000"
            style={{ background: `radial-gradient(circle, ${artist.color} 0%, transparent 70%)`, top: '-10%', left: '50%', transform: 'translateX(-50%)' }}
          />
          <div className="absolute w-80 h-80 rounded-full bg-purple-600 opacity-10 blur-3xl animate-glow top-1/3 -left-20" style={{ animationDelay: '2s' }} />
          <div className="absolute w-60 h-60 rounded-full bg-cyan-600 opacity-10 blur-3xl animate-glow bottom-1/4 -right-10" style={{ animationDelay: '4s' }} />
          {/* Grid lines */}
          <div 
            className="absolute inset-0 opacity-5"
            style={{ backgroundImage: 'linear-gradient(rgba(99,102,241,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.3) 1px, transparent 1px)', backgroundSize: '60px 60px' }}
          />
        </div>

        {/* Floating Artist Bubble */}
        <div 
          ref={heroRef}
          className={`relative z-10 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          {/* Rotating Artist Preview */}
          <div className="relative mx-auto mb-8 w-32 h-32 animate-float">
            <div 
              className="absolute inset-0 rounded-full blur-lg opacity-60 transition-all duration-1000"
              style={{ background: artist.color }}
            />
            <img 
              src={artist.img}
              alt={artist.name}
              className="relative w-32 h-32 rounded-full object-cover border-2 border-white/20 shadow-2xl transition-all duration-700"
              key={currentArtist}
              style={{ animation: 'fadeIn 0.5s ease-out' }}
            />
            {/* Play indicator */}
            <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-brandPrimary rounded-full flex items-center justify-center border-2 border-darkBg shadow-lg neon-glow">
              <Play size={12} fill="white" className="text-white ml-0.5" />
            </div>
          </div>

          {/* Group Project Badge */}
          <div className="mb-4">
            <span className="text-xs font-bold uppercase tracking-widest text-brandPrimary bg-brandPrimary/10 border border-brandPrimary/30 px-4 py-1.5 rounded-full inline-flex items-center gap-2 shadow-lg shadow-brandPrimary/10">
              👥 Group Project • Hey MelodyBlend Team! 🚀
            </span>
          </div>

          {/* Rotating artist name */}
          <div className="mb-6 transition-all duration-500" key={currentArtist}>
            <span className="text-xs font-semibold uppercase tracking-widest text-purple-400 bg-purple-950/80 border border-purple-900/50 px-4 py-1.5 rounded-full">
              🎵 Now Featuring: {artist.name}
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-none mb-6">
            <span className="text-textPrimary block">Your Music.</span>
            <span className="text-textPrimary block">Their Music.</span>
            <span 
              className="block mt-2"
              style={{ 
                background: 'linear-gradient(135deg, #6366f1, #a855f7, #06b6d4)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              One Blend. 🎧
            </span>
          </h1>

          <p className="text-lg md:text-xl text-textSecondary mb-10 max-w-2xl mx-auto leading-relaxed">
            MelodyBlend is the ultimate music discovery & social blending platform. 
            <strong className="text-textPrimary"> Stream 1500+ songs</strong>, blend music taste with friends, 
            and track your daily listening streaks.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/auth"
              className="group relative inline-flex items-center gap-2 text-white font-bold text-base px-10 py-4 rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 hover:scale-105 btn-primary"
            >
              <span className="relative z-10 flex items-center gap-2">
                Start for Free <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            <Link
              to="/auth"
              className="inline-flex items-center gap-2 glass text-textPrimary font-bold text-base px-10 py-4 rounded-2xl transition-all duration-300 hover:scale-105 hover:border-brandPrimary/40"
            >
              <Play size={16} /> Quick Demo ⚡
            </Link>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="w-full max-w-5xl mx-auto px-4 -mt-8 mb-16 relative z-10">
        <div className="glass rounded-2xl p-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className="flex flex-col items-center gap-1 text-center">
                <Icon size={20} className="text-brandPrimary mb-1" />
                <span className="text-3xl font-extrabold gradient-text">{stat.value}</span>
                <span className="text-xs text-textSecondary font-semibold uppercase tracking-wider">{stat.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Features Grid ── */}
      <section className="w-full max-w-6xl mx-auto px-4 mb-24">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-brandAccent bg-cyan-950/50 border border-cyan-900/30 px-4 py-1.5 rounded-full">Features</span>
          <h2 className="text-4xl md:text-5xl font-extrabold mt-4 mb-3">Everything you need</h2>
          <p className="text-textSecondary max-w-lg mx-auto">Music discovery reimagined with AI-powered recommendations, social blending, and gamified streaks.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURES.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <div
                key={i}
                className="card-hover group relative bg-darkCard border border-darkBorder rounded-3xl p-8 flex flex-col overflow-hidden"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {/* Ambient Glow on Hover */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl blur-xl"
                  style={{ background: `radial-gradient(circle at 30% 30%, ${feat.glowColor}, transparent 60%)` }}
                />

                <div className={`p-4 rounded-2xl bg-gradient-to-br ${feat.color} w-fit mb-6 shadow-lg`}>
                  <Icon size={26} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-textPrimary">{feat.title}</h3>
                <p className="text-textSecondary text-sm leading-relaxed mb-6 flex-1">{feat.description}</p>
                <span className={`text-xs font-bold border px-3 py-1.5 rounded-full w-fit ${feat.badgeColor}`}>
                  {feat.badge}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Artist Showcase ── */}
      <section className="w-full max-w-6xl mx-auto px-4 mb-24">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-3">Featuring Top Artists</h2>
          <p className="text-textSecondary text-sm">From Bollywood to Punjabi, Pop to Hip-Hop — all in one place.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          {FEATURED_ARTISTS.map((a, i) => (
            <div
              key={i}
              className="flex items-center gap-3 glass-light rounded-2xl px-5 py-3 card-hover group cursor-pointer"
            >
              <img src={a.img} alt={a.name} className="w-10 h-10 rounded-full object-cover border border-white/10" />
              <div>
                <p className="text-sm font-bold text-textPrimary">{a.name}</p>
                <p className="text-xs text-textSecondary">{a.genre}</p>
              </div>
              <div className="ml-2 w-2 h-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: a.color }} />
            </div>
          ))}
        </div>
      </section>

      {/* ── Compatibility Section ── */}
      <section className="w-full max-w-5xl mx-auto px-4 mb-24">
        <div className="relative rounded-3xl overflow-hidden border border-darkBorder p-8 md:p-14 flex flex-col md:flex-row items-center gap-10"
          style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.08) 0%, rgba(168,85,247,0.05) 50%, rgba(6,182,212,0.08) 100%)' }}
        >
          {/* Decorative circles */}
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full border border-indigo-900/30 opacity-40" />
          <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full border border-purple-900/30 opacity-40" />

          <div className="max-w-md relative z-10">
            <span className="text-xs font-bold uppercase tracking-wider text-brandSecondary bg-purple-950/70 border border-purple-900/50 px-4 py-1.5 rounded-full inline-block mb-4">
              🎯 Social Taste Matching
            </span>
            <h2 className="text-4xl font-extrabold mb-4 leading-tight">
              How compatible is your music taste?
            </h2>
            <p className="text-textSecondary text-sm leading-relaxed mb-6">
              Our Blend algorithm compares favorite artists, songs, genres, and histories to calculate a precise compatibility score. Share a link, invite friends, and let MelodyBlend compose the perfect shared soundtrack.
            </p>
            <Link to="/auth" className="inline-flex items-center gap-2 text-sm font-bold text-white btn-primary px-6 py-3 rounded-xl">
              <Users size={16} /> Try a Blend <ArrowRight size={14} />
            </Link>
          </div>

          {/* Mock Blend Card */}
          <div className="w-full max-w-sm glass rounded-2xl p-6 shadow-2xl flex flex-col gap-4 relative z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img src={FEATURED_ARTISTS[0].img} alt="" className="w-8 h-8 rounded-full border border-white/10" />
                <img src={FEATURED_ARTISTS[3].img} alt="" className="w-8 h-8 rounded-full border border-white/10 -ml-2" />
                <span className="text-sm font-semibold text-textSecondary ml-1">Aarav & Tanya</span>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-purple-950 border border-purple-900 text-brandSecondary">
                <Star size={10} className="inline" /> 88% Match
              </span>
            </div>

            <div className="relative h-2 w-full bg-darkBg rounded-full overflow-hidden">
              <div 
                className="h-full rounded-full animate-gradient"
                style={{ width: '88%', background: 'linear-gradient(90deg, #6366f1, #a855f7, #06b6d4)' }}
              />
            </div>

            <div className="space-y-2 mt-1">
              {[
                { key: 'Shared Artists', val: 'Arijit Singh, Diljit' },
                { key: 'Common Genre', val: 'Punjabi, Bollywood' },
                { key: 'Blend Songs', val: '24 tracks curated' },
              ].map((row, i) => (
                <div key={i} className="flex justify-between items-center text-xs p-2.5 rounded-xl bg-darkBg/70 border border-darkBorder">
                  <span className="text-textSecondary">{row.key}</span>
                  <span className="text-textPrimary font-semibold">{row.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="w-full max-w-4xl mx-auto px-4 mb-24 text-center">
        <div className="relative rounded-3xl p-12 border border-indigo-900/30 overflow-hidden"
          style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.12), rgba(168,85,247,0.08))' }}
        >
          <div className="absolute inset-0 animate-glow pointer-events-none"
            style={{ background: 'radial-gradient(circle at center, rgba(99,102,241,0.15), transparent 70%)' }}
          />
          <Music size={48} className="text-brandPrimary mx-auto mb-6 opacity-80" />
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">Ready to blend?</h2>
          <p className="text-textSecondary mb-8 text-lg max-w-xl mx-auto">Join MelodyBlend and start discovering music that truly matches your soul.</p>
          <Link 
            to="/auth"
            className="inline-flex items-center gap-3 btn-primary text-white font-bold text-lg px-12 py-5 rounded-2xl"
          >
            Get Started Free <ArrowRight size={20} />
          </Link>
        </div>
      </section>

    </div>
  );
};
