import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import { Profile, ListeningStreak, UserPreferences, Playlist } from '../types';
import { calculateTasteCompatibility, UserTasteData } from '../utils/blender';
import { Award, ShieldAlert, Heart, Compass, CheckCircle, Lock, Edit3 } from 'lucide-react';

interface UserProfileProps {
  session: any;
  isOwn: boolean;
  onShowToast: (msg: string, type: 'success' | 'error' | 'info') => void;
}

const AVAILABLE_GENRES = ['Bollywood', 'Punjabi', 'Pop', 'Hip-Hop', 'Rock', 'Indie', 'R&B', 'Classical', 'Electronic', 'Lo-fi'];
const AVAILABLE_MOODS = ['Happy', 'Chill', 'Romantic', 'Energetic', 'Sad', 'Focus', 'Party', 'Relaxed'];
const AVAILABLE_ERAS = ['1960s', '1970s', '1980s', '1990s', '2000s', '2010s', '2020s'];

export const UserProfile: React.FC<UserProfileProps> = ({ session, isOwn, onShowToast }) => {
  const { userId: paramUserId } = useParams<{ userId: string }>();
  const activeUserId = isOwn ? session.user.id : paramUserId!;

  const [profile, setProfile] = useState<Profile | null>(null);
  const [streak, setStreak] = useState<ListeningStreak | null>(null);
  const [preferences, setPreferences] = useState<UserPreferences | null>(null);
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [loading, setLoading] = useState(true);

  // Edit Mode state (Only for own profile)
  const [isEditing, setIsEditing] = useState(false);
  const [editDisplayName, setEditDisplayName] = useState('');
  const [editBio, setEditBio] = useState('');
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedMoods, setSelectedMoods] = useState<string[]>([]);
  const [selectedEras, setSelectedEras] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  // Overlap State (Only when viewing others)
  const [calculatingOverlap, setCalculatingOverlap] = useState(false);
  const [overlapResult, setOverlapResult] = useState<number | null>(null);

  useEffect(() => {
    loadProfileData();
    setOverlapResult(null);
  }, [activeUserId]);

  const loadProfileData = async () => {
    try {
      setLoading(true);

      // 1. Fetch Profile
      const { data: prof, error: profErr } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', activeUserId)
        .maybeSingle();

      if (profErr) throw profErr;
      if (!prof) {
        setProfile(null);
        return;
      }
      setProfile(prof);
      setEditDisplayName(prof.display_name || '');
      setEditBio(prof.bio || '');

      // 2. Fetch Streaks
      const { data: str } = await supabase
        .from('listening_streaks')
        .select('*')
        .eq('user_id', activeUserId)
        .maybeSingle();
      setStreak(str);

      // 3. Fetch Preferences
      const { data: prefs } = await supabase
        .from('user_preferences')
        .select('*')
        .eq('user_id', activeUserId)
        .maybeSingle();
      setPreferences(prefs);
      
      if (prefs) {
        setSelectedGenres(prefs.preferred_genres || []);
        setSelectedMoods(prefs.preferred_moods || []);
        setSelectedEras(prefs.preferred_eras || []);
      }

      // 4. Fetch Playlists (Public only if not own)
      let query = supabase
        .from('playlists')
        .select('*')
        .eq('user_id', activeUserId);
      
      if (!isOwn) {
        query = query.eq('is_public', true);
      }

      const { data: plList } = await query;
      setPlaylists(plList || []);

    } catch (err: any) {
      console.error(err);
      onShowToast("Failed to fetch profile info.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;

    try {
      setSaving(true);

      // 1. Update Profile display name and bio
      const { error: profErr } = await supabase
        .from('profiles')
        .update({
          display_name: editDisplayName.trim(),
          bio: editBio.trim(),
          updated_at: new Date().toISOString(),
        })
        .eq('id', activeUserId);

      if (profErr) throw profErr;

      // 2. Update preferences
      const { error: prefsErr } = await supabase
        .from('user_preferences')
        .upsert({
          user_id: activeUserId,
          preferred_genres: selectedGenres,
          preferred_moods: selectedMoods,
          preferred_eras: selectedEras,
          updated_at: new Date().toISOString(),
        });

      if (prefsErr) throw prefsErr;

      onShowToast("Profile details updated!", "success");
      setIsEditing(false);
      
      // Reload profile
      setProfile(prev => prev ? { ...prev, display_name: editDisplayName, bio: editBio } : null);
      if (preferences) {
        setPreferences({
          ...preferences,
          preferred_genres: selectedGenres,
          preferred_moods: selectedMoods,
          preferred_eras: selectedEras,
        });
      }

    } catch (err: any) {
      onShowToast(err.message || "Failed to update profile", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleCalculateOverlap = async () => {
    if (isOwn) return;
    try {
      setCalculatingOverlap(true);

      // Fetch Logged-In User Taste Data (A)
      const { data: favSongsA } = await supabase.from('user_favourite_songs').select('song_id').eq('user_id', session.user.id);
      const { data: favArtsA } = await supabase.from('user_favourite_artists').select('artist_id').eq('user_id', session.user.id);
      const { data: prefsA } = await supabase.from('user_preferences').select('*').eq('user_id', session.user.id).maybeSingle();
      const { data: histA } = await supabase.from('listening_history').select('song_id').eq('user_id', session.user.id);

      // Fetch Target User Taste Data (B)
      const { data: favSongsB } = await supabase.from('user_favourite_songs').select('song_id').eq('user_id', activeUserId);
      const { data: favArtsB } = await supabase.from('user_favourite_artists').select('artist_id').eq('user_id', activeUserId);
      const { data: prefsB } = await supabase.from('user_preferences').select('*').eq('user_id', activeUserId).maybeSingle();
      const { data: histB } = await supabase.from('listening_history').select('song_id').eq('user_id', activeUserId);

      const dataA: UserTasteData = {
        userId: session.user.id,
        favouriteSongIds: favSongsA?.map((f: any) => f.song_id) || [],
        favouriteArtistIds: favArtsA?.map((f: any) => f.artist_id) || [],
        preferredGenres: prefsA?.preferred_genres || [],
        preferredMoods: prefsA?.preferred_moods || [],
        preferredEras: prefsA?.preferred_eras || [],
        listeningHistorySongIds: histA?.map((h: any) => h.song_id) || [],
      };

      const dataB: UserTasteData = {
        userId: activeUserId,
        favouriteSongIds: favSongsB?.map((f: any) => f.song_id) || [],
        favouriteArtistIds: favArtsB?.map((f: any) => f.artist_id) || [],
        preferredGenres: prefsB?.preferred_genres || [],
        preferredMoods: prefsB?.preferred_moods || [],
        preferredEras: prefsB?.preferred_eras || [],
        listeningHistorySongIds: histB?.map((h: any) => h.song_id) || [],
      };

      const overlap = calculateTasteCompatibility(dataA, dataB);
      setOverlapResult(overlap);
      onShowToast("Taste compatibility calculated!", "success");
    } catch (err: any) {
      console.error(err);
      onShowToast("Overlap calculation failed.", "error");
    } finally {
      setCalculatingOverlap(false);
    }
  };

  const toggleGenre = (genre: string) => {
    setSelectedGenres(prev => prev.includes(genre) ? prev.filter(g => g !== genre) : [...prev, genre]);
  };
  const toggleMood = (mood: string) => {
    setSelectedMoods(prev => prev.includes(mood) ? prev.filter(m => m !== mood) : [...prev, mood]);
  };
  const toggleEra = (era: string) => {
    setSelectedEras(prev => prev.includes(era) ? prev.filter(e => e !== era) : [...prev, era]);
  };

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center text-textSecondary text-sm font-semibold">
        Fetching profile file metadata...
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="bg-darkCard border border-darkBorder rounded-3xl p-12 text-center max-w-xl mx-auto my-12">
        <ShieldAlert className="text-red-500 mx-auto mb-3" size={44} />
        <h3 className="text-xl font-bold text-textPrimary mb-2">Profile Not Found</h3>
        <p className="text-textSecondary text-sm mb-6">The requested user does not exist or profile record was deleted.</p>
        <Link to="/dashboard" className="bg-brandPrimary text-white font-bold text-sm px-6 py-3 rounded-xl">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  // Streak Badge check
  const longestStreak = streak?.longest_streak || 0;
  const milestones = [
    { target: 3, name: 'Bronze Listener', desc: 'Maintain streak for 3 days' },
    { target: 7, name: 'Silver Curator', desc: 'Maintain streak for 7 days' },
    { target: 14, name: 'Golden Explorer', desc: 'Maintain streak for 14 days' },
    { target: 30, name: 'Melody Master', desc: 'Maintain streak for 30 days' },
    { target: 50, name: 'Sound Pioneer', desc: 'Maintain streak for 50 days' },
    { target: 100, name: 'Antigravity Legend', desc: 'Maintain streak for 100 days' },
  ];

  return (
    <div className="py-6 max-w-4xl mx-auto space-y-10">
      
      {/* 1. Profile card Header */}
      <div className="bg-darkCard border border-darkBorder rounded-3xl p-8 relative overflow-hidden flex flex-col md:flex-row items-center md:items-start gap-8 shadow-xl">
        <div className="absolute right-0 top-0 w-36 h-36 bg-brandSecondary opacity-5 blur-3xl rounded-full" />
        
        {/* Avatar */}
        <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-brandPrimary p-1 bg-darkBg flex-shrink-0">
          <img 
            src={profile.avatar_url || `https://api.dicebear.com/7.x/adventurer/svg?seed=${profile.username}`} 
            alt={profile.username}
            className="w-full h-full object-cover rounded-full"
          />
        </div>

        {/* Details and Edit control */}
        <div className="flex-1 text-center md:text-left space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div>
              <h2 className="text-2xl font-black text-textPrimary leading-none">{profile.display_name || profile.username}</h2>
              <p className="text-xs text-textSecondary font-semibold mt-1">@{profile.username}</p>
            </div>
            
            {isOwn ? (
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="flex items-center gap-1.5 text-xs font-semibold bg-darkBg border border-darkBorder hover:border-textSecondary text-textPrimary px-4 py-2 rounded-xl transition duration-200"
              >
                <Edit3 size={14} /> {isEditing ? 'Cancel Edit' : 'Edit Profile & Prefs'}
              </button>
            ) : (
              <button
                onClick={handleCalculateOverlap}
                disabled={calculatingOverlap}
                className="bg-brandSecondary hover:bg-purple-700 disabled:opacity-50 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-lg transition duration-200"
              >
                {calculatingOverlap ? 'Comparing...' : 'Compare Music Taste %'}
              </button>
            )}
          </div>

          <p className="text-sm text-textSecondary leading-relaxed">{profile.bio || 'This user is busy listening to some good music.'}</p>

          {/* Mutual taste overlap result display */}
          {overlapResult !== null && (
            <div className="p-4 bg-purple-950/40 border border-purple-900/50 rounded-2xl flex items-center justify-between mt-4">
              <div>
                <h4 className="font-bold text-xs text-brandSecondary">Mutual Taste Overlap</h4>
                <p className="text-[10px] text-textSecondary mt-0.5">Based on favorites, genres, moods, and listening histories.</p>
              </div>
              <span className="text-2xl font-black text-brandSecondary">{overlapResult}% Match</span>
            </div>
          )}

          {/* Playlist & Streak metrics summary */}
          <div className="flex gap-6 justify-center md:justify-start pt-2 border-t border-darkBorder">
            <div>
              <span className="block font-black text-textPrimary text-lg">{playlists.length}</span>
              <span className="text-[10px] uppercase font-bold text-textSecondary">Playlists</span>
            </div>
            <div className="h-8 w-[1px] bg-darkBorder self-center" />
            <div>
              <span className="block font-black text-textPrimary text-lg">{streak?.current_streak || 0}d</span>
              <span className="text-[10px] uppercase font-bold text-textSecondary">Active Streak</span>
            </div>
            <div className="h-8 w-[1px] bg-darkBorder self-center" />
            <div>
              <span className="block font-black text-textPrimary text-lg">{streak?.longest_streak || 0}d</span>
              <span className="text-[10px] uppercase font-bold text-textSecondary">Longest Streak</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Interactive Editing Portal */}
      {isEditing && isOwn && (
        <form onSubmit={handleUpdateProfile} className="bg-darkCard border border-brandPrimary p-6 rounded-3xl space-y-6 shadow-2xl">
          <h3 className="text-lg font-bold border-b border-darkBorder pb-3 text-textPrimary">Update Profile Details</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-textSecondary mb-1.5 block">Display Name</label>
                <input
                  type="text"
                  value={editDisplayName}
                  onChange={(e) => setEditDisplayName(e.target.value)}
                  className="w-full bg-darkBg border border-darkBorder rounded-xl px-4 py-2.5 text-sm text-textPrimary placeholder-textSecondary focus:outline-none focus:border-brandPrimary"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-textSecondary mb-1.5 block">Biography</label>
                <textarea
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  className="w-full bg-darkBg border border-darkBorder rounded-xl px-4 py-2.5 text-sm text-textPrimary placeholder-textSecondary focus:outline-none focus:border-brandPrimary min-h-[100px]"
                />
              </div>
            </div>

            {/* Filter Selections */}
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-textSecondary mb-1.5 block">Preferred Genres</label>
                <div className="flex flex-wrap gap-1.5 max-h-[100px] overflow-y-auto pr-1">
                  {AVAILABLE_GENRES.map(g => {
                    const active = selectedGenres.includes(g);
                    return (
                      <button
                        type="button"
                        key={g}
                        onClick={() => toggleGenre(g)}
                        className={`text-xs px-2.5 py-1 rounded-md border font-medium ${
                          active ? 'bg-brandPrimary border-brandPrimary text-white' : 'border-darkBorder bg-darkBg text-textSecondary'
                        }`}
                      >
                        {g}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-textSecondary mb-1.5 block">Preferred Moods</label>
                <div className="flex flex-wrap gap-1.5 max-h-[100px] overflow-y-auto pr-1">
                  {AVAILABLE_MOODS.map(m => {
                    const active = selectedMoods.includes(m);
                    return (
                      <button
                        type="button"
                        key={m}
                        onClick={() => toggleMood(m)}
                        className={`text-xs px-2.5 py-1 rounded-md border font-medium ${
                          active ? 'bg-brandSecondary border-brandSecondary text-white' : 'border-darkBorder bg-darkBg text-textSecondary'
                        }`}
                      >
                        {m}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-textSecondary mb-1.5 block">Preferred Eras</label>
                <div className="flex flex-wrap gap-1.5">
                  {AVAILABLE_ERAS.map(e => {
                    const active = selectedEras.includes(e);
                    return (
                      <button
                        type="button"
                        key={e}
                        onClick={() => toggleEra(e)}
                        className={`text-xs px-2.5 py-1 rounded-md border font-medium ${
                          active ? 'bg-indigo-950 border-brandPrimary text-brandPrimary' : 'border-darkBorder bg-darkBg text-textSecondary'
                        }`}
                      >
                        {e}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-darkBorder pt-4">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="text-xs font-semibold px-4 py-2 border border-darkBorder bg-darkBg rounded-xl text-textSecondary hover:text-textPrimary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="bg-brandPrimary hover:bg-indigo-700 text-white font-bold text-xs px-6 py-2 rounded-xl transition duration-200 disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Settings'}
            </button>
          </div>
        </form>
      )}

      {/* 3. Milestone Achievements */}
      <div className="bg-darkCard border border-darkBorder rounded-3xl p-6 shadow-lg">
        <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
          <Award className="text-yellow-500 animate-bounce" /> Listening Milestone Achievements
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {milestones.map(m => {
            const isUnlocked = longestStreak >= m.target;
            return (
              <div 
                key={m.target}
                className={`p-4 rounded-2xl border transition duration-300 flex items-start gap-3 relative ${
                  isUnlocked 
                    ? 'bg-indigo-950/20 border-indigo-900' 
                    : 'bg-darkBg/50 border-darkBorder opacity-60'
                }`}
              >
                <div className={`p-2.5 rounded-xl border ${
                  isUnlocked 
                    ? 'bg-brandPrimary/20 border-brandPrimary text-brandPrimary' 
                    : 'bg-darkBorder border-darkBorder text-textSecondary'
                }`}>
                  <Award size={20} />
                </div>
                
                <div className="space-y-1">
                  <h4 className="font-bold text-xs text-textPrimary flex items-center gap-1">
                    {m.name}
                    {isUnlocked && <CheckCircle size={12} className="text-brandSuccess" />}
                  </h4>
                  <p className="text-[10px] text-textSecondary leading-relaxed">{m.desc}</p>
                </div>

                {!isUnlocked && (
                  <span className="absolute top-2 right-2 text-[9px] font-bold text-textSecondary bg-darkCard px-2 py-0.5 rounded border border-darkBorder flex items-center gap-0.5">
                    <Lock size={8} /> Locked
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Public Playlists Grid */}
      <div className="bg-darkCard border border-darkBorder rounded-3xl p-6 shadow-lg">
        <h3 className="text-lg font-bold mb-4">
          {isOwn ? 'Your Public Playlists' : 'Public Playlists'}
        </h3>
        
        {playlists.length === 0 ? (
          <p className="text-xs text-textSecondary italic py-4">No public playlists found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {playlists.map(pl => (
              <Link
                key={pl.id}
                to="/playlists"
                className="flex items-center gap-4 p-3 rounded-2xl bg-darkBg border border-darkBorder hover:border-textSecondary transition duration-200"
              >
                <img 
                  src={pl.cover_image_url || 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=150'} 
                  alt={pl.name}
                  className="w-12 h-12 object-cover rounded-xl border border-darkBorder shadow"
                />
                <div className="truncate">
                  <h4 className="font-bold text-xs text-textPrimary truncate">{pl.name}</h4>
                  <p className="text-[10px] text-textSecondary mt-0.5 truncate">{pl.description || 'Custom playlist'}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
export default UserProfile;
