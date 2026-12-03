import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import { mockStore } from '../lib/mockStore';
import { Profile, ListeningStreak, Song, Artist, Playlist, Blend, ListeningHistory } from '../types';
import { getRecommendations } from '../utils/recommender';
import { calculateStreakUpdate, isStreakBroken, getLocalTodayDateString } from '../utils/streaks';
import { syncItunesSongToDatabase } from '../utils/itunesSync';
import { SongCard } from '../components/SongCard';
import { PlaylistModal } from '../components/PlaylistModal';
import { Flame, Compass, Plus, Users, Music, Award, ArrowRight } from 'lucide-react';

interface DashboardProps {
  session: any;
  profile: Profile | null;
  onShowToast: (msg: string, type: 'success' | 'error' | 'info') => void;
  onPlaySong: (song: Song, queue?: Song[]) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ session, profile, onShowToast, onPlaySong }) => {
  const navigate = useNavigate();
  const userId = session.user.id;

  const [loading, setLoading] = useState(true);
  const [streak, setStreak] = useState<ListeningStreak | null>(null);
  const [history, setHistory] = useState<ListeningHistory[]>([]);
  const [favourites, setFavourites] = useState<string[]>([]); // Song IDs
  const [favArtists, setFavArtists] = useState<Artist[]>([]);
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [blends, setBlends] = useState<Blend[]>([]);
  const [recommendations, setRecommendations] = useState<{ song: Song; score: number; explanation: string }[]>([]);

  // Playlist adder state
  const [selectedSongId, setSelectedSongId] = useState<string | null>(null);
  const [isPlaylistModalOpen, setIsPlaylistModalOpen] = useState(false);

  useEffect(() => {
    loadDashboardData();
  }, [userId]);

  const loadDashboardData = async () => {
    try {
      setLoading(true);

      // 1. Fetch/Initialize Listening Streak
      const { data: streakData, error: streakErr } = await supabase
        .from('listening_streaks')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle();

      if (streakErr) throw streakErr;

      let activeStreak = streakData;
      const today = getLocalTodayDateString();

      if (!streakData) {
        // First time initialization
        const { data: newStreak, error: initErr } = await supabase
          .from('listening_streaks')
          .insert({
            user_id: userId,
            current_streak: 0,
            longest_streak: 0,
            last_listened_date: null,
          })
          .select()
          .single();

        if (initErr) throw initErr;
        activeStreak = newStreak;
      } else {
        // Check if streak was broken (missed yesterday and today)
        if (isStreakBroken(streakData.last_listened_date, today)) {
          const { data: resetStreak } = await supabase
            .from('listening_streaks')
            .update({ current_streak: 0, updated_at: new Date().toISOString() })
            .eq('user_id', userId)
            .select()
            .single();
          if (resetStreak) activeStreak = resetStreak;
        }
      }
      setStreak(activeStreak);

      // 2. Fetch Recent Listening History logs (limit 5)
      const { data: histData, error: histErr } = await supabase
        .from('listening_history')
        .select('*, songs(*, artists(*))')
        .eq('user_id', userId)
        .order('listened_at', { ascending: false })
        .limit(5);

      if (histErr) throw histErr;
      setHistory(histData || []);

      // 3. Fetch Favorite Song IDs
      const { data: favSongs, error: favErr } = await supabase
        .from('user_favourite_songs')
        .select('song_id')
        .eq('user_id', userId);

      if (favErr) throw favErr;
      setFavourites(favSongs?.map((f: any) => f.song_id) || []);

      // 4. Fetch Favorite Artists
      const { data: favArts, error: artsErr } = await supabase
        .from('user_favourite_artists')
        .select('*, artists(*)')
        .eq('user_id', userId);

      if (artsErr) throw artsErr;
      setFavArtists(favArts?.map((f: any) => f.artists as unknown as Artist).filter(Boolean) || []);

      // 5. Fetch User Playlists
      const { data: plData, error: plErr } = await supabase
        .from('playlists')
        .select('*')
        .eq('user_id', userId)
        .order('updated_at', { ascending: false });

      if (plErr) throw plErr;
      setPlaylists(plData || []);

      // 6. Fetch Joined Blends
      const { data: bData, error: bErr } = await supabase
        .from('blend_members')
        .select('*, blends(*)')
        .eq('user_id', userId);

      if (bErr) throw bErr;
      setBlends(bData?.map((b: any) => b.blends as unknown as Blend).filter(Boolean) || []);

      // 7. Fetch all songs for fallback recommendations
      const { data: allSongs } = await supabase
        .from('songs')
        .select('*, artists(*)');
      
      // Fetch user preferences
      const { data: prefs } = await supabase
        .from('user_preferences')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle();

      const preferredGenres = prefs?.preferred_genres || ['Bollywood', 'Punjabi', 'Pop'];
      const favArtistNames = favArts?.map((f: any) => f.artists?.name).filter(Boolean) as string[] || [];

      // Query iTunes for real, unlimited songs matching preferences!
      let globalTracks: Song[] = [];
      try {
        const queryTerms = [...preferredGenres.slice(0, 2), ...favArtistNames.slice(0, 2)];
        if (queryTerms.length === 0) queryTerms.push('Bollywood');

        const fetchPromises = queryTerms.map(async (term) => {
          try {
            const res = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(term)}&media=music&limit=15`);
            const data = await res.json();
            return (data.results || []).map((item: any) => ({
              id: `itunes-${item.trackId}`,
              title: item.trackName,
              artist_id: item.artistName,
              album_name: item.collectionName || 'Single',
              album_image_url: item.artworkUrl100 ? item.artworkUrl100.replace('100x100bb', '400x400bb') : null,
              release_year: item.releaseDate ? new Date(item.releaseDate).getFullYear() : new Date().getFullYear(),
              genre: item.primaryGenreName || 'Pop',
              mood: 'Chill',
              external_url: item.previewUrl,
              artists: { id: item.artistName, name: item.artistName, image_url: null, bio: null, created_at: '' }
            }));
          } catch (e) {
            return [];
          }
        });

        const results = await Promise.all(fetchPromises);
        globalTracks = results.flat();
      } catch (err) {
        console.error("Failed to fetch global tracks for recommendations:", err);
      }

      // If global fetching returns empty, fall back to our local catalog
      if (globalTracks.length === 0) {
        globalTracks = (allSongs && allSongs.length > 0) ? (allSongs as Song[]) : mockStore.songs;
      }

      if (globalTracks.length > 0) {
        const recList = getRecommendations(
          globalTracks,
          prefs,
          favArts?.map((f: any) => f.artist_id) || [],
          histData || [],
          4 // Limit to 4 cards
        );
        setRecommendations(recList);
      }

    } catch (err: any) {
      console.error("Error loading dashboard:", err.message);
      onShowToast("Failed to load dashboard data.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handlePlaySong = async (song: Song, songQueue?: Song[]) => {
    try {
      // Sync iTunes song to database first
      const syncedSong = await syncItunesSongToDatabase(song);

      // 1. Record listen in listening history
      await supabase
        .from('listening_history')
        .insert({ user_id: userId, song_id: syncedSong.id });

      // 2. Update Streak
      const today = getLocalTodayDateString();
      const nextStreakState = calculateStreakUpdate(
        streak?.current_streak || 0,
        streak?.longest_streak || 0,
        streak?.last_listened_date || null,
        today
      );

      const { data: updatedStreak } = await supabase
        .from('listening_streaks')
        .update({
          current_streak: nextStreakState.current_streak,
          longest_streak: nextStreakState.longest_streak,
          last_listened_date: nextStreakState.last_listened_date,
          updated_at: new Date().toISOString(),
        })
        .eq('user_id', userId)
        .select()
        .single();

      if (updatedStreak) setStreak(updatedStreak);

      // Reload history
      const { data: freshHist } = await supabase
        .from('listening_history')
        .select('*, songs(*, artists(*))')
        .eq('user_id', userId)
        .order('listened_at', { ascending: false })
        .limit(5);
      setHistory(freshHist || []);

      onShowToast(`Now playing: ${syncedSong.title} 🎵`, 'success');
      
      // Build queue from recommendations if available
      const queue = songQueue || recommendations.map(r => r.song);
      onPlaySong(syncedSong, queue.length > 0 ? queue : undefined);

    } catch (err: any) {
      console.error("Playback error:", err.message);
      onShowToast("Failed to play song.", "error");
    }
  };

  const handleToggleFavourite = async (songId: string) => {
    // Find song details from active lists
    let targetSong = recommendations.find(r => r.song.id === songId)?.song || 
                     history.find(h => h.songs?.id === songId)?.songs;
    if (!targetSong) return;

    try {
      // Sync iTunes song to database first
      const syncedSong = await syncItunesSongToDatabase(targetSong);
      const isFav = favourites.includes(syncedSong.id);

      if (isFav) {
        // Remove from Favorites
        const { error } = await supabase
          .from('user_favourite_songs')
          .delete()
          .eq('user_id', userId)
          .eq('song_id', syncedSong.id);

        if (error) throw error;
        setFavourites(prev => prev.filter(id => id !== syncedSong.id));
        onShowToast("Removed from favorites", "info");
      } else {
        // Add to Favorites
        const { error } = await supabase
          .from('user_favourite_songs')
          .insert({
            user_id: userId,
            song_id: syncedSong.id,
          });

        if (error) throw error;
        setFavourites(prev => [...prev, syncedSong.id]);
        onShowToast("Added to favorites!", "success");
      }
    } catch (err: any) {
      onShowToast(err.message || "Failed to update favorites", "error");
    }
  };

  const handleOpenPlaylistModalClick = async (songId: string) => {
    let targetSong = recommendations.find(r => r.song.id === songId)?.song || 
                     history.find(h => h.songs?.id === songId)?.songs;
    if (!targetSong) return;

    try {
      const syncedSong = await syncItunesSongToDatabase(targetSong);
      setSelectedSongId(syncedSong.id);
      setIsPlaylistModalOpen(true);
    } catch (err: any) {
      onShowToast("Failed to sync song to database.", "error");
    }
  };

  if (loading) {
    return (
      <div className="flex h-[75vh] items-center justify-center flex-col gap-4">
        <div className="spinner" />
        <p className="text-textSecondary text-sm font-semibold animate-pulse">Syncing your musical universe... 🎵</p>
      </div>
    );
  }

  return (
    <div className="py-4 space-y-8">
      
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-gradient-to-r from-brandPrimary/10 to-brandSecondary/10 border border-darkBorder p-6 md:p-8 rounded-3xl relative overflow-hidden">
        <div className="relative z-10 space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-brandPrimary bg-brandPrimary/10 border border-brandPrimary/30 px-2.5 py-0.5 rounded-full">
              👥 Group Project
            </span>
          </div>
          <h2 className="text-xl md:text-2xl font-black text-textPrimary">
            Hey MelodyBlend Team (P<sup>3</sup>H)! 🎧
          </h2>
          <p className="text-xs text-textSecondary">
            Welcome to MelodyBlend. Tap into recommendations or blend tastes with your crew.
          </p>
        </div>
        
        {/* Flame Streak Display */}
        <div className="flex items-center gap-4 bg-darkCard/60 border border-darkBorder px-5 py-3 rounded-2xl relative z-10 w-fit">
          <div className="p-2 rounded-xl bg-orange-500/10 text-orange-500">
            <Flame size={24} className="fill-orange-500" />
          </div>
          <div>
            <div className="text-lg font-black text-textPrimary leading-none">
              {streak?.current_streak || 0} Days
            </div>
            <div className="text-[10px] text-textSecondary font-semibold mt-1">
              Streak (Longest: {streak?.longest_streak || 0}d)
            </div>
          </div>
        </div>

        <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-radial from-brandSecondary/5 to-transparent pointer-events-none" />
      </div>

      {/* Grid columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Columns (Playlists, Artists, Blends) */}
        <div className="lg:col-span-1 space-y-8">
          
          {/* Quick Blends */}
          <div className="bg-darkCard border border-darkBorder p-6 rounded-2xl shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-bold text-textSecondary uppercase tracking-wider flex items-center gap-1.5">
                <Users size={16} /> Shared Blends
              </h3>
              <button 
                onClick={() => navigate('/blends')}
                className="text-[10px] font-bold text-brandPrimary hover:underline flex items-center gap-0.5"
              >
                Create <Plus size={10} />
              </button>
            </div>

            {blends.length === 0 ? (
              <div className="text-center py-6 border border-dashed border-darkBorder rounded-xl bg-darkBg/30">
                <p className="text-[11px] text-textSecondary leading-relaxed">No shared blends yet.</p>
                <button 
                  onClick={() => navigate('/blends')}
                  className="mt-3 text-[10px] font-bold bg-brandPrimary/10 border border-brandPrimary/20 text-brandPrimary px-3 py-1.5 rounded-lg hover:bg-brandPrimary/20 transition"
                >
                  Create Blend
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {blends.map(bl => (
                  <Link
                    key={bl.id}
                    to={`/blend/${bl.invite_code}`}
                    className="flex items-center justify-between p-3 rounded-xl bg-darkBg border border-darkBorder hover:border-textSecondary transition duration-200"
                  >
                    <div>
                      <h4 className="font-bold text-xs text-textPrimary">{bl.name}</h4>
                      <p className="text-[10px] text-textSecondary mt-0.5">Code: {bl.invite_code}</p>
                    </div>
                    <span className="text-xs font-bold text-brandPrimary bg-indigo-950/40 border border-indigo-900/50 px-2 py-0.5 rounded-full">
                      {bl.compatibility_score}%
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Quick Playlists */}
          <div className="bg-darkCard border border-darkBorder p-6 rounded-2xl shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-bold text-textSecondary uppercase tracking-wider flex items-center gap-1.5">
                <Music size={16} /> Your Library
              </h3>
              <button 
                onClick={() => navigate('/playlists')}
                className="text-[10px] font-bold text-brandPrimary hover:underline"
              >
                View All
              </button>
            </div>

            {playlists.length === 0 ? (
              <div className="text-center py-6 border border-dashed border-darkBorder rounded-xl bg-darkBg/30">
                <p className="text-[11px] text-textSecondary leading-relaxed">Your library is empty.</p>
                <button 
                  onClick={() => navigate('/playlists')}
                  className="mt-3 text-[10px] font-bold bg-brandPrimary/10 border border-brandPrimary/20 text-brandPrimary px-3 py-1.5 rounded-lg hover:bg-brandPrimary/20 transition"
                >
                  Create Playlist
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {playlists.slice(0, 3).map(pl => (
                  <Link
                    key={pl.id}
                    to="/playlists"
                    className="flex items-center gap-3 p-2 rounded-xl bg-darkBg border border-darkBorder hover:border-textSecondary transition"
                  >
                    <img 
                      src={pl.cover_image_url || 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=100'} 
                      alt={pl.name}
                      className="w-10 h-10 object-cover rounded-lg border border-darkBorder"
                    />
                    <div className="truncate">
                      <h4 className="font-bold text-xs text-textPrimary truncate">{pl.name}</h4>
                      <p className="text-[10px] text-textSecondary truncate mt-0.5">{pl.is_public ? 'Public' : 'Private'}</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Favorite Artists */}
          <div className="bg-darkCard border border-darkBorder p-6 rounded-2xl shadow-lg">
            <h3 className="text-sm font-bold text-textSecondary uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <Award size={16} /> Favorite Artists
            </h3>
            {favArtists.length === 0 ? (
              <div className="text-center py-4 text-xs text-textSecondary italic">
                No artists favorited yet.
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {favArtists.map(art => (
                  <Link
                    key={art.id}
                    to={`/artist/${art.id}`}
                    className="flex items-center gap-2 bg-darkBg border border-darkBorder px-3 py-1.5 rounded-xl hover:border-textSecondary transition"
                  >
                    <img 
                      src={art.image_url || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=100'} 
                      alt={art.name}
                      className="w-5 h-5 rounded-full object-cover border border-darkBorder"
                    />
                    <span className="text-[11px] font-bold text-textPrimary">{art.name}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Right Column: Listening History & Recommendations */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Recommendations Cards */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">Recommended For You</h3>
              <Link to="/discover" className="text-xs text-brandPrimary font-semibold hover:underline">Refine Prefs</Link>
            </div>

            {recommendations.length === 0 ? (
              <div className="bg-darkCard border border-darkBorder p-6 rounded-2xl text-center">
                <Compass className="text-textSecondary opacity-30 mx-auto mb-2" size={36} />
                <p className="text-sm text-textSecondary">Add favorite artists to improve recommendations.</p>
                <Link to="/discover" className="mt-4 inline-block bg-brandPrimary text-white font-bold text-xs px-4 py-2 rounded-xl">
                  Go to Discovery
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {recommendations.map(rec => (
                  <SongCard
                    key={rec.song.id}
                    song={rec.song}
                    isFavourite={favourites.includes(rec.song.id)}
                    onToggleFavourite={handleToggleFavourite}
                    onPlaySong={handlePlaySong}
                    onOpenPlaylistModal={handleOpenPlaylistModalClick}
                    recommendationScore={rec.score}
                    recommendationReason={rec.explanation}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Recent History logs */}
          <div className="bg-darkCard border border-darkBorder p-6 rounded-2xl shadow-lg">
            <h3 className="text-lg font-bold mb-4">Recently Listened</h3>

            {history.length === 0 ? (
              <p className="text-xs text-textSecondary italic py-4">No listening history yet. Play some tracks!</p>
            ) : (
              <div className="divide-y divide-darkBorder">
                {history.map(item => {
                  const song = item.songs;
                  if (!song) return null;
                  const cover = song.album_image_url || 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=100';
                  return (
                    <div key={item.id} className="flex items-center justify-between py-3 first:pt-0 last:pb-0 group">
                      <div className="flex items-center gap-3 truncate">
                        <img src={cover} alt={song.title} className="w-10 h-10 object-cover rounded-lg border border-darkBorder" />
                        <div className="truncate">
                          <h4 className="font-bold text-xs text-textPrimary truncate">{song.title}</h4>
                          <p className="text-[10px] text-textSecondary truncate">{song.artists?.name}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handlePlaySong(song)}
                        className="text-xs font-bold text-brandPrimary hover:text-indigo-400 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition duration-200"
                      >
                        Play <PlayIcon size={12} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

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
};

// Internal mini icons to avoid importing duplicate play symbols
const PlayIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className="inline">
    <path d="M8 5v14l11-7z" />
  </svg>
);
export default Dashboard;
