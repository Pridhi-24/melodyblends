import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Playlist } from '../types';

interface PlaylistModalProps {
  songId: string;
  userId: string;
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (msg: string, type: 'success' | 'error') => void;
}

export const PlaylistModal: React.FC<PlaylistModalProps> = ({
  songId,
  userId,
  isOpen,
  onClose,
  onShowToast,
}) => {
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [loading, setLoading] = useState(true);
  const [newPlaylistName, setNewPlaylistName] = useState('');
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetchPlaylists();
    }
  }, [isOpen]);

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
    } catch (err: any) {
      console.error("Error fetching playlists:", err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePlaylistAndAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlaylistName.trim()) return;

    try {
      setCreating(true);
      // 1. Create new playlist
      const { data: newPlaylist, error: createErr } = await supabase
        .from('playlists')
        .insert({
          user_id: userId,
          name: newPlaylistName.trim(),
          description: 'Custom discoveries playlist',
          cover_image_url: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=300',
          is_public: true,
        })
        .select()
        .single();

      if (createErr) throw createErr;

      // 2. Add song to the newly created playlist
      const { error: songErr } = await supabase
        .from('playlist_songs')
        .insert({
          playlist_id: newPlaylist.id,
          song_id: songId,
          position: 1,
        });

      if (songErr) throw songErr;

      onShowToast(`Created playlist "${newPlaylist.name}" and added song!`, 'success');
      setNewPlaylistName('');
      onClose();
    } catch (err: any) {
      onShowToast(err.message || 'Failed to create playlist', 'error');
    } finally {
      setCreating(false);
    }
  };

  const handleAddToPlaylist = async (playlistId: string, playlistName: string) => {
    try {
      // Find current position count
      const { data: currentSongs, error: countErr } = await supabase
        .from('playlist_songs')
        .select('position')
        .eq('playlist_id', playlistId);

      if (countErr) throw countErr;

      const nextPosition = (currentSongs?.length || 0) + 1;

      // Add song to selected playlist
      const { error: insertErr } = await supabase
        .from('playlist_songs')
        .insert({
          playlist_id: playlistId,
          song_id: songId,
          position: nextPosition,
        });

      // Handle duplicate constraint (unique unique_playlist_song)
      if (insertErr) {
        if (insertErr.code === '23505') {
          onShowToast('This song is already in the playlist!', 'error');
          return;
        }
        throw insertErr;
      }

      onShowToast(`Added song to "${playlistName}"!`, 'success');
      onClose();
    } catch (err: any) {
      onShowToast(err.message || 'Failed to add song to playlist', 'error');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-darkCard border border-darkBorder w-full max-w-md rounded-2xl p-6 shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-textPrimary">Add to Playlist</h3>
          <button onClick={onClose} className="text-textSecondary hover:text-textPrimary font-bold">✕</button>
        </div>

        {/* Existing Playlists */}
        <div className="mb-6">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-textSecondary mb-3">Your Playlists</h4>
          {loading ? (
            <p className="text-sm text-textSecondary">Loading playlists...</p>
          ) : playlists.length === 0 ? (
            <p className="text-sm text-textSecondary italic">No playlists yet. Create one below!</p>
          ) : (
            <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
              {playlists.map((pl) => (
                <button
                  key={pl.id}
                  onClick={() => handleAddToPlaylist(pl.id, pl.name)}
                  className="w-full text-left p-3 rounded-lg border border-darkBorder bg-darkBg hover:bg-darkBorder transition duration-200 flex justify-between items-center"
                >
                  <span className="font-medium text-textPrimary text-sm">{pl.name}</span>
                  <span className="text-xs text-textSecondary font-semibold">Select →</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Create New Playlist Form */}
        <form onSubmit={handleCreatePlaylistAndAdd} className="border-t border-darkBorder pt-4">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-textSecondary mb-3">Create New Playlist</h4>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="E.g., Chill Vibes..."
              value={newPlaylistName}
              onChange={(e) => setNewPlaylistName(e.target.value)}
              className="flex-1 bg-darkBg border border-darkBorder rounded-lg px-4 py-2 text-sm text-textPrimary placeholder-textSecondary focus:outline-none focus:border-brandPrimary"
              required
            />
            <button
              type="submit"
              disabled={creating}
              className="bg-brandPrimary hover:bg-indigo-700 text-white font-medium text-sm rounded-lg px-4 py-2 transition duration-200 disabled:opacity-50"
            >
              {creating ? 'Creating...' : 'Create & Add'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
