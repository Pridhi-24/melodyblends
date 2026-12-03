import { useState, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { supabase } from './lib/supabaseClient';
import { Profile, Song } from './types';
import { Navbar } from './components/Navbar';
import { LandingPage } from './pages/LandingPage';
import { Auth } from './pages/Auth';
import { Dashboard } from './pages/Dashboard';
import { Discover } from './pages/Discover';
import { Artists } from './pages/Artists';
import { Playlists } from './pages/Playlists';
import { UserProfile } from './pages/UserProfile';
import { ArtistProfile } from './pages/ArtistProfile';
import { Blend } from './pages/Blend';
import { TestRunner } from './pages/TestRunner';
import { Toast } from './components/Toast';
import { AudioPlayer } from './components/AudioPlayer';

export function App() {
  const [session, setSession] = useState<any>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  
  // Audio Player State with Queue
  const [activeTrack, setActiveTrack] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [queue, setQueue] = useState<Song[]>([]);
  const [queueIndex, setQueueIndex] = useState(0);

  // Toast notifications
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastType, setToastType] = useState<'success' | 'error' | 'info'>('info');

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    setToastMessage(message);
    setToastType(type);
  };

  const handlePlayTrack = useCallback((song: Song, newQueue?: Song[]) => {
    setActiveTrack(song);
    setIsPlaying(true);
    if (newQueue && newQueue.length > 0) {
      setQueue(newQueue);
      const idx = newQueue.findIndex(s => s.id === song.id);
      setQueueIndex(idx >= 0 ? idx : 0);
    } else {
      setQueue([song]);
      setQueueIndex(0);
    }
  }, []);

  const handleNextTrack = useCallback(() => {
    if (queue.length === 0) return;
    const nextIdx = (queueIndex + 1) % queue.length;
    setQueueIndex(nextIdx);
    setActiveTrack(queue[nextIdx]);
    setIsPlaying(true);
  }, [queue, queueIndex]);

  const handlePreviousTrack = useCallback(() => {
    if (queue.length === 0) return;
    const prevIdx = (queueIndex - 1 + queue.length) % queue.length;
    setQueueIndex(prevIdx);
    setActiveTrack(queue[prevIdx]);
    setIsPlaying(true);
  }, [queue, queueIndex]);

  useEffect(() => {
    const initSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setSession(session);
      
      if (session?.user) {
        const { data: prof } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .maybeSingle();
        setProfile(prof);
      }
      setAuthChecked(true);
    };

    initSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event: any, currentSession: any) => {
      setSession(currentSession);
      if (currentSession?.user) {
        const { data: prof } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', currentSession.user.id)
          .maybeSingle();
        setProfile(prof);
      } else {
        setProfile(null);
      }
    });

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-darkBackground flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brandPrimary"></div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-darkBackground text-textPrimary flex flex-col font-sans">
        <Navbar 
          authenticated={!!session} 
          username={profile?.display_name || 'MelodyBlend Team (P³H)'} 
          onLogout={() => {
            setSession(null);
            setProfile(null);
            showToast('Logged out successfully', 'info');
          }}
        />

        <main className={`flex-1 ${session ? 'pt-20 pb-28 md:pb-24 px-4 sm:px-6 md:px-8' : ''}`}>
          <Routes>
            <Route path="/" element={session ? <Navigate to="/dashboard" replace /> : <LandingPage />} />
            <Route path="/auth" element={session ? <Navigate to="/dashboard" replace /> : <Auth onShowToast={showToast} />} />
            
            <Route 
              path="/dashboard" 
              element={session ? <Dashboard session={session} profile={profile} onShowToast={showToast} onPlaySong={handlePlayTrack} /> : <Navigate to="/auth" replace />} 
            />
            <Route 
              path="/discover" 
              element={session ? <Discover session={session} onShowToast={showToast} onPlaySong={handlePlayTrack} /> : <Navigate to="/auth" replace />} 
            />
            <Route 
              path="/artists" 
              element={session ? <Artists session={session} onShowToast={showToast} onPlaySong={handlePlayTrack} /> : <Navigate to="/auth" replace />} 
            />
            <Route 
              path="/blends" 
              element={session ? <Blend session={session} profile={profile} onShowToast={showToast} onPlaySong={handlePlayTrack} /> : <Navigate to="/auth" replace />} 
            />
            <Route 
              path="/blends/:inviteCode" 
              element={session ? <Blend session={session} profile={profile} onShowToast={showToast} onPlaySong={handlePlayTrack} /> : <Navigate to="/auth" replace />} 
            />
            <Route 
              path="/blend/:inviteCode" 
              element={session ? <Blend session={session} profile={profile} onShowToast={showToast} onPlaySong={handlePlayTrack} /> : <Navigate to="/auth" replace />} 
            />
            <Route 
              path="/playlists" 
              element={session ? <Playlists session={session} onShowToast={showToast} onPlaySong={handlePlayTrack} /> : <Navigate to="/auth" replace />} 
            />
            <Route 
              path="/profile" 
              element={session ? <UserProfile session={session} isOwn={true} onShowToast={showToast} /> : <Navigate to="/auth" replace />} 
            />
            <Route 
              path="/user/:userId" 
              element={session ? <UserProfile session={session} isOwn={false} onShowToast={showToast} /> : <Navigate to="/auth" replace />} 
            />
            <Route 
              path="/artist/:artistId" 
              element={session ? <ArtistProfile session={session} onShowToast={showToast} onPlaySong={handlePlayTrack} /> : <Navigate to="/auth" replace />} 
            />
            <Route 
              path="/test" 
              element={<TestRunner />} 
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Global Persistent Audio Player */}
        {activeTrack && (
          <AudioPlayer 
            activeTrack={activeTrack}
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
            onShowToast={showToast}
            queue={queue}
            onNextSong={handleNextTrack}
            onPrevSong={handlePreviousTrack}
          />
        )}

        {/* Global Toast Alerts */}
        {toastMessage && (
          <Toast 
            message={toastMessage} 
            type={toastType} 
            onClose={() => setToastMessage(null)} 
          />
        )}
      </div>
    </Router>
  );
}
export default App;
