import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { mockStore } from '../lib/mockStore';
import { Song, UserPreferences, ListeningHistory } from '../types';
import { calculateRecommendationScore } from '../utils/recommender';
import { calculateStreakUpdate, getLocalTodayDateString } from '../utils/streaks';
import { syncItunesSongToDatabase } from '../utils/itunesSync';
import { SongCard } from '../components/SongCard';
import { PlaylistModal } from '../components/PlaylistModal';
import { Search, Filter, Sparkles, PlusCircle, Globe, Database, Loader2 } from 'lucide-react';

interface DiscoverProps {
  session: any;
  onShowToast: (msg: string, type: 'success' | 'error' | 'info') => void;
  onPlaySong: (song: Song, queue?: Song[]) => void;
}

const AVAILABLE_GENRES = ['Bollywood', 'Punjabi', 'Pop', 'Hip-Hop', 'Rock', 'Indie', 'R&B', 'Classical', 'Electronic', 'Lo-fi'];
const AVAILABLE_MOODS = ['Happy', 'Chill', 'Romantic', 'Energetic', 'Sad', 'Focus', 'Party', 'Relaxed'];
const AVAILABLE_ERAS = ['1960s', '1970s', '1980s', '1990s', '2000s', '2010s', '2020s'];

export const Discover: React.FC<DiscoverProps> = ({ session, onShowToast, onPlaySong }) => {
  const userId = session.user.id;

  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Search and filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [searchSource, setSearchSource] = useState<'catalog' | 'global'>('global'); // Default to global search for versatility!
  const [globalSongs, setGlobalSongs] = useState<Song[]>([]);
  const [searchingGlobal, setSearchingGlobal] = useState(false);

  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedMoods, setSelectedMoods] = useState<string[]>([]);
  const [selectedEras, setSelectedEras] = useState<string[]>([]);

  // User details for recommendation computations
  const [favourites, setFavourites] = useState<string[]>([]);
  const [favArtistIds, setFavArtistIds] = useState<string[]>([]);
  const [history, setHistory] = useState<ListeningHistory[]>([]);

  // Playlists and Modal Add state
  const [selectedSongId, setSelectedSongId] = useState<string | null>(null);
  const [isPlaylistModalOpen, setIsPlaylistModalOpen] = useState(false);
  const [creatingPlaylist, setCreatingPlaylist] = useState(false);

  // Debouncing effect
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 300);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  // Global library iTunes Search query effect
  useEffect(() => {
    if (searchSource === 'global') {
      const query = debouncedSearch.trim() !== '' ? debouncedSearch : 'Arijit Singh';
      searchGlobalLibrary(query);
    }
  }, [debouncedSearch, searchSource]);

  useEffect(() => {
    loadUserMetadata();
    loadCatalogSongs();
  }, [userId]);

  const loadUserMetadata = async () => {
    try {
      // 1. Fetch preferences
      const { data: prefs } = await supabase
        .from('user_preferences')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle();
      
      if (prefs) {
        setSelectedGenres(prefs.preferred_genres || []);
        setSelectedMoods(prefs.preferred_moods || []);
        setSelectedEras(prefs.preferred_eras || []);
      }

      // 2. Fetch Favorite Songs
      const { data: favSongs } = await supabase
        .from('user_favourite_songs')
        .select('song_id')
        .eq('user_id', userId);
      setFavourites(favSongs?.map((f: any) => f.song_id) || []);

      // 3. Fetch Favorite Artist IDs
      const { data: favArtists } = await supabase
        .from('user_favourite_artists')
        .select('artist_id')
        .eq('user_id', userId);
      setFavArtistIds(favArtists?.map((f: any) => f.artist_id) || []);

      // 4. Fetch History logs
      const { data: histData } = await supabase
        .from('listening_history')
        .select('*, songs(*)')
        .eq('user_id', userId)
        .order('listened_at', { ascending: false });
      setHistory(histData || []);

    } catch (err: any) {
      console.error("Error loading discover metadata:", err.message);
    }
  };

  const loadCatalogSongs = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('songs')
        .select('*, artists(*)');

      if (error) throw error;
      if (data && data.length > 0) {
        setSongs(data);
      } else {
        setSongs(mockStore.songs);
      }
    } catch (err: any) {
      setSongs(mockStore.songs);
    } finally {
      setLoading(false);
    }
  };

  const searchGlobalLibrary = async (query: string) => {
    try {
      setSearchingGlobal(true);
      const res = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music&limit=24`);
      const data = await res.json();
      
      const tracks: Song[] = (data.results || []).map((item: any) => ({
        id: `itunes-${item.trackId}`,
        title: item.trackName,
        artist_id: item.artistName, // Temporary placeholder
        album_name: item.collectionName || 'Single',
        album_image_url: item.artworkUrl100 ? item.artworkUrl100.replace('100x100bb', '400x400bb') : null,
        release_year: item.releaseDate ? new Date(item.releaseDate).getFullYear() : new Date().getFullYear(),
        genre: item.primaryGenreName || 'Pop',
        mood: 'Chill',
        external_url: item.previewUrl, // AAC streaming preview link!
        artists: {
          id: item.artistName,
          name: item.artistName,
          image_url: null,
          bio: null,
          created_at: ''
        }
      }));
      setGlobalSongs(tracks);
    } catch (err) {
      console.error("Error fetching global library:", err);
      onShowToast("Global search query failed.", "error");
    } finally {
      setSearchingGlobal(false);
    }
  };

  const handlePlaySong = async (song: Song, songQueue?: Song[]) => {
    try {
      // Sync iTunes song to database first
      const syncedSong = await syncItunesSongToDatabase(song);
      
      // Record history
      await supabase.from('listening_history').insert({ user_id: userId, song_id: syncedSong.id });
      
      // Update streak
      const { data: streak } = await supabase.from('listening_streaks').select('*').eq('user_id', userId).maybeSingle();
      const today = getLocalTodayDateString();
      const nextStreak = calculateStreakUpdate(streak?.current_streak || 0, streak?.longest_streak || 0, streak?.last_listened_date || null, today);
      
      await supabase.from('listening_streaks').update({
        current_streak: nextStreak.current_streak,
        longest_streak: nextStreak.longest_streak,
        last_listened_date: nextStreak.last_listened_date,
        updated_at: new Date().toISOString(),
      }).eq('user_id', userId);

      onShowToast(`Now playing: ${syncedSong.title} 🎵`, 'success');
      // Build queue from current displayed songs
      const activeList = searchSource === 'global' ? globalSongs : songs;
      const queue = songQueue || activeList;
      onPlaySong(syncedSong, queue.length > 0 ? queue : undefined);
    } catch (err: any) {
      console.error(err);
      onShowToast("Failed to initiate direct playback.", "error");
    }
  };

  const handleToggleFavourite = async (songId: string) => {
    let targetSong = songs.find(s => s.id === songId);
    if (!targetSong && searchSource === 'global') {
      targetSong = globalSongs.find(s => s.id === songId);
    }
    if (!targetSong) return;

    try {
      // Sync iTunes song to database first
      const syncedSong = await syncItunesSongToDatabase(targetSong);
      const isFav = favourites.includes(syncedSong.id);

      if (isFav) {
        await supabase.from('user_favourite_songs').delete().eq('user_id', userId).eq('song_id', syncedSong.id);
        setFavourites(prev => prev.filter(id => id !== syncedSong.id));
        onShowToast("Removed from favorites", "info");
      } else {
        await supabase.from('user_favourite_songs').insert({ user_id: userId, song_id: syncedSong.id });
        setFavourites(prev => [...prev, syncedSong.id]);
        onShowToast("Added to favorites!", "success");
      }
    } catch (err: any) {
      onShowToast(err.message || "Action failed", "error");
    }
  };

  const handleOpenPlaylistModalClick = async (songId: string) => {
    let targetSong = songs.find(s => s.id === songId);
    if (!targetSong && searchSource === 'global') {
      targetSong = globalSongs.find(s => s.id === songId);
    }
    if (!targetSong) return;

    try {
      const syncedSong = await syncItunesSongToDatabase(targetSong);
      setSelectedSongId(syncedSong.id);
      setIsPlaylistModalOpen(true);
    } catch (err: any) {
      onShowToast("Failed to sync song metadata.", "error");
    }
  };

  // Check if year falls into selected eras
  const isYearInSelectedEras = (year: number) => {
    if (selectedEras.length === 0) return true;
    return selectedEras.some(era => {
      const start = parseInt(era.replace('s', ''), 10);
      return year >= start && year <= start + 9;
    });
  };

  const activeSongsList = searchSource === 'global' ? globalSongs : songs;

  // Filter songs based on search and selected options
  const filteredSongs = activeSongsList.filter(song => {
    if (searchSource === 'global') {
      // Global results are pre-filtered via iTunes query, we filter by sidebar pills
      const matchesGenre = selectedGenres.length === 0 || selectedGenres.includes(song.genre);
      const matchesMood = selectedMoods.length === 0 || selectedMoods.includes(song.mood);
      const matchesEra = isYearInSelectedEras(song.release_year);
      return matchesGenre && matchesMood && matchesEra;
    }

    const matchesSearch = 
      song.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      (song.artists?.name || '').toLowerCase().includes(debouncedSearch.toLowerCase());

    const matchesGenre = selectedGenres.length === 0 || selectedGenres.includes(song.genre);
    const matchesMood = selectedMoods.length === 0 || selectedMoods.includes(song.mood);
    const matchesEra = isYearInSelectedEras(song.release_year);

    return matchesSearch && matchesGenre && matchesMood && matchesEra;
  });

  // Calculate recommendation scores for filtered listing
  const scoredSongs = filteredSongs.map(song => {
    const mockPreferences: UserPreferences = {
      id: '',
      user_id: userId,
      preferred_genres: selectedGenres,
      preferred_moods: selectedMoods,
      preferred_eras: selectedEras,
      created_at: '',
      updated_at: '',
    };
    
    const { score, explanation } = calculateRecommendationScore(
      song,
      mockPreferences,
      favArtistIds,
      history
    );
    return { song, score, explanation };
  }).sort((a, b) => b.score - a.score);

  // Toggle helper arrays
  const toggleFilter = (item: string, setArr: React.Dispatch<React.SetStateAction<string[]>>) => {
    setArr(prev => 
      prev.includes(item) ? prev.filter(x => x !== item) : [...prev, item]
    );
  };

  const handleSaveSearchAsPlaylist = async () => {
    if (scoredSongs.length === 0) return;
    try {
      setCreatingPlaylist(true);
      const name = `${selectedGenres.join(' & ') || 'Custom'} Blend Playlist`;
      
      // 1. Create Playlist
      const { data: pl, error: plErr } = await supabase.from('playlists').insert({
        user_id: userId,
        name,
        description: `Filtered by: Genres(${selectedGenres.join(', ') || 'Any'}), Moods(${selectedMoods.join(', ') || 'Any'})`,
        cover_image_url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300',
        is_public: true,
      }).select().single();

      if (plErr) throw plErr;

      // 2. Sync all songs in selection list and add to playlist
      const syncedSongs = await Promise.all(
        scoredSongs.slice(0, 15).map(async (item) => {
          return await syncItunesSongToDatabase(item.song);
        })
      );

      const playlistSongsToInsert = syncedSongs.map((song, idx) => ({
        playlist_id: pl.id,
        song_id: song.id,
        position: idx + 1,
      }));

      const { error: songsErr } = await supabase.from('playlist_songs').insert(playlistSongsToInsert);
      if (songsErr) throw songsErr;

      onShowToast(`Saved ${playlistSongsToInsert.length} songs to playlist "${name}"!`, "success");
    } catch (err: any) {
      onShowToast(err.message || "Failed to save playlist", "error");
    } finally {
      setCreatingPlaylist(false);
    }
  };

  return (
    <div className="py-6 space-y-6">
      
      {/* Search Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-textPrimary">Music Discovery Engine</h2>
          <p className="text-textSecondary text-sm">Search global libraries and calculate real-time taste compatibility scores.</p>
        </div>
        {scoredSongs.length > 0 && (
          <button
            onClick={handleSaveSearchAsPlaylist}
            disabled={creatingPlaylist}
            className="bg-brandPrimary hover:bg-indigo-700 disabled:opacity-50 text-white font-bold text-xs py-2.5 px-4 rounded-xl flex items-center gap-1.5 shadow transition duration-200"
          >
            <PlusCircle size={16} /> {creatingPlaylist ? 'Saving...' : 'Save Filters as Playlist'}
          </button>
        )}
      </div>

      {/* Main Discover Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Side: Filter Options Sidebar */}
        <div className="lg:col-span-1 bg-darkCard border border-darkBorder rounded-2xl p-6 h-fit space-y-6">
          <div className="flex items-center gap-2 border-b border-darkBorder pb-3 text-textPrimary font-bold">
            <Filter size={18} />
            <span>Refine Taste filters</span>
          </div>

          {/* Genres */}
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-textSecondary uppercase tracking-wider">Genres</h4>
            <div className="flex flex-wrap gap-1.5">
              {AVAILABLE_GENRES.map(genre => {
                const active = selectedGenres.includes(genre);
                return (
                  <button
                    key={genre}
                    onClick={() => toggleFilter(genre, setSelectedGenres)}
                    className={`text-xs px-3 py-1.5 rounded-full border font-medium transition duration-200 ${
                      active 
                        ? 'bg-brandPrimary border-brandPrimary text-white shadow-md' 
                        : 'border-darkBorder bg-darkBg text-textSecondary hover:text-textPrimary hover:border-textSecondary'
                    }`}
                  >
                    {genre}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Moods */}
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-textSecondary uppercase tracking-wider">Moods</h4>
            <div className="flex flex-wrap gap-1.5">
              {AVAILABLE_MOODS.map(mood => {
                const active = selectedMoods.includes(mood);
                return (
                  <button
                    key={mood}
                    onClick={() => toggleFilter(mood, setSelectedMoods)}
                    className={`text-xs px-3 py-1.5 rounded-full border font-medium transition duration-200 ${
                      active 
                        ? 'bg-brandSecondary border-brandSecondary text-white shadow-md' 
                        : 'border-darkBorder bg-darkBg text-textSecondary hover:text-textPrimary hover:border-textSecondary'
                    }`}
                  >
                    {mood}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Eras */}
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-textSecondary uppercase tracking-wider">Eras</h4>
            <div className="flex flex-wrap gap-1.5">
              {AVAILABLE_ERAS.map(era => {
                const active = selectedEras.includes(era);
                return (
                  <button
                    key={era}
                    onClick={() => toggleFilter(era, setSelectedEras)}
                    className={`text-xs px-3 py-1.5 rounded-full border font-medium transition duration-200 ${
                      active 
                        ? 'bg-indigo-950 border-brandPrimary text-brandPrimary shadow-md' 
                        : 'border-darkBorder bg-darkBg text-textSecondary hover:text-textPrimary hover:border-textSecondary'
                    }`}
                  >
                    {era}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Side: Search Input and Song List */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Toggle Engine (Database vs Global iTunes Search) */}
          <div className="flex bg-darkCard border border-darkBorder rounded-xl p-1 gap-1.5 w-fit">
            <button
              onClick={() => setSearchSource('catalog')}
              className={`flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-lg transition duration-200 ${
                searchSource === 'catalog'
                  ? 'bg-brandPrimary text-white shadow'
                  : 'text-textSecondary hover:text-textPrimary'
              }`}
            >
              <Database size={14} /> Pre-seeded Catalog
            </button>
            <button
              onClick={() => setSearchSource('global')}
              className={`flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-lg transition duration-200 ${
                searchSource === 'global'
                  ? 'bg-brandPrimary text-white shadow'
                  : 'text-textSecondary hover:text-textPrimary'
              }`}
            >
              <Globe size={14} /> Search Millions of Songs (iTunes API)
            </button>
          </div>

          {/* Search Input Bar */}
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-textSecondary">
              <Search size={18} />
            </span>
            <input
              type="text"
              placeholder={
                searchSource === 'global'
                  ? "Search Arijit Singh, AP Dhillon, Punjabi hits, Bollywood releases..."
                  : "Search pre-seeded catalog database tracks..."
              }
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-darkCard border border-darkBorder focus:border-textSecondary rounded-2xl pl-12 pr-4 py-3.5 text-sm text-textPrimary placeholder-textSecondary focus:outline-none"
            />
          </div>

          {/* Loader for global API search */}
          {searchingGlobal && (
            <div className="flex justify-center py-6 gap-2 items-center text-textSecondary text-sm font-semibold">
              <Loader2 size={16} className="animate-spin text-brandPrimary" /> Searching global library API...
            </div>
          )}

          {/* List Section */}
          {loading && !searchingGlobal ? (
            <div className="text-center py-12 text-textSecondary text-sm">
              Loading matching catalog tracks...
            </div>
          ) : scoredSongs.length === 0 && !searchingGlobal ? (
            <div className="bg-darkCard border border-darkBorder rounded-2xl p-12 text-center">
              <Sparkles className="text-textSecondary opacity-30 mx-auto mb-3 animate-bounce" size={40} />
              <p className="text-textPrimary font-bold mb-1">No matches found</p>
              <p className="text-textSecondary text-xs">
                {searchSource === 'global'
                  ? "Enter a search query above to fetch songs from the iTunes Library."
                  : "Try loosening your active filters or clear search query."}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {scoredSongs.map(item => (
                <SongCard
                  key={item.song.id}
                  song={item.song}
                  isFavourite={favourites.includes(item.song.id)}
                  onToggleFavourite={handleToggleFavourite}
                  onPlaySong={handlePlaySong}
                  onOpenPlaylistModal={handleOpenPlaylistModalClick}
                  recommendationScore={item.score}
                  recommendationReason={item.explanation}
                />
              ))}
            </div>
          )}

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
export default Discover;
