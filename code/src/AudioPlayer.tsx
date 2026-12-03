import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Song } from '../types';
import { Play, Pause, Volume2, VolumeX, SkipForward, SkipBack, Repeat, Shuffle, ChevronDown, ChevronUp, Heart } from 'lucide-react';

interface AudioPlayerProps {
  activeTrack: Song | null;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  onShowToast: (msg: string, type: 'success' | 'error' | 'info') => void;
  queue?: Song[];
  onNextSong?: () => void;
  onPrevSong?: () => void;
}

// Reliable 30-second preview fallback pool (free public domain / CC)
const FALLBACK_PREVIEWS = [
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
];

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  activeTrack,
  isPlaying,
  setIsPlaying,
  onShowToast,
  queue = [],
  onNextSong,
  onPrevSong,
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const progressRef = useRef<HTMLInputElement | null>(null);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isFavourite, setIsFavourite] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [fallbackIdx, setFallbackIdx] = useState(0);
  const [audioSrc, setAudioSrc] = useState('');

  // Determine best audio source
  useEffect(() => {
    if (!activeTrack) return;
    const url = activeTrack.external_url;
    if (url && url.startsWith('http')) {
      setAudioSrc(url);
    } else {
      setAudioSrc(FALLBACK_PREVIEWS[fallbackIdx % FALLBACK_PREVIEWS.length]);
    }
    setCurrentTime(0);
    setDuration(0);
    setIsLoading(true);
  }, [activeTrack]);

  const tryPlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !audioSrc) return;
    
    audio.play().catch((err) => {
      console.warn('[AudioPlayer] Playback error, trying fallback:', err.message);
      if (!audioSrc.includes('soundhelix.com')) {
        // Try fallback
        const fb = FALLBACK_PREVIEWS[fallbackIdx % FALLBACK_PREVIEWS.length];
        setFallbackIdx(f => f + 1);
        setAudioSrc(fb);
        onShowToast(`Preview unavailable — playing sample audio 🎵`, 'info');
      } else {
        setIsPlaying(false);
        onShowToast('Please click the page first to enable audio autoplay.', 'info');
      }
    });
  }, [audioSrc, fallbackIdx]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !audioSrc) return;
    audio.src = audioSrc;
    audio.volume = isMuted ? 0 : volume;
    audio.load();
    if (isPlaying) {
      setTimeout(() => tryPlay(), 200);
    }
  }, [audioSrc]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      tryPlay();
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  const handleTogglePlay = () => {
    if (!audioSrc) {
      onShowToast('No audio source for this track', 'error');
      return;
    }
    setIsPlaying(!isPlaying);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      // Update progress bar fill
      if (progressRef.current && duration > 0) {
        const pct = (audioRef.current.currentTime / duration) * 100;
        progressRef.current.style.setProperty('--progress', `${pct}%`);
      }
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
      setIsLoading(false);
    }
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = parseFloat(e.target.value);
    setVolume(v);
    setIsMuted(v === 0);
    if (audioRef.current) {
      audioRef.current.volume = v;
      audioRef.current.muted = v === 0;
    }
  };

  const handleToggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    if (audioRef.current) {
      audioRef.current.muted = next;
      audioRef.current.volume = next ? 0 : volume;
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
    if (onNextSong) onNextSong();
    else setIsPlaying(false);
  };

  const formatTime = (time: number) => {
    if (!isFinite(time) || isNaN(time)) return '0:00';
    const m = Math.floor(time / 60);
    const s = Math.floor(time % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  if (!activeTrack) return null;

  const coverUrl = activeTrack.album_image_url || 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=400';
  const artistName = activeTrack.artists?.name || 'Unknown Artist';
  const progressPct = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <>
      {/* Hidden audio element */}
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
        onError={() => {
          if (!audioSrc.includes('soundhelix.com')) {
            setAudioSrc(FALLBACK_PREVIEWS[0]);
            onShowToast('Switching to preview audio 🎵', 'info');
          }
        }}
        preload="auto"
      />

      {/* ─── Expanded Player (Full View) ─── */}
      {isExpanded && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setIsExpanded(false)} />
          <div className="relative w-full max-w-sm mx-auto rounded-t-3xl overflow-hidden shadow-2xl"
            style={{ background: 'linear-gradient(180deg, rgba(13,19,32,0.98) 0%, #060a12 100%)', backdropFilter: 'blur(40px)' }}
          >
            {/* Blurred album bg */}
            <div className="absolute inset-0 opacity-20 blur-3xl" style={{ backgroundImage: `url(${coverUrl})`, backgroundSize: 'cover' }} />
            
            <div className="relative z-10 p-8 flex flex-col items-center gap-6">
              {/* Close handle */}
              <button onClick={() => setIsExpanded(false)} className="text-textSecondary hover:text-textPrimary transition">
                <ChevronDown size={24} />
              </button>

              {/* Album Art */}
              <div className="relative group">
                <div className="absolute inset-0 rounded-3xl blur-xl opacity-60 scale-95 transition-all duration-300" style={{ background: `url(${coverUrl}) center/cover` }} />
                <img 
                  src={coverUrl} 
                  alt={activeTrack.title}
                  className={`relative w-64 h-64 rounded-3xl object-cover shadow-2xl border border-white/10 transition-all duration-500 ${isPlaying ? 'scale-105' : 'scale-100'}`}
                />
              </div>

              {/* Track info */}
              <div className="text-center">
                <h3 className="text-xl font-extrabold text-textPrimary mb-1 truncate max-w-xs">{activeTrack.title}</h3>
                <p className="text-textSecondary text-sm font-medium">{artistName}</p>
                <div className="flex gap-2 mt-2 justify-center">
                  <span className="text-xs bg-darkBorder text-textSecondary px-2 py-0.5 rounded-md">{activeTrack.genre}</span>
                  <span className="text-xs bg-darkBorder text-textSecondary px-2 py-0.5 rounded-md">{activeTrack.mood}</span>
                </div>
              </div>

              {/* Wave bars visualizer */}
              {isPlaying && (
                <div className="flex items-end gap-1 h-8">
                  {[14, 20, 12, 24, 18, 10, 22, 16, 8, 20].map((h, i) => (
                    <div
                      key={i}
                      className="wave-bar bg-brandPrimary"
                      style={{ height: `${h}px`, animationDelay: `${i * 0.1}s` }}
                    />
                  ))}
                </div>
              )}

              {/* Progress */}
              <div className="w-full">
                <input
                  type="range"
                  ref={progressRef}
                  min={0}
                  max={duration || 1}
                  value={currentTime}
                  onChange={handleProgressChange}
                  className="w-full h-1.5 rounded-full cursor-pointer"
                  style={{ accentColor: '#6366f1', background: `linear-gradient(to right, #6366f1 ${progressPct}%, rgba(99,102,241,0.2) ${progressPct}%)` }}
                />
                <div className="flex justify-between text-xs text-textSecondary mt-1.5 font-semibold">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-6">
                <button onClick={onPrevSong} disabled={!onPrevSong} className="text-textSecondary hover:text-textPrimary transition disabled:opacity-30">
                  <SkipBack size={24} />
                </button>
                <button
                  onClick={handleTogglePlay}
                  className="w-16 h-16 rounded-full flex items-center justify-center text-white shadow-xl transition-all duration-200 hover:scale-110 neon-glow"
                  style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
                >
                  {isLoading ? (
                    <div className="spinner" style={{ width: 20, height: 20, borderWidth: 2 }} />
                  ) : isPlaying ? (
                    <Pause size={24} fill="white" />
                  ) : (
                    <Play size={24} fill="white" className="ml-1" />
                  )}
                </button>
                <button onClick={onNextSong} disabled={!onNextSong} className="text-textSecondary hover:text-textPrimary transition disabled:opacity-30">
                  <SkipForward size={24} />
                </button>
              </div>

              {/* Volume */}
              <div className="flex items-center gap-3 w-full">
                <button onClick={handleToggleMute} className="text-textSecondary hover:text-textPrimary transition flex-shrink-0">
                  {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.02}
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="flex-1 h-1.5 rounded-full cursor-pointer"
                  style={{ accentColor: '#6366f1' }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── Compact Bottom Bar ─── */}
      <div className="fixed bottom-0 left-0 right-0 z-50 glass border-t border-darkBorder/60"
        style={{ height: '72px', boxShadow: '0 -4px 30px rgba(0,0,0,0.5)' }}
      >
        {/* Progress line on top of bar */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-darkBorder/50 overflow-hidden">
          <div 
            className="h-full transition-all duration-300"
            style={{ 
              width: `${progressPct}%`,
              background: 'linear-gradient(90deg, #6366f1, #a855f7)' 
            }}
          />
        </div>

        <div className="flex items-center justify-between h-full px-4 md:px-6 gap-4">
          
          {/* Track Info - Left */}
          <button 
            onClick={() => setIsExpanded(true)}
            className="flex items-center gap-3 min-w-0 flex-1 hover:opacity-80 transition text-left"
          >
            <div className="relative flex-shrink-0">
              <img
                src={coverUrl}
                alt={activeTrack.title}
                className={`w-11 h-11 object-cover rounded-xl border border-white/10 shadow-lg transition-all duration-500 ${isPlaying ? 'scale-105' : ''}`}
                style={{ animation: isPlaying ? 'rotate360 20s linear infinite' : 'none', borderRadius: '50%' }}
              />
              {isPlaying && (
                <div className="absolute inset-0 rounded-full border-2 border-brandPrimary/40 animate-ping pointer-events-none" />
              )}
            </div>
            <div className="min-w-0 truncate">
              <p className="text-sm font-bold text-textPrimary truncate">{activeTrack.title}</p>
              <p className="text-xs text-textSecondary truncate">{artistName}</p>
            </div>
            <ChevronUp size={14} className="text-textSecondary flex-shrink-0 hidden md:block" />
          </button>

          {/* Controls - Center */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <button onClick={onPrevSong} disabled={!onPrevSong} 
              className="text-textSecondary hover:text-textPrimary transition disabled:opacity-30 hidden md:block">
              <SkipBack size={18} />
            </button>
            <button
              onClick={handleTogglePlay}
              className="w-10 h-10 rounded-full flex items-center justify-center text-white shadow-lg transition-all duration-200 hover:scale-110"
              style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
            >
              {isLoading ? (
                <div style={{ width: 14, height: 14, border: '2px solid rgba(255,255,255,0.4)', borderTopColor: 'white', borderRadius: '50%', animation: 'rotate360 0.8s linear infinite' }} />
              ) : isPlaying ? (
                <Pause size={16} fill="white" />
              ) : (
                <Play size={16} fill="white" className="ml-0.5" />
              )}
            </button>
            <button onClick={onNextSong} disabled={!onNextSong}
              className="text-textSecondary hover:text-textPrimary transition disabled:opacity-30">
              <SkipForward size={18} />
            </button>
          </div>

          {/* Volume - Right */}
          <div className="flex items-center gap-2 flex-shrink-0 hidden md:flex">
            {/* Wave visualizer when playing */}
            {isPlaying && (
              <div className="flex items-end gap-0.5 h-5 mr-1">
                {[3, 5, 4, 6, 3].map((h, i) => (
                  <div key={i} className="wave-bar bg-brandPrimary/70" style={{ height: `${h * 3}px`, width: '2px', animationDelay: `${i * 0.12}s` }} />
                ))}
              </div>
            )}
            <button onClick={handleToggleMute} className="text-textSecondary hover:text-textPrimary transition">
              {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className="w-20 h-1 rounded-full cursor-pointer"
              style={{ accentColor: '#6366f1' }}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default AudioPlayer;
