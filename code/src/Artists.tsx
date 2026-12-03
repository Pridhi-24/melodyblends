import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import { Artist, Song } from '../types';
import { Search, Mic2, Music, Play, ArrowRight, Disc } from 'lucide-react';

interface ArtistsProps {
  session: any;
  onShowToast: (msg: string, type: 'success' | 'error' | 'info') => void;
  onPlaySong: (song: Song, queue?: Song[]) => void;
}

export const Artists: React.FC<ArtistsProps> = ({ session, onShowToast, onPlaySong }) => {
  const [artists, setArtists] = useState<Artist[]>([]);
  const [songsByArtist, setSongsByArtist] = useState<Record<string, Song[]>>({});
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string>('All');

  useEffect(() => {
    loadArtistsData();
  }, []);

  const loadArtistsData = async () => {
    try {
      setLoading(true);
      const { data: artistsData, error: artErr } = await supabase
        .from('artists')
        .select('*');

      if (artErr) throw artErr;

      const { data: songsData, error: songsErr } = await supabase
        .from('songs')
        .select('*');

      if (songsErr) throw songsErr;

      const grouped: Record<string, Song[]> = {};
      (songsData || []).forEach((song: Song) => {
        if (!grouped[song.artist_id]) grouped[song.artist_id] = [];
        grouped[song.artist_id].push(song);
      });

      setArtists(artistsData || []);
      setSongsByArtist(grouped);
    } catch (err: any) {
      console.error(err);
      onShowToast('Failed to load artists directory.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handlePlayArtistTop = (artistId: string) => {
    const songs = songsByArtist[artistId] || [];
    if (songs.length > 0) {
      onShowToast(`Playing ${songs[0].artists?.name || songs[0].title} songs!`, 'success');
      onPlaySong(songs[0], songs);
    } else {
      onShowToast('No songs found for this artist.', 'info');
    }
  };

  const genres = ['All', 'Bollywood', 'Punjabi', 'Lo-Fi', 'Pop', 'Indie', 'EDM'];

  const filteredArtists = artists.filter(artist => {
    const matchesSearch = artist.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (artist.bio && artist.bio.toLowerCase().includes(searchQuery.toLowerCase()));
    
    if (selectedGenre === 'All') return matchesSearch;
    
    const songs = songsByArtist[artist.id] || [];
    const hasGenre = songs.some(s => s.genre?.toLowerCase() === selectedGenre.toLowerCase()) ||
      (artist.bio && artist.bio.toLowerCase().includes(selectedGenre.toLowerCase()));

    return matchesSearch && hasGenre;
  });

  return (
    <div className="py-6 max-w-7xl mx-auto space-y-8 animate-fade-in">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl p-8 bg-gradient-to-r from-purple-900/40 via-brandPrimary/20 to-pink-900/30 border border-white/10 shadow-2xl backdrop-blur-md">
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brandPrimary/20 border border-brandPrimary/30 text-brandPrimary text-xs font-bold uppercase tracking-wider">
            <Mic2 size={14} className="animate-pulse" />
            <span>Artist Profiles & Discographies</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-textPrimary tracking-tight">
            Explore <span className="gradient-text">Artist Profiles</span>
          </h1>
          <p className="text-sm text-textSecondary leading-relaxed">
            Dive into complete discographies, explore popular songs, and discover all tracks from your favourite Bollywood, Punjabi, and Indie artists.
          </p>
        </div>
        
        <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden lg:flex items-center gap-3 opacity-20">
          <Disc size={160} className="animate-spin-slow text-brandPrimary" />
        </div>
      </div>

      {/* Search & Genre Filters */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-textSecondary" size={18} />
          <input
            type="text"
            placeholder="Search artist by name or genre..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-darkCard border border-darkBorder rounded-2xl pl-11 pr-4 py-3 text-sm text-textPrimary placeholder:text-textSecondary focus:outline-none focus:border-brandPrimary transition shadow-inner"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
          {genres.map(genre => (
            <button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap border ${
                selectedGenre === genre
                  ? 'bg-brandPrimary text-white border-brandPrimary shadow-lg shadow-brandPrimary/30'
                  : 'bg-darkCard text-textSecondary border-darkBorder hover:text-textPrimary hover:border-white/20'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      {/* Artists Grid */}
      {loading ? (
        <div className="flex h-64 items-center justify-center text-textSecondary text-sm font-semibold gap-2">
          <Disc size={20} className="animate-spin text-brandPrimary" />
          Loading artist catalog...
        </div>
      ) : filteredArtists.length === 0 ? (
        <div className="bg-darkCard border border-darkBorder rounded-3xl p-12 text-center max-w-md mx-auto my-8">
          <Mic2 className="text-textSecondary mx-auto mb-3 opacity-50" size={40} />
          <h3 className="text-lg font-bold text-textPrimary mb-1">No Artists Found</h3>
          <p className="text-xs text-textSecondary mb-4">Try searching with a different artist name or genre filter.</p>
          <button
            onClick={() => { setSearchQuery(''); setSelectedGenre('All'); }}
            className="text-xs text-brandPrimary font-bold hover:underline"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredArtists.map(artist => {
            const songs = songsByArtist[artist.id] || [];
            return (
              <div
                key={artist.id}
                className="group bg-darkCard/80 hover:bg-darkCard border border-darkBorder hover:border-brandPrimary/40 rounded-3xl p-5 transition-all duration-300 hover:shadow-2xl hover:shadow-brandPrimary/10 flex flex-col justify-between relative overflow-hidden backdrop-blur-sm"
              >
                <div>
                  <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-4 border border-darkBorder/60 group-hover:border-brandPrimary/30 transition">
                    <img
                      src={artist.image_url || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400'}
                      alt={artist.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-darkBackground/90 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition" />
                    
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePlayArtistTop(artist.id);
                      }}
                      className="absolute bottom-3 right-3 w-12 h-12 rounded-full bg-brandPrimary text-white flex items-center justify-center shadow-xl shadow-brandPrimary/50 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 active:scale-95"
                      title="Play Artist Songs"
                    >
                      <Play size={20} className="fill-white ml-0.5" />
                    </button>

                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-[11px] font-semibold text-white/90 flex items-center gap-1.5">
                      <Music size={11} className="text-brandPrimary" />
                      <span>{songs.length} Tracks</span>
                    </div>
                  </div>

                  <h3 className="text-lg font-black text-textPrimary group-hover:text-brandPrimary transition truncate">
                    {artist.name}
                  </h3>
                  <p className="text-xs text-textSecondary line-clamp-2 mt-1 leading-relaxed">
                    {artist.bio || 'Verified Catalog Artist'}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-darkBorder/40 flex items-center justify-between">
                  <span className="text-[11px] text-textSecondary font-medium">
                    {songs.length > 0 ? `${songs[0].genre || 'Popular'}` : 'Artist Profile'}
                  </span>
                  <Link
                    to={`/artist/${artist.id}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-brandPrimary hover:text-indigo-400 transition group-hover:translate-x-0.5 duration-200"
                  >
                    <span>View All Songs</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
export default Artists;
