import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Playlist, Song } from '../types';
import { calculateStreakUpdate, getLocalTodayDateString } from '../utils/streaks';
import { Play, Trash2, Music, EyeOff, Eye } from 'lucide-react';

interface PlaylistsProps {
  session: any;
  onShowToast: (msg: string, type: 'success' | 'error' | 'info') => void;
  onPlaySong: (song: Song, queue?: Song[]) => void;
}

export const Playlists: React.FC<PlaylistsProps> = ({ session, onShowToast, onPlaySong }) => {
  const userId = session.user.id;

  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist | null>(null);
  const [playlistSongs, setPlaylistSongs] = useState<Song[]>([]);
  const [loadingSongs, setLoadingSongs] = useState(false);

  useEffect(() => {
    fetchPlaylists();
  }, [userId]);

  const fetchPlaylists = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('playlists')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPlaylists(data || []);
      
      // Auto-select first playlist if available
      if (data && data.length > 0 && !selectedPlaylist) {
        handleSelectPlaylist(data[0]);
      }
    } catch (err: any) {
      console.error(err);
      onShowToast("Failed to fetch playlists.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectPlaylist = async (playlist: Playlist) => {
    setSelectedPlaylist(playlist);
    try {
      setLoadingSongs(true);
      const { data, error } = await supabase
        .from('playlist_songs')
        .select('song_id, songs(*, artists(*))')
        .eq('playlist_id', playlist.id)
        .order('position', { ascending: true });

      const tracks = (data?.map((d: any) => d.songs).filter(Boolean) as unknown as Song[]) || [];
      setPlaylistSongs(tracks || []);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoadingSongs(false);
    }
  };

  const handleDeletePlaylist = async (playlistId: string) => {
    if (!window.confirm("Are you sure you want to delete this playlist?")) return;

    try {
      const { error } = await supabase
        .from('playlists')
        .delete()
        .eq('id', playlistId);

      if (error) throw error;

      onShowToast("Playlist deleted successfully.", "success");
      
      // Update local state
      setPlaylists(prev => prev.filter(p => p.id !== playlistId));
      if (selectedPlaylist?.id === playlistId) {
        setSelectedPlaylist(null);
        setPlaylistSongs([]);
      }
    } catch (err: any) {
      onShowToast(err.message || "Failed to delete playlist", "error");
    }
  };

  const handleRemoveSong = async (songId: string) => {
    if (!selectedPlaylist) return;
    try {
      const { error } = await supabase
        .from('playlist_songs')
        .delete()
        .eq('playlist_id', selectedPlaylist.id)
        .eq('song_id', songId);

      if (error) throw error;

      onShowToast("Song removed from playlist", "success");
      setPlaylistSongs(prev => prev.filter(s => s.id !== songId));
    } catch (err: any) {
      onShowToast(err.message || "Failed to remove song", "error");
    }
  };

  const handlePlaySong = async (song: Song) => {
    try {
      // Record history
      await supabase.from('listening_history').insert({ user_id: userId, song_id: song.id });
      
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

      onShowToast(`Playing: ${song.title}!`, 'success');
      onPlaySong(song);
    } catch (err: any) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center text-textSecondary text-sm font-semibold">
        Fetching your music library...
      </div>
    );
  }

  return (
    <div className="py-6 space-y-6">
      <div>
        <h2 className="text-2xl md:text-3xl font-extrabold text-textPrimary">Your Playlists</h2>
        <p className="text-textSecondary text-sm">Manage your custom libraries and curated discoveries.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: Playlist Directory */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-darkCard border border-darkBorder rounded-2xl p-4 space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-textSecondary px-2">Saved Playlists</h3>
            {playlists.length === 0 ? (
              <p className="text-xs text-textSecondary italic p-4">No playlists found. Start discovering songs to create one!</p>
            ) : (
              <div className="space-y-2">
                {playlists.map(pl => {
                  const isSelected = selectedPlaylist?.id === pl.id;
                  return (
                    <div
                      key={pl.id}
                      className={`flex items-center justify-between p-3 rounded-xl border transition duration-200 cursor-pointer ${
                        isSelected 
                          ? 'bg-indigo-950/40 border-brandPrimary' 
                          : 'border-darkBorder bg-darkBg hover:border-textSecondary'
                      }`}
                      onClick={() => handleSelectPlaylist(pl)}
                    >
                      <div className="flex items-center gap-3 truncate">
                        <img 
                          src={pl.cover_image_url || 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=100'} 
                          alt={pl.name}
                          className="w-10 h-10 object-cover rounded-lg border border-darkBorder"
                        />
                        <div className="truncate">
                          <h4 className={`font-bold text-xs truncate ${isSelected ? 'text-brandPrimary' : 'text-textPrimary'}`}>
                            {pl.name}
                          </h4>
                          <span className="flex items-center gap-1 text-[10px] text-textSecondary mt-0.5">
                            {pl.is_public ? <Eye size={12} /> : <EyeOff size={12} />}
                            {pl.is_public ? 'Public' : 'Private'}
                          </span>
                        </div>
                      </div>
                      
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeletePlaylist(pl.id);
                        }}
                        className="text-textSecondary hover:text-red-500 p-1.5 rounded-lg hover:bg-darkBorder transition duration-200"
                        title="Delete Playlist"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Playlist Tracks Display */}
        <div className="lg:col-span-2">
          {selectedPlaylist ? (
            <div className="bg-darkCard border border-darkBorder rounded-3xl p-6 space-y-6">
              
              {/* Header Info */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 border-b border-darkBorder pb-6">
                <img 
                  src={selectedPlaylist.cover_image_url || 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=300'} 
                  alt={selectedPlaylist.name} 
                  className="w-32 h-32 object-cover rounded-2xl border border-darkBorder shadow-lg"
                />
                <div className="text-center sm:text-left space-y-2 flex-1">
                  <span className="text-[10px] uppercase font-bold text-brandPrimary bg-indigo-950 px-2.5 py-1 rounded-md border border-indigo-900">
                    Playlist
                  </span>
                  <h3 className="text-2xl font-black text-textPrimary leading-none">{selectedPlaylist.name}</h3>
                  <p className="text-sm text-textSecondary leading-relaxed">{selectedPlaylist.description || 'Custom playlist'}</p>
                  <p className="text-xs text-textSecondary font-semibold">Total Songs: {playlistSongs.length}</p>
                </div>
              </div>

              {/* Songs list */}
              {loadingSongs ? (
                <p className="text-sm text-textSecondary text-center py-6">Syncing tracks...</p>
              ) : playlistSongs.length === 0 ? (
                <div className="text-center py-12">
                  <Music className="text-textSecondary opacity-20 mx-auto mb-2" size={40} />
                  <p className="text-sm text-textSecondary italic">This playlist is empty.</p>
                </div>
              ) : (
                <div className="divide-y divide-darkBorder">
                  {playlistSongs.map((song, idx) => (
                    <div key={song.id} className="flex items-center justify-between py-3.5 group">
                      <div className="flex items-center gap-4 truncate">
                        <span className="text-xs font-bold text-textSecondary w-4 text-center">{idx + 1}</span>
                        <img 
                          src={song.album_image_url || 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=100'} 
                          alt={song.title} 
                          className="w-10 h-10 object-cover rounded-lg border border-darkBorder"
                        />
                        <div className="truncate">
                          <h4 className="font-bold text-xs text-textPrimary truncate">{song.title}</h4>
                          <p className="text-[10px] text-textSecondary truncate">{song.artists?.name}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handlePlaySong(song)}
                          className="bg-indigo-950 hover:bg-indigo-900 border border-indigo-900 text-brandPrimary font-bold text-[10px] px-3 py-1.5 rounded-lg flex items-center gap-1 transition"
                        >
                          Play <Play size={10} fill="currentColor" />
                        </button>
                        
                        <button
                          onClick={() => handleRemoveSong(song.id)}
                          className="text-textSecondary hover:text-red-500 p-2 rounded-lg hover:bg-darkBg transition duration-200"
                          title="Remove from Playlist"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>
          ) : (
            <div className="bg-darkCard border border-darkBorder rounded-3xl p-12 text-center">
              <Music className="text-textSecondary opacity-25 mx-auto mb-3" size={48} />
              <p className="text-textPrimary font-bold">No Playlist Selected</p>
              <p className="text-textSecondary text-xs">Select or create a playlist on the sidebar to view details.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
export default Playlists;
