export interface Profile {
  id: string;
  username: string;
  display_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  created_at: string;
  updated_at: string;
}

export interface Artist {
  id: string;
  name: string;
  image_url: string | null;
  bio: string | null;
  created_at: string;
}

export interface Song {
  id: string;
  title: string;
  artist_id: string;
  album_name: string | null;
  album_image_url: string | null;
  release_year: number;
  genre: string;
  mood: string;
  external_url: string | null;
  created_at: string;
  artists?: Artist; // Nested joined relation
}

export interface Genre {
  id: string;
  name: string;
}

export interface Mood {
  id: string;
  name: string;
}

export interface UserFavouriteSong {
  id: string;
  user_id: string;
  song_id: string;
  created_at: string;
}

export interface UserFavouriteArtist {
  id: string;
  user_id: string;
  artist_id: string;
  created_at: string;
}

export interface UserPreferences {
  id: string;
  user_id: string;
  preferred_genres: string[];
  preferred_moods: string[];
  preferred_eras: string[];
  created_at: string;
  updated_at: string;
}

export interface ListeningHistory {
  id: string;
  user_id: string;
  song_id: string;
  listened_at: string;
  songs?: Song & { artists?: Artist }; // Nested joined relation
}

export interface Playlist {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  cover_image_url: string | null;
  is_public: boolean;
  created_at: string;
  updated_at: string;
}

export interface PlaylistSong {
  id: string;
  playlist_id: string;
  song_id: string;
  position: number;
}

export interface Blend {
  id: string;
  creator_id: string;
  name: string;
  invite_code: string;
  compatibility_score: number;
  created_at: string;
  updated_at: string;
  profiles?: Profile; // Nested creator relation
}

export interface BlendMember {
  id: string;
  blend_id: string;
  user_id: string;
  joined_at: string;
  profiles?: Profile; // Nested profile relation
}

export interface BlendSong {
  id: string;
  blend_id: string;
  song_id: string;
  source: 'both_like' | 'user_a' | 'user_b' | 'recommendation';
  score: number;
  created_at: string;
  songs?: Song & { artists?: Artist }; // Nested joined relation
}

export interface ListeningStreak {
  id: string;
  user_id: string;
  current_streak: number;
  longest_streak: number;
  last_listened_date: string | null;
  updated_at: string;
}

export interface Friendship {
  friendship_id: string;
  user_id_1: string;
  user_id_2: string;
  status: 'pending' | 'accepted' | 'blocked';
  current_streak: number;
  last_snap_date: string | null;
  created_at: string;
}

export interface SongSnap {
  snap_id: string;
  sender_id: string;
  receiver_id: string;
  friendship_id: string;
  song_id: string;
  image_url: string | null;
  sent_at: string;
}
