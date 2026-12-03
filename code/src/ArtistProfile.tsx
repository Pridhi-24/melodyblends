import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import { Artist, Song } from '../types';
import { calculateStreakUpdate, getLocalTodayDateString } from '../utils/streaks';
import { SongCard } from '../components/SongCard';
import { PlaylistModal } from '../components/PlaylistModal';
import { ShieldAlert, ArrowLeft, Disc, Play, Mic2, Sparkles, Heart } from 'lucide-react';

interface ArtistProfileProps {
  session: any;
  onShowToast: (msg: string, type: 'success' | 'error' | 'info') => void;
  onPlaySong: (song: Song, queue?: Song[]) => void;
}

export const ArtistProfile: React.FC<ArtistProfileProps> = ({ session, onShowToast, onPlaySong }) => {
  const { artistId } = useParams<{ artistId: string }>();
  const userId = session.user.id;

  const [artist, setArtist] = useState<Artist | null>(null);
  const [artistSongs, setArtistSongs] = useState<Song[]>([]);
  const [favourites, setFavourites] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  // Playlist modal states
  const [selectedSongId, setSelectedSongId] = useState<string | null>(null);
  const [isPlaylistModalOpen, setIsPlaylistModalOpen] = useState(false);

  useEffect(() => {
    loadArtistData();
  }, [artistId]);

  const loadArtistData = async () => {
    try {
      setLoading(true);
      // 1. Fetch Artist
      const { data: art, error: artErr } = await supabase
        .from('artists')
        .select('*')
        .eq('id', artistId)
        .maybeSingle();

      if (artErr) throw artErr;
      setArtist(art);

      if (art) {
        // 2. Fetch Artist Songs
        const { data: songsData, error: songsErr } = await supabase
          .from('songs')
          .select('*, artists(*)')
          .eq('artist_id', artistId);

        if (songsErr) throw songsErr;
        setArtistSongs(songsData || []);
      }

      // 3. Fetch User Favorites
      const { data: favSongs } = await supabase
        .from('user_favourite_songs')
        .select('song_id')
        .eq('user_id', userId);
      setFavourites(favSongs?.map((f: any) => f.song_id) || []);

    } catch (err: any) {
      console.error(err);
      onShowToast("Failed to load artist details.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handlePlayAll = () => {
    if (artistSongs.length > 0) {
      onShowToast(`Playing discography for ${artist?.name}!`, 'success');
      onPlaySong(artistSongs[0], artistSongs);
    }
  };

  const handlePlaySong = async (song: Song) => {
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

      onShowToast(`Playing: ${song.title}!`, 'success');
      onPlaySong(song, artistSongs);
    } catch (err: any) {
      console.error(err);
    }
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

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center text-textSecondary text-sm font-semibold gap-2">
        <Disc size={20} className="animate-spin text-brandPrimary" />
        Fetching artist profile & songs...
      </div>
    );
  }

  if (!artist) {
    return (
      <div className="bg-darkCard border border-darkBorder rounded-3xl p-12 text-center max-w-xl mx-auto my-12">
        <ShieldAlert className="text-red-500 mx-auto mb-3" size={44} />
        <h3 className="text-xl font-bold text-textPrimary mb-2">Artist Not Found</h3>
        <p className="text-textSecondary text-sm mb-6">The requested artist catalog item does not exist or has been deleted.</p>
        <Link to="/artists" className="bg-brandPrimary text-white font-bold text-sm px-6 py-3 rounded-xl flex items-center gap-2 w-fit mx-auto">
          <ArrowLeft size={16} /> Back to Artists Directory
        </Link>
      </div>
    );
  }

  return (
    <div className="py-6 max-w-5xl mx-auto space-y-8 animate-fade-in">
      
      {/* Back Button */}
      <Link to="/artists" className="flex items-center gap-1.5 text-xs font-bold text-textSecondary hover:text-brandPrimary transition w-fit group">
        <ArrowLeft size={15} className="group-hover:-translate-x-1 transition" /> 
        <span>Back to Artists Directory</span>
      </Link>

      {/* Artist Profile Card */}
      <div className="bg-gradient-to-b from-darkCard to-darkCard/90 border border-darkBorder rounded-3xl p-8 flex flex-col md:flex-row items-center md:items-start gap-8 shadow-2xl relative overflow-hidden backdrop-blur-md">
        <div className="absolute right-0 top-0 w-72 h-72 bg-brandPrimary/10 blur-3xl rounded-full pointer-events-none" />
        
        <img 
          src={artist.image_url || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400'} 
          alt={artist.name} 
          className="w-36 h-36 md:w-44 md:h-44 object-cover rounded-3xl border-2 border-white/10 shadow-2xl flex-shrink-0 group-hover:scale-105 transition"
        />

        <div className="flex-1 text-center md:text-left space-y-4">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
            <span className="text-[10px] uppercase font-extrabold text-brandPrimary bg-brandPrimary/10 px-3 py-1 rounded-full border border-brandPrimary/30 flex items-center gap-1">
              <Mic2 size={12} />
              Verified Artist Profile
            </span>
            <span className="text-[10px] uppercase font-bold text-textSecondary bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
              {artistSongs.length} Tracks in Catalog
            </span>
          </div>
          
          <h1 className="text-3xl md:text-5xl font-black text-textPrimary tracking-tight">{artist.name}</h1>
          <p className="text-sm text-textSecondary leading-relaxed max-w-2xl">{artist.bio || 'Popular Indian musician specializing in soulful compositions and melodies.'}</p>

          <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
            <button
              onClick={handlePlayAll}
              disabled={artistSongs.length === 0}
              className="bg-brandPrimary hover:bg-brandHover disabled:opacity-50 text-white font-bold text-sm px-6 py-3 rounded-2xl flex items-center gap-2 shadow-lg shadow-brandPrimary/30 hover:scale-105 active:scale-95 transition"
            >
              <Play size={17} className="fill-white" />
              Play All Tracks
            </button>
            <Link
              to="/discover"
              className="bg-darkCard hover:bg-white/5 border border-darkBorder text-textPrimary font-bold text-sm px-5 py-3 rounded-2xl flex items-center gap-2 transition"
            >
              <Sparkles size={16} className="text-brandPrimary" />
              Discover Similar
            </Link>
          </div>
        </div>
      </div>

      {/* Artist Songs Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-darkBorder/60 pb-4">
          <h2 className="text-xl font-black text-textPrimary flex items-center gap-2.5">
            <Disc className="text-brandPrimary animate-spin-slow" size={22} />
            All Tracks by {artist.name}
          </h2>
          <span className="text-xs font-semibold text-textSecondary">
            {artistSongs.length} available songs
          </span>
        </div>

        {artistSongs.length === 0 ? (
          <div className="bg-darkCard border border-darkBorder rounded-2xl p-8 text-center text-textSecondary text-sm">
            No tracks found in the local catalog for this artist.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {artistSongs.map(song => (
              <SongCard
                key={song.id}
                song={song}
                isFavourite={favourites.includes(song.id)}
                onToggleFavourite={handleToggleFavourite}
                onPlaySong={handlePlaySong}
                onOpenPlaylistModal={(id) => {
                  setSelectedSongId(id);
                  setIsPlaylistModalOpen(true);
                }}
              />
            ))}
          </div>
        )}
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
export default ArtistProfile;
