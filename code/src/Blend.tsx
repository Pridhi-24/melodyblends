import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import { Blend as BlendType, Profile, Song } from '../types';
import { calculateStreakUpdate, getLocalTodayDateString } from '../utils/streaks';
import { SongCard } from '../components/SongCard';
import { PlaylistModal } from '../components/PlaylistModal';
import { 
  communityUsers, 
  curatedBlends, 
  getBlendByCodeOrId, 
  generateDynamicBlend,
  CommunityUser,
  CuratedDuoBlend
} from '../lib/blendCommunityData';
import { 
  Users, 
  Copy, 
  Share2, 
  Sparkles, 
  AlertCircle, 
  ArrowLeft, 
  Music, 
  Play, 
  Shuffle, 
  Search, 
  Flame, 
  Heart, 
  Zap, 
  Sliders, 
  CheckCircle2, 
  Compass,
  Headphones,
  Radio,
  Plus
} from 'lucide-react';

interface BlendProps {
  session: any;
  profile: Profile | null;
  onShowToast: (msg: string, type: 'success' | 'error' | 'info') => void;
  onPlaySong: (song: Song, queue?: Song[]) => void;
}

export const Blend: React.FC<BlendProps> = ({ session, profile, onShowToast, onPlaySong }) => {
  const { inviteCode } = useParams<{ inviteCode: string }>();
  const navigate = useNavigate();
  const userId = session?.user?.id || 'user-demo-id';

  // Global state
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'playlists' | 'users' | 'generator'>('playlists');
  const [searchQuery, setSearchQuery] = useState('');
  const [genreFilter, setGenreFilter] = useState('All');
  const [favourites, setFavourites] = useState<string[]>([]);
  const [selectedSongId, setSelectedSongId] = useState<string | null>(null);
  const [isPlaylistModalOpen, setIsPlaylistModalOpen] = useState(false);

  // Single Blend Detail view state (when inviteCode is present)
  const [currentBlend, setCurrentBlend] = useState<CuratedDuoBlend | null>(null);
  const [blendFilter, setBlendFilter] = useState<'all' | 'both_like' | 'user_a' | 'user_b'>('all');

  // Generator State
  const [selectedUserA, setSelectedUserA] = useState<string>('user-prashant');
  const [selectedUserB, setSelectedUserB] = useState<string>('user-pranav');
  const [generatorResult, setGeneratorResult] = useState<CuratedDuoBlend | null>(null);

  // Quick Code Join input
  const [inputCode, setInputCode] = useState('');

  // Load user favorites and current blend if inviteCode is present
  useEffect(() => {
    loadUserFavorites();
    if (inviteCode) {
      loadBlendDetails(inviteCode);
    } else {
      setCurrentBlend(null);
    }
  }, [inviteCode, userId]);

  const loadUserFavorites = async () => {
    try {
      const { data: favSongs } = await supabase
        .from('user_favourite_songs')
        .select('song_id')
        .eq('user_id', userId);
      setFavourites(favSongs?.map((f: any) => f.song_id) || []);
    } catch (e) {
      console.error(e);
    }
  };

  const loadBlendDetails = (code: string) => {
    setLoading(true);
    const found = getBlendByCodeOrId(code);
    if (found) {
      setCurrentBlend(found);
    } else {
      // Check in mockStore / supabase
      supabase.from('blends').select('*').eq('invite_code', code).maybeSingle().then(({ data }: any) => {
        if (data) {
          // If in db, fallback to nearest curated blend or generate
          const fallback = curatedBlends[0];
          setCurrentBlend(fallback);
        } else {
          setCurrentBlend(null);
        }
      });
    }
    setLoading(false);
  };

  // Play single track with streak logging
  const handlePlaySong = async (song: Song, queue?: Song[]) => {
    try {
      await supabase.from('listening_history').insert({ user_id: userId, song_id: song.id });
      const { data: streak } = await supabase.from('listening_streaks').select('*').eq('user_id', userId).maybeSingle();
      const today = getLocalTodayDateString();
      const nextStreak = calculateStreakUpdate(streak?.current_streak || 0, streak?.longest_streak || 0, streak?.last_listened_date || null, today);
      
      await supabase.from('listening_streaks').update({
        current_streak: nextStreak.current_streak,
        longest_streak: nextStreak.longest_streak,
        last_listened_date: nextStreak.last_listened_date,
        updated_at: new Date().toISOString(),
      }).eq('user_id', userId);

      onShowToast(`Playing: ${song.title}`, 'success');
      onPlaySong(song, queue);
    } catch (err: any) {
      console.error(err);
      onPlaySong(song, queue);
    }
  };

  // Play entire blended playlist
  const handlePlayEntireBlend = (blendToPlay: CuratedDuoBlend, shuffle = false) => {
    if (!blendToPlay.songs || blendToPlay.songs.length === 0) return;
    let songList = blendToPlay.songs.map(s => s.song);
    if (shuffle) {
      songList = [...songList].sort(() => Math.random() - 0.5);
    }
    const firstSong = songList[0];
    onShowToast(`Streaming Blend: ${blendToPlay.name}`, 'success');
    handlePlaySong(firstSong, songList);
  };

  const handleToggleFavourite = async (songId: string) => {
    const isFav = favourites.includes(songId);
    try {
      if (isFav) {
        await supabase.from('user_favourite_songs').delete().eq('user_id', userId).eq('song_id', songId);
        setFavourites(prev => prev.filter(id => id !== songId));
        onShowToast("Removed from favorites", "info");
      } else {
        await supabase.from('user_favourite_songs').insert({ user_id: userId, song_id: songId });
        setFavourites(prev => [...prev, songId]);
        onShowToast("Added to favorites!", "success");
      }
    } catch (err: any) {
      onShowToast(err.message || "Action failed", "error");
    }
  };

  const handleCopyLink = (code: string) => {
    const link = `${window.location.origin}/blend/${code}`;
    navigator.clipboard.writeText(link);
    onShowToast("Invite link copied to clipboard!", "success");
  };

  const handleGenerateCustomBlend = () => {
    const userA = communityUsers.find(u => u.id === selectedUserA) || communityUsers[0];
    const userB = communityUsers.find(u => u.id === selectedUserB) || communityUsers[1];
    
    if (userA.id === userB.id) {
      onShowToast("Please choose two different friends to blend tastes!", "error");
      return;
    }

    const newBlend = generateDynamicBlend(userA, userB);
    setGeneratorResult(newBlend);
    onShowToast(`Generated taste blend between ${userA.name} & ${userB.name}!`, "success");
  };

  const handleStartBlendWithUser = (user: CommunityUser) => {
    // Look for existing blend or generate dynamic one
    const existing = curatedBlends.find(b => 
      (b.userA.id === user.id || b.userB.id === user.id)
    );
    if (existing) {
      navigate(`/blend/${existing.code}`);
    } else {
      const currentUserObj: CommunityUser = {
        id: 'user-prashant',
        name: profile?.display_name || 'Prashant Narayan (P³H)',
        username: profile?.username || 'prashant_k',
        avatar: profile?.avatar_url || 'https://api.dicebear.com/7.x/adventurer/svg?seed=Prashant',
        bio: 'Bollywood, Lo-Fi & EDM listener',
        genres: ['Bollywood', 'Lo-Fi', 'Pop'],
        score: user.score,
        status: 'Online'
      };
      const dyn = generateDynamicBlend(currentUserObj, user);
      setCurrentBlend(dyn);
      navigate(`/blend/${dyn.code}`);
    }
  };

  // Filtered lists
  const filteredUsers = communityUsers.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          u.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          u.genres.some(g => g.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesGenre = genreFilter === 'All' || u.genres.includes(genreFilter);
    return matchesSearch && matchesGenre;
  });

  const filteredBlends = curatedBlends.filter(b => {
    const matchesSearch = b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.userA.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.userB.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesGenre = genreFilter === 'All' || b.tags.includes(genreFilter);
    return matchesSearch && matchesGenre;
  });

  // ==========================================
  // VIEW 1: SINGLE BLEND DETAIL VIEW
  // ==========================================
  if (inviteCode) {
    if (loading) {
      return (
        <div className="flex h-[70vh] items-center justify-center text-textSecondary text-sm font-semibold">
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 border-2 border-brandPrimary border-t-transparent rounded-full animate-spin" />
            Loading taste blend tracks and compatibility matrix...
          </div>
        </div>
      );
    }

    if (!currentBlend) {
      return (
        <div className="bg-darkCard border border-darkBorder rounded-3xl p-12 text-center max-w-xl mx-auto my-12 shadow-2xl">
          <AlertCircle className="text-red-400 mx-auto mb-3" size={44} />
          <h3 className="text-xl font-bold text-textPrimary mb-2">Blend Not Found</h3>
          <p className="text-textSecondary text-sm mb-6">The invite code "{inviteCode}" could not be located. Explore our 24+ curated community blends instead.</p>
          <Link to="/blends" className="bg-brandPrimary text-white font-bold text-sm px-6 py-3 rounded-xl hover:bg-brandPrimary/80 transition inline-block">
            Back to Blends Hub
          </Link>
        </div>
      );
    }

    const blendSongsToDisplay = currentBlend.songs.filter(item => {
      if (blendFilter === 'all') return true;
      return item.source === blendFilter;
    });

    const userASongsCount = currentBlend.songs.filter(s => s.source === 'user_a').length;
    const userBSongsCount = currentBlend.songs.filter(s => s.source === 'user_b').length;
    const bothLikeSongsCount = currentBlend.songs.filter(s => s.source === 'both_like').length;

    const joinLink = `${window.location.origin}/blend/${currentBlend.code}`;
    const whatsappUrl = `https://api.whatsapp.com/send?text=Hey!%20Check%20out%20our%20Music%20Blend%20on%20MelodyBlend%20(${currentBlend.score}%25%20Compatibility%20Score)!%20Listen%20to%20our%20shared%20playlist%20here:%20${encodeURIComponent(joinLink)}`;

    return (
      <div className="py-6 space-y-8 max-w-6xl mx-auto">
        {/* Back Link */}
        <div className="flex items-center justify-between">
          <button 
            onClick={() => navigate('/blends')} 
            className="flex items-center gap-2 text-xs font-bold text-textSecondary hover:text-textPrimary bg-darkCard border border-darkBorder px-3.5 py-2 rounded-xl transition"
          >
            <ArrowLeft size={14} /> Back to All Blends &amp; Friends
          </button>
          <span className="text-xs font-mono text-textSecondary bg-darkBg px-3 py-1 rounded-lg border border-darkBorder">
            Code: <strong className="text-brandPrimary">{currentBlend.code}</strong>
          </span>
        </div>

        {/* Hero Banner with Duo Avatars and Compatibility Score */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950/60 via-purple-950/40 to-darkCard border border-brandPrimary/20 p-8 md:p-12 shadow-2xl">
          <div className="absolute -right-12 -top-12 w-64 h-64 bg-brandPrimary/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -left-12 -bottom-12 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Left: Duo Avatars & Info */}
            <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
              {/* Overlapping Avatars */}
              <div className="flex items-center -space-x-4">
                <img 
                  src={currentBlend.userA.avatar} 
                  alt={currentBlend.userA.name}
                  className="w-20 h-20 rounded-full border-4 border-darkBg object-cover shadow-xl ring-2 ring-brandPrimary"
                />
                <img 
                  src={currentBlend.userB.avatar} 
                  alt={currentBlend.userB.name}
                  className="w-20 h-20 rounded-full border-4 border-darkBg object-cover shadow-xl ring-2 ring-purple-500"
                />
              </div>

              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-brandPrimary bg-brandPrimary/10 border border-brandPrimary/30 px-3 py-1 rounded-full">
                    Music Taste Blend
                  </span>
                  <span className="text-[10px] font-bold text-textSecondary bg-darkBg/60 px-2.5 py-1 rounded-full border border-darkBorder">
                    {currentBlend.songs.length} Playable Tracks
                  </span>
                </div>
                <h1 className="text-2xl md:text-3xl font-black text-textPrimary tracking-tight">
                  {currentBlend.name}
                </h1>
                <p className="text-xs md:text-sm text-textSecondary max-w-xl leading-relaxed">
                  {currentBlend.description}
                </p>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-1">
                  {currentBlend.tags.map(t => (
                    <span key={t} className="text-[11px] font-semibold text-purple-300 bg-purple-950/40 border border-purple-800/40 px-2.5 py-0.5 rounded-md">
                      #{t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Compatibility Score Wheel */}
            <div className="flex flex-col items-center justify-center bg-darkBg/80 backdrop-blur-md border border-brandPrimary/30 p-6 rounded-2xl shadow-xl min-w-[190px]">
              <div className="relative flex items-center justify-center">
                <div className="w-24 h-24 rounded-full border-4 border-darkBorder flex items-center justify-center relative">
                  <div className="absolute inset-0 rounded-full border-4 border-brandPrimary border-t-purple-400 animate-pulse" />
                  <span className="text-3xl font-black text-textPrimary tracking-tight">
                    {currentBlend.score}%
                  </span>
                </div>
              </div>
              <span className="text-[11px] uppercase font-bold text-textSecondary tracking-wider mt-3">
                Taste Harmony Score
              </span>
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="relative z-10 mt-8 pt-6 border-t border-darkBorder/60 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <button 
                onClick={() => handlePlayEntireBlend(currentBlend, false)}
                className="bg-brandPrimary hover:bg-brandPrimary/90 text-white text-xs font-bold px-5 py-3 rounded-xl flex items-center gap-2 shadow-lg shadow-brandPrimary/25 transition transform active:scale-95"
              >
                <Play size={16} fill="white" /> Play Blend
              </button>
              <button 
                onClick={() => handlePlayEntireBlend(currentBlend, true)}
                className="bg-darkBg hover:bg-darkCard border border-darkBorder text-textPrimary text-xs font-bold px-4 py-3 rounded-xl flex items-center gap-2 transition"
              >
                <Shuffle size={15} className="text-brandPrimary" /> Shuffle Mix
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button 
                onClick={() => handleCopyLink(currentBlend.code)}
                className="bg-darkBg hover:bg-darkCard border border-darkBorder text-textSecondary hover:text-textPrimary text-xs font-semibold px-3 py-2.5 rounded-xl flex items-center gap-1.5 transition"
                title="Copy Invite URL"
              >
                <Copy size={14} /> Copy Link
              </button>
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-950/40 hover:bg-emerald-950/70 border border-emerald-800/40 text-emerald-300 text-xs font-semibold px-3 py-2.5 rounded-xl flex items-center gap-1.5 transition"
              >
                <Share2 size={14} /> WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Breakdown Stats Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-darkCard border border-darkBorder rounded-2xl p-4 flex items-center gap-4">
            <div className="p-3 bg-emerald-950/40 border border-emerald-900/50 rounded-xl text-emerald-400">
              <Flame size={20} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-textSecondary uppercase tracking-wider">Shared Favorites</h4>
              <p className="text-lg font-black text-textPrimary">{bothLikeSongsCount} Mutual Tracks</p>
            </div>
          </div>

          <div className="bg-darkCard border border-darkBorder rounded-2xl p-4 flex items-center gap-4">
            <div className="p-3 bg-indigo-950/40 border border-indigo-900/50 rounded-xl text-indigo-400">
              <Headphones size={20} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-textSecondary uppercase tracking-wider">From {currentBlend.userA.name}</h4>
              <p className="text-lg font-black text-textPrimary">{userASongsCount} Tracks Contributed</p>
            </div>
          </div>

          <div className="bg-darkCard border border-darkBorder rounded-2xl p-4 flex items-center gap-4">
            <div className="p-3 bg-purple-950/40 border border-purple-900/50 rounded-xl text-purple-400">
              <Sparkles size={20} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-textSecondary uppercase tracking-wider">From {currentBlend.userB.name}</h4>
              <p className="text-lg font-black text-textPrimary">{userBSongsCount} Tracks Contributed</p>
            </div>
          </div>
        </div>

        {/* Songs List Section */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-darkBorder">
            <h3 className="text-lg font-black text-textPrimary flex items-center gap-2">
              <Music className="text-brandPrimary" size={20} />
              Blended Playlist ({blendSongsToDisplay.length} Songs)
            </h3>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setBlendFilter('all')}
                className={`text-xs font-bold px-3 py-1.5 rounded-lg border transition ${
                  blendFilter === 'all'
                    ? 'bg-brandPrimary text-white border-brandPrimary'
                    : 'bg-darkCard border-darkBorder text-textSecondary hover:text-textPrimary'
                }`}
              >
                All ({currentBlend.songs.length})
              </button>
              <button
                onClick={() => setBlendFilter('both_like')}
                className={`text-xs font-bold px-3 py-1.5 rounded-lg border transition ${
                  blendFilter === 'both_like'
                    ? 'bg-emerald-600 text-white border-emerald-500'
                    : 'bg-darkCard border-darkBorder text-textSecondary hover:text-textPrimary'
                }`}
              >
                Shared Overlap ({bothLikeSongsCount})
              </button>
              <button
                onClick={() => setBlendFilter('user_a')}
                className={`text-xs font-bold px-3 py-1.5 rounded-lg border transition ${
                  blendFilter === 'user_a'
                    ? 'bg-indigo-600 text-white border-indigo-500'
                    : 'bg-darkCard border-darkBorder text-textSecondary hover:text-textPrimary'
                }`}
              >
                From {currentBlend.userA.name.split(' ')[0]} ({userASongsCount})
              </button>
              <button
                onClick={() => setBlendFilter('user_b')}
                className={`text-xs font-bold px-3 py-1.5 rounded-lg border transition ${
                  blendFilter === 'user_b'
                    ? 'bg-purple-600 text-white border-purple-500'
                    : 'bg-darkCard border-darkBorder text-textSecondary hover:text-textPrimary'
                }`}
              >
                From {currentBlend.userB.name.split(' ')[0]} ({userBSongsCount})
              </button>
            </div>
          </div>

          {/* Song Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {blendSongsToDisplay.map((item) => {
              const song = item.song;
              if (!song) return null;

              let badge = 'Both Like';
              if (item.source === 'user_a') badge = `From ${currentBlend.userA.name.split(' ')[0]}`;
              if (item.source === 'user_b') badge = `From ${currentBlend.userB.name.split(' ')[0]}`;

              return (
                <SongCard
                  key={item.id}
                  song={song}
                  isFavourite={favourites.includes(song.id)}
                  onToggleFavourite={handleToggleFavourite}
                  onPlaySong={(s) => handlePlaySong(s, blendSongsToDisplay.map(x => x.song))}
                  onOpenPlaylistModal={(id) => {
                    setSelectedSongId(id);
                    setIsPlaylistModalOpen(true);
                  }}
                  badgeText={badge}
                  recommendationScore={item.score}
                />
              );
            })}
          </div>
        </div>

        {/* Playlist Modal */}
        {selectedSongId && (
          <PlaylistModal
            isOpen={isPlaylistModalOpen}
            songId={selectedSongId}
            userId={userId}
            onClose={() => {
              setIsPlaylistModalOpen(false);
              setSelectedSongId(null);
            }}
            onShowToast={onShowToast}
          />
        )}
      </div>
    );
  }

  // ==========================================
  // VIEW 2: MAIN BLENDS & 50+ USERS HUB
  // ==========================================
  const genresList = ['All', 'Bollywood', 'Punjabi', 'Lo-Fi', 'Indie', 'Acoustic', 'Hip-Hop', 'EDM', 'Rock', 'Pop', 'Sufi'];

  return (
    <div className="py-6 space-y-8 max-w-7xl mx-auto">
      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-950/70 via-purple-950/50 to-darkCard border border-brandPrimary/30 p-8 md:p-10 shadow-2xl">
        <div className="absolute right-0 top-0 w-96 h-96 bg-brandPrimary/15 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-brandPrimary bg-brandPrimary/10 border border-brandPrimary/30 px-3 py-1 rounded-full flex items-center gap-1">
                <Sparkles size={12} /> AI Taste Blending Engine
              </span>
              <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 px-2.5 py-1 rounded-full">
                56+ Indian Listeners Active
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-textPrimary tracking-tight">
              Music Taste Blends &amp; Compatibility
            </h1>
            <p className="text-sm text-textSecondary leading-relaxed">
              Match music tastes with your friends, discover harmonic compatibility scores, and stream mixed playlists curated across favorite genres, tracks, and artists.
            </p>
          </div>

          {/* Quick Stats Banner */}
          <div className="flex items-center gap-3 bg-darkBg/80 backdrop-blur-md border border-darkBorder p-4 rounded-2xl shadow-xl">
            <div className="text-center px-3 border-r border-darkBorder">
              <p className="text-2xl font-black text-brandPrimary">56+</p>
              <p className="text-[10px] font-bold text-textSecondary uppercase">Friends</p>
            </div>
            <div className="text-center px-3 border-r border-darkBorder">
              <p className="text-2xl font-black text-purple-400">24</p>
              <p className="text-[10px] font-bold text-textSecondary uppercase">Duo Mixes</p>
            </div>
            <div className="text-center px-3">
              <p className="text-2xl font-black text-emerald-400">1.6k+</p>
              <p className="text-[10px] font-bold text-textSecondary uppercase">Playable Tracks</p>
            </div>
          </div>
        </div>

        {/* Quick Join / Search Code Bar */}
        <div className="relative z-10 mt-6 pt-6 border-t border-darkBorder/60 flex flex-col sm:flex-row items-center gap-3 max-w-xl">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-textSecondary" size={16} />
            <input
              type="text"
              placeholder="Enter Blend Invite Code (e.g. BLEND-PP98, BLEND-HP95)..."
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && inputCode.trim()) {
                  navigate(`/blend/${inputCode.trim()}`);
                }
              }}
              className="w-full bg-darkBg border border-darkBorder focus:border-brandPrimary pl-10 pr-4 py-2.5 rounded-xl text-xs text-textPrimary placeholder:text-textSecondary/60 focus:outline-none transition"
            />
          </div>
          <button
            onClick={() => {
              if (inputCode.trim()) navigate(`/blend/${inputCode.trim()}`);
              else onShowToast("Please enter an invite code first", "info");
            }}
            className="w-full sm:w-auto bg-brandPrimary hover:bg-brandPrimary/90 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition flex items-center justify-center gap-1.5 shadow-md shadow-brandPrimary/20"
          >
            <Zap size={14} /> Open Blend
          </button>
        </div>
      </div>

      {/* Main Tabs Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-darkBorder pb-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('playlists')}
            className={`flex items-center gap-2 text-xs md:text-sm font-bold px-4 py-2.5 rounded-xl transition ${
              activeTab === 'playlists'
                ? 'bg-brandPrimary text-white shadow-lg shadow-brandPrimary/20'
                : 'bg-darkCard border border-darkBorder text-textSecondary hover:text-textPrimary'
            }`}
          >
            <Music size={16} /> Curated Duo Blends ({curatedBlends.length})
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`flex items-center gap-2 text-xs md:text-sm font-bold px-4 py-2.5 rounded-xl transition ${
              activeTab === 'users'
                ? 'bg-brandPrimary text-white shadow-lg shadow-brandPrimary/20'
                : 'bg-darkCard border border-darkBorder text-textSecondary hover:text-textPrimary'
            }`}
          >
            <Users size={16} /> 56+ Community Friends
          </button>
          <button
            onClick={() => setActiveTab('generator')}
            className={`flex items-center gap-2 text-xs md:text-sm font-bold px-4 py-2.5 rounded-xl transition ${
              activeTab === 'generator'
                ? 'bg-brandPrimary text-white shadow-lg shadow-brandPrimary/20'
                : 'bg-darkCard border border-darkBorder text-textSecondary hover:text-textPrimary'
            }`}
          >
            <Sliders size={16} /> Blend Generator Studio
          </button>
        </div>

        {/* Global Search inside Tab */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-textSecondary" size={14} />
          <input
            type="text"
            placeholder="Search by name, handle, genre..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-darkCard border border-darkBorder focus:border-brandPrimary pl-9 pr-3 py-2 rounded-xl text-xs text-textPrimary placeholder:text-textSecondary/60 focus:outline-none transition"
          />
        </div>
      </div>

      {/* Genre Filter Badges */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {genresList.map(g => (
          <button
            key={g}
            onClick={() => setGenreFilter(g)}
            className={`text-[11px] font-bold px-3 py-1.5 rounded-full border whitespace-nowrap transition ${
              genreFilter === g
                ? 'bg-purple-600 text-white border-purple-500 shadow-md shadow-purple-600/20'
                : 'bg-darkCard border-darkBorder text-textSecondary hover:text-textPrimary'
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      {/* ==================================================== */}
      {/* TAB 1: 24+ CURATED DUO BLENDED PLAYLISTS             */}
      {/* ==================================================== */}
      {activeTab === 'playlists' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-textPrimary flex items-center gap-2">
              <Sparkles className="text-brandPrimary" size={20} />
              Featured Blended Playlists ({filteredBlends.length} Mixes)
            </h2>
            <span className="text-xs text-textSecondary font-semibold">
              All mixes 100% playable with audio streaming
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBlends.map((b) => (
              <div
                key={b.id}
                className="group bg-darkCard border border-darkBorder hover:border-brandPrimary/40 rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-brandPrimary/10 flex flex-col justify-between"
              >
                {/* Top Image Banner & Overlapping Duo Avatars */}
                <div className="relative h-44 overflow-hidden bg-darkBg">
                  <img
                    src={b.cover}
                    alt={b.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-70"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-darkCard via-darkCard/50 to-transparent" />

                  {/* Compatibility Badge Top Right */}
                  <div className="absolute top-4 right-4 bg-darkBg/90 backdrop-blur-md border border-brandPrimary/40 px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
                    <Flame size={14} className="text-brandPrimary fill-brandPrimary" />
                    <span className="text-xs font-black text-textPrimary">{b.score}% Match</span>
                  </div>

                  {/* Duo Avatars Bottom Left */}
                  <div className="absolute bottom-4 left-4 flex items-center -space-x-3">
                    <img
                      src={b.userA.avatar}
                      alt={b.userA.name}
                      title={b.userA.name}
                      className="w-12 h-12 rounded-full border-2 border-darkCard object-cover shadow-md"
                    />
                    <img
                      src={b.userB.avatar}
                      alt={b.userB.name}
                      title={b.userB.name}
                      className="w-12 h-12 rounded-full border-2 border-darkCard object-cover shadow-md"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1 text-[11px] font-bold text-brandPrimary">
                      <span>{b.userA.name}</span>
                      <span className="text-textSecondary">&amp;</span>
                      <span>{b.userB.name}</span>
                    </div>
                    <h3 className="font-black text-sm text-textPrimary line-clamp-1 group-hover:text-brandPrimary transition">
                      {b.name}
                    </h3>
                    <p className="text-xs text-textSecondary line-clamp-2 leading-relaxed">
                      {b.description}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {b.tags.map(t => (
                      <span key={t} className="text-[10px] font-semibold text-textSecondary bg-darkBg px-2 py-0.5 rounded-md border border-darkBorder">
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-4 border-t border-darkBorder/60 flex items-center gap-2">
                    <button
                      onClick={() => handlePlayEntireBlend(b, false)}
                      className="flex-1 bg-brandPrimary hover:bg-brandPrimary/90 text-white font-bold text-xs py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 shadow-md shadow-brandPrimary/20 transition transform active:scale-95"
                    >
                      <Play size={14} fill="white" /> Play Blend
                    </button>
                    <Link
                      to={`/blend/${b.code}`}
                      className="bg-darkBg hover:bg-darkBorder/60 border border-darkBorder text-textSecondary hover:text-textPrimary font-bold text-xs py-2.5 px-3.5 rounded-xl transition"
                    >
                      View Mix
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* TAB 2: 56+ COMMUNITY USERS & COMPATIBILITY SCORES    */}
      {/* ==================================================== */}
      {activeTab === 'users' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-black text-textPrimary flex items-center gap-2">
                <Users className="text-brandPrimary" size={20} />
                56+ Friends &amp; Taste Compatibility Matrix
              </h2>
              <p className="text-xs text-textSecondary mt-0.5">
                Calculated dynamically from Bollywood, Punjabi, Lo-Fi, EDM, Pop &amp; Indie listening history.
              </p>
            </div>
            <span className="text-xs font-bold text-brandPrimary bg-brandPrimary/10 px-3 py-1 rounded-full border border-brandPrimary/20">
              {filteredUsers.length} Users Listed
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredUsers.map((u) => {
              const scoreGradient = u.score >= 95 
                ? 'from-rose-500 to-amber-500' 
                : u.score >= 90 
                ? 'from-purple-500 to-indigo-500' 
                : 'from-blue-500 to-cyan-500';

              return (
                <div
                  key={u.id}
                  className="bg-darkCard border border-darkBorder hover:border-brandPrimary/30 rounded-2xl p-5 shadow-lg space-y-4 flex flex-col justify-between transition-all duration-200"
                >
                  <div className="space-y-3">
                    {/* User Header */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <img
                            src={u.avatar}
                            alt={u.name}
                            className="w-12 h-12 rounded-full border-2 border-darkBorder object-cover shadow"
                          />
                          <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-darkCard rounded-full" />
                        </div>
                        <div>
                          <h3 className="font-bold text-sm text-textPrimary leading-tight">{u.name}</h3>
                          <p className="text-[11px] text-textSecondary font-mono">@{u.username}</p>
                        </div>
                      </div>

                      {/* Compatibility Pill */}
                      <div className={`px-2.5 py-1 rounded-full bg-gradient-to-r ${scoreGradient} text-white font-black text-xs shadow`}>
                        {u.score}%
                      </div>
                    </div>

                    {/* Bio & Current Status */}
                    <p className="text-xs text-textSecondary leading-relaxed line-clamp-2">
                      {u.bio}
                    </p>

                    {/* Active Status */}
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-brandPrimary bg-brandPrimary/10 px-2.5 py-1 rounded-lg border border-brandPrimary/20">
                      <Radio size={12} className="animate-pulse" />
                      <span className="truncate">{u.status}</span>
                    </div>

                    {/* Progress Bar for Compatibility */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] font-bold text-textSecondary uppercase">
                        <span>Taste Compatibility</span>
                        <span className="text-textPrimary">{u.score}% Match</span>
                      </div>
                      <div className="w-full h-1.5 bg-darkBg rounded-full overflow-hidden border border-darkBorder">
                        <div
                          className={`h-full bg-gradient-to-r ${scoreGradient} rounded-full transition-all duration-500`}
                          style={{ width: `${u.score}%` }}
                        />
                      </div>
                    </div>

                    {/* Top Genres */}
                    <div className="flex flex-wrap gap-1">
                      {u.genres.map(g => (
                        <span key={g} className="text-[10px] font-semibold text-textSecondary bg-darkBg px-2 py-0.5 rounded-md border border-darkBorder">
                          {g}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-3 border-t border-darkBorder flex items-center gap-2">
                    <button
                      onClick={() => handleStartBlendWithUser(u)}
                      className="flex-1 bg-brandPrimary hover:bg-brandPrimary/90 text-white font-bold text-xs py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 transition"
                    >
                      <Sparkles size={13} /> Blend Taste
                    </button>
                    <button
                      onClick={() => {
                        // Quick dynamic mix play
                        const dyn = generateDynamicBlend(
                          { id: 'user-prashant', name: profile?.display_name || 'Prashant Narayan (P³H)', username: 'prashant_k', avatar: profile?.avatar_url || 'https://api.dicebear.com/7.x/adventurer/svg?seed=Prashant', bio: '', genres: ['Bollywood'], score: 98, status: '' },
                          u
                        );
                        handlePlayEntireBlend(dyn, false);
                      }}
                      className="bg-darkBg hover:bg-darkCard border border-darkBorder text-textSecondary hover:text-textPrimary text-xs font-semibold py-2 px-3 rounded-xl transition"
                      title="Quick Stream Shared Mix"
                    >
                      <Play size={13} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* TAB 3: DYNAMIC BLEND GENERATOR STUDIO               */}
      {/* ==================================================== */}
      {activeTab === 'generator' && (
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="bg-darkCard border border-darkBorder rounded-3xl p-8 shadow-2xl space-y-6">
            <div className="text-center space-y-2 max-w-lg mx-auto">
              <div className="p-3 bg-brandPrimary/10 border border-brandPrimary/30 rounded-2xl w-fit mx-auto text-brandPrimary">
                <Sliders size={28} />
              </div>
              <h2 className="text-2xl font-black text-textPrimary">Custom Taste Blend Generator</h2>
              <p className="text-xs text-textSecondary leading-relaxed">
                Select any two community friends (or yourself) and our algorithmic blender will analyze acoustic overlap, mood harmony, and generate a customized 30-track mixed playlist!
              </p>
            </div>

            {/* Select Duo */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              {/* User A Selection */}
              <div className="bg-darkBg border border-darkBorder p-5 rounded-2xl space-y-3">
                <label className="text-xs font-bold text-textSecondary uppercase tracking-wider block">
                  Friend #1 (User A)
                </label>
                <select
                  value={selectedUserA}
                  onChange={(e) => setSelectedUserA(e.target.value)}
                  className="w-full bg-darkCard border border-darkBorder rounded-xl p-3 text-xs text-textPrimary font-semibold focus:outline-none focus:border-brandPrimary"
                >
                  {communityUsers.map(u => (
                    <option key={u.id} value={u.id}>
                      {u.name} (@{u.username}) — {u.genres.slice(0, 2).join(', ')}
                    </option>
                  ))}
                </select>
                {/* User A Mini Preview */}
                {(() => {
                  const ua = communityUsers.find(u => u.id === selectedUserA);
                  if (!ua) return null;
                  return (
                    <div className="flex items-center gap-3 pt-2">
                      <img src={ua.avatar} alt={ua.name} className="w-10 h-10 rounded-full border border-darkBorder" />
                      <div>
                        <p className="text-xs font-bold text-textPrimary">{ua.name}</p>
                        <p className="text-[10px] text-textSecondary">{ua.bio}</p>
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* User B Selection */}
              <div className="bg-darkBg border border-darkBorder p-5 rounded-2xl space-y-3">
                <label className="text-xs font-bold text-textSecondary uppercase tracking-wider block">
                  Friend #2 (User B)
                </label>
                <select
                  value={selectedUserB}
                  onChange={(e) => setSelectedUserB(e.target.value)}
                  className="w-full bg-darkCard border border-darkBorder rounded-xl p-3 text-xs text-textPrimary font-semibold focus:outline-none focus:border-purple-500"
                >
                  {communityUsers.map(u => (
                    <option key={u.id} value={u.id}>
                      {u.name} (@{u.username}) — {u.genres.slice(0, 2).join(', ')}
                    </option>
                  ))}
                </select>
                {/* User B Mini Preview */}
                {(() => {
                  const ub = communityUsers.find(u => u.id === selectedUserB);
                  if (!ub) return null;
                  return (
                    <div className="flex items-center gap-3 pt-2">
                      <img src={ub.avatar} alt={ub.name} className="w-10 h-10 rounded-full border border-darkBorder" />
                      <div>
                        <p className="text-xs font-bold text-textPrimary">{ub.name}</p>
                        <p className="text-[10px] text-textSecondary">{ub.bio}</p>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>

            {/* Generate Button */}
            <div className="text-center pt-2">
              <button
                onClick={handleGenerateCustomBlend}
                className="bg-gradient-to-r from-brandPrimary via-purple-600 to-indigo-600 hover:opacity-90 text-white font-bold text-sm px-8 py-3.5 rounded-xl shadow-xl shadow-brandPrimary/25 transition transform active:scale-95 inline-flex items-center gap-2"
              >
                <Sparkles size={18} /> Generate 30-Song Blended Playlist
              </button>
            </div>
          </div>

          {/* Generated Result Preview */}
          {generatorResult && (
            <div className="bg-darkCard border border-brandPrimary/40 rounded-3xl p-8 shadow-2xl space-y-6 animate-fade-in">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-darkBorder">
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-3">
                    <img src={generatorResult.userA.avatar} alt={generatorResult.userA.name} className="w-14 h-14 rounded-full border-2 border-darkBg" />
                    <img src={generatorResult.userB.avatar} alt={generatorResult.userB.name} className="w-14 h-14 rounded-full border-2 border-darkBg" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase text-emerald-400 bg-emerald-950/40 px-2.5 py-0.5 rounded-full border border-emerald-800/40">
                      Generated Blend • {generatorResult.score}% Compatibility
                    </span>
                    <h3 className="text-xl font-black text-textPrimary mt-1">{generatorResult.name}</h3>
                    <p className="text-xs text-textSecondary">{generatorResult.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handlePlayEntireBlend(generatorResult, false)}
                    className="bg-brandPrimary hover:bg-brandPrimary/90 text-white font-bold text-xs px-5 py-3 rounded-xl flex items-center gap-2 shadow-lg shadow-brandPrimary/25 transition"
                  >
                    <Play size={15} fill="white" /> Play All 30 Tracks
                  </button>
                  <button
                    onClick={() => navigate(`/blend/${generatorResult.code}`)}
                    className="bg-darkBg border border-darkBorder hover:text-textPrimary text-textSecondary font-bold text-xs px-4 py-3 rounded-xl transition"
                  >
                    Open Blend View
                  </button>
                </div>
              </div>

              {/* Tracks List */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-textPrimary flex items-center gap-2">
                  <Music size={16} className="text-brandPrimary" /> Generated Tracklist (First 6 Songs Preview)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {generatorResult.songs.slice(0, 6).map((item) => (
                    <SongCard
                      key={item.id}
                      song={item.song}
                      isFavourite={favourites.includes(item.song.id)}
                      onToggleFavourite={handleToggleFavourite}
                      onPlaySong={(s) => handlePlaySong(s, generatorResult.songs.map(x => x.song))}
                      onOpenPlaylistModal={(id) => {
                        setSelectedSongId(id);
                        setIsPlaylistModalOpen(true);
                      }}
                      badgeText={item.source === 'both_like' ? 'Both Like' : item.source === 'user_a' ? `From ${generatorResult.userA.name.split(' ')[0]}` : `From ${generatorResult.userB.name.split(' ')[0]}`}
                      recommendationScore={item.score}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Playlist Modal */}
      {selectedSongId && (
        <PlaylistModal
          isOpen={isPlaylistModalOpen}
          songId={selectedSongId}
          userId={userId}
          onClose={() => {
            setIsPlaylistModalOpen(false);
            setSelectedSongId(null);
          }}
          onShowToast={onShowToast}
        />
      )}
    </div>
  );
};

export default Blend;
