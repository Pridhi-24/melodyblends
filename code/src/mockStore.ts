import { Profile, Artist, Song, UserPreferences, ListeningStreak, Playlist, PlaylistSong, Blend, BlendMember, BlendSong, ListeningHistory, UserFavouriteSong, UserFavouriteArtist } from '../types';
import { fullCatalogArtists, fullCatalogSongs } from './catalogData';
import { communityUsers, curatedBlends } from './blendCommunityData';

const STORAGE_KEY_PREFIX = 'melodyblend_mock_v5_';

function loadFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const data = localStorage.getItem(STORAGE_KEY_PREFIX + key);
    return data ? JSON.parse(data) : defaultValue;
  } catch (e) {
    return defaultValue;
  }
}

function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(STORAGE_KEY_PREFIX + key, JSON.stringify(value));
  } catch (e) {
    console.error('Failed to save to localStorage:', e);
  }
}

// Convert 56 community users to Profiles
const communityProfiles: Profile[] = communityUsers.map(u => ({
  id: u.id,
  username: u.username,
  display_name: u.name,
  avatar_url: u.avatar,
  bio: u.bio,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
}));

// Default Current User Profile (Prashant)
const defaultProfiles: Profile[] = [
  {
    id: 'user-demo-id',
    username: 'melodyblend_team',
    display_name: 'MelodyBlend Team (P³H)',
    avatar_url: 'https://api.dicebear.com/7.x/adventurer/svg?seed=TeamP3H',
    bio: 'Music producer & taste blending enthusiast • Team P³H (Prashant, Pranav, Pridhi, Hazel)',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  ...communityProfiles
];

const defaultPreferences: UserPreferences[] = [
  {
    id: 'pref-demo',
    user_id: 'user-demo-id',
    preferred_genres: ['Bollywood', 'Punjabi', 'Lo-Fi', 'Pop', 'EDM'],
    preferred_moods: ['Romantic', 'Chill', 'Party', 'Acoustic'],
    preferred_eras: ['2020s', '2010s', '2000s'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
];

const defaultStreaks: ListeningStreak[] = [
  {
    id: 'streak-demo',
    user_id: 'user-demo-id',
    current_streak: 7,
    longest_streak: 15,
    last_listened_date: new Date().toISOString().split('T')[0],
    updated_at: new Date().toISOString(),
  }
];

const defaultPlaylists: Playlist[] = [
  {
    id: 'pl-chill-vibes',
    user_id: 'user-demo-id',
    name: 'Bollywood & Punjabi Top Hits',
    description: 'Soulful acoustic, romantic, and energetic favorites.',
    cover_image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400',
    is_public: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
];

const defaultPlaylistSongs: PlaylistSong[] = [
  { id: 'ps-1', playlist_id: 'pl-chill-vibes', song_id: fullCatalogSongs[0]?.id || 'song-1', position: 1 },
  { id: 'ps-2', playlist_id: 'pl-chill-vibes', song_id: fullCatalogSongs[1]?.id || 'song-2', position: 2 }
];

// Convert 24 curated blends to default blends
const defaultBlends: Blend[] = curatedBlends.map(b => ({
  id: b.id,
  creator_id: b.userA.id,
  name: b.name,
  invite_code: b.code,
  compatibility_score: b.score,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
}));

// Build default blend members for all 24 blends
const defaultBlendMembers: BlendMember[] = [];
curatedBlends.forEach(b => {
  defaultBlendMembers.push({
    id: `bm-${b.id}-a`,
    blend_id: b.id,
    user_id: b.userA.id,
    joined_at: new Date().toISOString()
  });
  defaultBlendMembers.push({
    id: `bm-${b.id}-b`,
    blend_id: b.id,
    user_id: b.userB.id,
    joined_at: new Date().toISOString()
  });
  // Also add current user as member to the top blend (Prashant & Pranav) so it shows in dashboard
  if (b.id === 'blend-prashant-pranav' || b.id === 'blend-hazel-pridhi' || b.id === 'blend-aarav-pranav') {
    defaultBlendMembers.push({
      id: `bm-${b.id}-demo`,
      blend_id: b.id,
      user_id: 'user-demo-id',
      joined_at: new Date().toISOString()
    });
  }
});

// Build default blend songs
const defaultBlendSongs: BlendSong[] = [];
curatedBlends.forEach(b => {
  b.songs.forEach(s => {
    defaultBlendSongs.push({
      id: s.id,
      blend_id: s.blend_id,
      song_id: s.song_id,
      source: s.source,
      score: s.score,
      created_at: s.created_at
    });
  });
});

class MockStore {
  profiles: Profile[] = loadFromStorage('profiles', defaultProfiles);
  artists: Artist[] = loadFromStorage('artists', fullCatalogArtists);
  songs: Song[] = loadFromStorage('songs', fullCatalogSongs);
  preferences: UserPreferences[] = loadFromStorage('preferences', defaultPreferences);
  streaks: ListeningStreak[] = loadFromStorage('streaks', defaultStreaks);
  playlists: Playlist[] = loadFromStorage('playlists', defaultPlaylists);
  playlistSongs: PlaylistSong[] = loadFromStorage('playlist_songs', defaultPlaylistSongs);
  blends: Blend[] = loadFromStorage('blends', defaultBlends);
  blendMembers: BlendMember[] = loadFromStorage('blend_members', defaultBlendMembers);
  blendSongs: BlendSong[] = loadFromStorage('blend_songs', defaultBlendSongs);
  history: ListeningHistory[] = loadFromStorage('history', []);
  favourites: UserFavouriteSong[] = loadFromStorage('favourites', []);
  favouriteArtists: UserFavouriteArtist[] = loadFromStorage('fav_artists', []);

  currentUser: { id: string; email?: string } | null = loadFromStorage('current_user', {
    id: 'user-demo-id',
    email: 'demo@melodyblend.com'
  });

  save(table: string) {
    switch (table) {
      case 'profiles': saveToStorage('profiles', this.profiles); break;
      case 'artists': saveToStorage('artists', this.artists); break;
      case 'songs': saveToStorage('songs', this.songs); break;
      case 'preferences': saveToStorage('preferences', this.preferences); break;
      case 'streaks': saveToStorage('streaks', this.streaks); break;
      case 'playlists': saveToStorage('playlists', this.playlists); break;
      case 'playlist_songs': saveToStorage('playlist_songs', this.playlistSongs); break;
      case 'blends': saveToStorage('blends', this.blends); break;
      case 'blend_members': saveToStorage('blend_members', this.blendMembers); break;
      case 'blend_songs': saveToStorage('blend_songs', this.blendSongs); break;
      case 'history': saveToStorage('history', this.history); break;
      case 'favourites': saveToStorage('favourites', this.favourites); break;
      case 'fav_artists': saveToStorage('fav_artists', this.favouriteArtists); break;
    }
  }

  setCurrentUser(user: { id: string; email?: string } | any | null) {
    this.currentUser = user;
    saveToStorage('current_user', user);
  }
}

export const mockStore = new MockStore();
