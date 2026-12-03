-- ========================================================
-- MELODYBLEND DATABASE SCHEMA & SEED DATA
-- Run this script in the Supabase SQL Editor
-- ========================================================

-- Disable constraints temporarily to make table dropping safe if re-running
DROP TABLE IF EXISTS public.song_snaps CASCADE;
DROP TABLE IF EXISTS public.friendships CASCADE;
DROP TABLE IF EXISTS public.listening_streaks CASCADE;
DROP TABLE IF EXISTS public.blend_songs CASCADE;
DROP TABLE IF EXISTS public.blend_members CASCADE;
DROP TABLE IF EXISTS public.blends CASCADE;
DROP TABLE IF EXISTS public.playlist_songs CASCADE;
DROP TABLE IF EXISTS public.playlists CASCADE;
DROP TABLE IF EXISTS public.listening_history CASCADE;
DROP TABLE IF EXISTS public.user_preferences CASCADE;
DROP TABLE IF EXISTS public.user_favourite_artists CASCADE;
DROP TABLE IF EXISTS public.user_favourite_songs CASCADE;
DROP TABLE IF EXISTS public.moods CASCADE;
DROP TABLE IF EXISTS public.genres CASCADE;
DROP TABLE IF EXISTS public.songs CASCADE;
DROP TABLE IF EXISTS public.artists CASCADE;
DROP TABLE IF EXISTS public.profiles CASCADE;

-- 1. PROFILES TABLE (Linked to auth.users)
CREATE TABLE public.profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    display_name VARCHAR(100),
    avatar_url TEXT,
    bio TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    CONSTRAINT chk_username_length CHECK (char_length(username) >= 3)
);

-- 2. ARTISTS TABLE
CREATE TABLE public.artists (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(255) UNIQUE NOT NULL,
    image_url TEXT,
    bio TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 3. SONGS TABLE
CREATE TABLE public.songs (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    artist_id UUID REFERENCES public.artists(id) ON DELETE CASCADE NOT NULL,
    album_name VARCHAR(255),
    album_image_url TEXT,
    release_year INTEGER NOT NULL,
    genre VARCHAR(100) NOT NULL,
    mood VARCHAR(100) NOT NULL,
    external_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 4. GENRES TABLE
CREATE TABLE public.genres (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL
);

-- 5. MOODS TABLE
CREATE TABLE public.moods (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL
);

-- 6. USER FAVOURITE SONGS
CREATE TABLE public.user_favourite_songs (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    song_id UUID REFERENCES public.songs(id) ON DELETE CASCADE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    CONSTRAINT unique_user_song UNIQUE (user_id, song_id)
);

-- 7. USER FAVOURITE ARTISTS
CREATE TABLE public.user_favourite_artists (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    artist_id UUID REFERENCES public.artists(id) ON DELETE CASCADE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    CONSTRAINT unique_user_artist UNIQUE (user_id, artist_id)
);

-- 8. USER PREFERENCES
CREATE TABLE public.user_preferences (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL UNIQUE,
    preferred_genres TEXT[] NOT NULL,
    preferred_moods TEXT[] NOT NULL,
    preferred_eras TEXT[] NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 9. LISTENING HISTORY
CREATE TABLE public.listening_history (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    song_id UUID REFERENCES public.songs(id) ON DELETE CASCADE NOT NULL,
    listened_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 10. PLAYLISTS
CREATE TABLE public.playlists (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    cover_image_url TEXT,
    is_public BOOLEAN DEFAULT true NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 11. PLAYLIST SONGS
CREATE TABLE public.playlist_songs (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    playlist_id UUID REFERENCES public.playlists(id) ON DELETE CASCADE NOT NULL,
    song_id UUID REFERENCES public.songs(id) ON DELETE CASCADE NOT NULL,
    position INTEGER NOT NULL,
    CONSTRAINT unique_playlist_song UNIQUE (playlist_id, song_id)
);

-- 12. BLENDS
CREATE TABLE public.blends (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    creator_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    name VARCHAR(255) NOT NULL,
    invite_code VARCHAR(12) UNIQUE NOT NULL,
    compatibility_score INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 13. BLEND MEMBERS
CREATE TABLE public.blend_members (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    blend_id UUID REFERENCES public.blends(id) ON DELETE CASCADE NOT NULL,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    CONSTRAINT unique_blend_member UNIQUE (blend_id, user_id)
);

-- 14. BLEND SONGS
CREATE TABLE public.blend_songs (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    blend_id UUID REFERENCES public.blends(id) ON DELETE CASCADE NOT NULL,
    song_id UUID REFERENCES public.songs(id) ON DELETE CASCADE NOT NULL,
    source VARCHAR(50) NOT NULL, -- 'both_like', 'user_a', 'user_b', 'recommendation'
    score INTEGER NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 15. LISTENING STREAKS
CREATE TABLE public.listening_streaks (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL UNIQUE,
    current_streak INTEGER DEFAULT 0 NOT NULL,
    longest_streak INTEGER DEFAULT 0 NOT NULL,
    last_listened_date DATE,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 16. FRIENDSHIPS (Extended ERD feature)
CREATE TABLE public.friendships (
    friendship_id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id_1 UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    user_id_2 UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    status VARCHAR(50) DEFAULT 'pending' NOT NULL, -- 'pending', 'accepted', 'blocked'
    current_streak INTEGER DEFAULT 0,
    last_snap_date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    CONSTRAINT unique_friend_combination UNIQUE (user_id_1, user_id_2),
    CONSTRAINT chk_friend_order CHECK (user_id_1 < user_id_2)
);

-- 17. SONG SNAPS (Extended ERD feature)
CREATE TABLE public.song_snaps (
    snap_id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    sender_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    receiver_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    friendship_id UUID REFERENCES public.friendships(friendship_id) ON DELETE CASCADE NOT NULL,
    song_id UUID REFERENCES public.songs(id) ON DELETE CASCADE NOT NULL,
    image_url TEXT,
    sent_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ========================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ========================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.artists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.songs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.genres ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.moods ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_favourite_songs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_favourite_artists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.listening_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.playlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.playlist_songs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blends ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blend_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blend_songs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.listening_streaks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.friendships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.song_snaps ENABLE ROW LEVEL SECURITY;

-- Profiles Policies
CREATE POLICY "Allow public read access to profiles" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Allow user to update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Allow user to insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- Catalog Tables Policies (Artists, Songs, Genres, Moods)
CREATE POLICY "Allow public read access to artists" ON public.artists FOR SELECT USING (true);
CREATE POLICY "Allow public read access to songs" ON public.songs FOR SELECT USING (true);
CREATE POLICY "Allow public read access to genres" ON public.genres FOR SELECT USING (true);
CREATE POLICY "Allow public read access to moods" ON public.moods FOR SELECT USING (true);

-- Allow public insertion to catalog for seamless seeding and iTunes sync
CREATE POLICY "Allow public modify artists" ON public.artists FOR ALL USING (true);
CREATE POLICY "Allow public modify songs" ON public.songs FOR ALL USING (true);
CREATE POLICY "Allow public modify genres" ON public.genres FOR ALL USING (true);
CREATE POLICY "Allow public modify moods" ON public.moods FOR ALL USING (true);

-- User Favorites Policies
CREATE POLICY "Allow users to manage own song favorites" ON public.user_favourite_songs FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Allow users to manage own artist favorites" ON public.user_favourite_artists FOR ALL USING (auth.uid() = user_id);

-- User Preferences Policies
CREATE POLICY "Allow users to manage own preferences" ON public.user_preferences FOR ALL USING (auth.uid() = user_id);

-- Listening History Policies
CREATE POLICY "Allow users to manage own listening history" ON public.listening_history FOR ALL USING (auth.uid() = user_id);

-- Playlists Policies
CREATE POLICY "Allow read access to public/own playlists" ON public.playlists FOR SELECT USING (is_public = true OR auth.uid() = user_id);
CREATE POLICY "Allow users to manage own playlists" ON public.playlists FOR ALL USING (auth.uid() = user_id);

-- Playlist Songs Policies
CREATE POLICY "Allow read access to playlist songs" ON public.playlist_songs FOR SELECT USING (true);
CREATE POLICY "Allow playlist owners to manage songs" ON public.playlist_songs FOR ALL USING (
    EXISTS (
        SELECT 1 FROM public.playlists 
        WHERE playlists.id = playlist_id AND playlists.user_id = auth.uid()
    )
);

-- Blends Policies
CREATE POLICY "Allow members or creator to view blend" ON public.blends FOR SELECT USING (
    auth.uid() = creator_id OR 
    EXISTS (
        SELECT 1 FROM public.blend_members 
        WHERE blend_members.blend_id = id AND blend_members.user_id = auth.uid()
    )
);
CREATE POLICY "Allow authenticated users to create blends" ON public.blends FOR INSERT WITH CHECK (auth.uid() = creator_id);
CREATE POLICY "Allow creator/members to update blends" ON public.blends FOR UPDATE USING (
    auth.uid() = creator_id OR 
    EXISTS (
        SELECT 1 FROM public.blend_members 
        WHERE blend_members.blend_id = id AND blend_members.user_id = auth.uid()
    )
);

-- Blend Members Policies
CREATE POLICY "Allow read access to blend members" ON public.blend_members FOR SELECT USING (true);
CREATE POLICY "Allow user to join blend" ON public.blend_members FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Allow members to leave/delete" ON public.blend_members FOR DELETE USING (auth.uid() = user_id);

-- Blend Songs Policies
CREATE POLICY "Allow read access to blend songs" ON public.blend_songs FOR SELECT USING (true);
CREATE POLICY "Allow members to populate blend songs" ON public.blend_songs FOR ALL USING (
    EXISTS (
        SELECT 1 FROM public.blend_members 
        WHERE blend_members.blend_id = blend_id AND blend_members.user_id = auth.uid()
    )
);

-- Streaks Policies
CREATE POLICY "Allow users to manage own streak" ON public.listening_streaks FOR ALL USING (auth.uid() = user_id);

-- Friendships Policies
CREATE POLICY "Allow users to view own friendships" ON public.friendships FOR SELECT USING (auth.uid() = user_id_1 OR auth.uid() = user_id_2);
CREATE POLICY "Allow users to manage own friendships" ON public.friendships FOR ALL USING (auth.uid() = user_id_1 OR auth.uid() = user_id_2);

-- Song Snaps Policies
CREATE POLICY "Allow users to manage own song snaps" ON public.song_snaps FOR ALL USING (auth.uid() = sender_id OR auth.uid() = receiver_id);

-- ========================================================
-- INDEXES FOR PERFORMANCE OPTIMIZATION
-- ========================================================

CREATE INDEX IF NOT EXISTS idx_profiles_username ON public.profiles(username);
CREATE INDEX IF NOT EXISTS idx_songs_search ON public.songs(title, genre, mood);
CREATE INDEX IF NOT EXISTS idx_songs_artist_id ON public.songs(artist_id);
CREATE INDEX IF NOT EXISTS idx_playlists_user ON public.playlists(user_id);
CREATE INDEX IF NOT EXISTS idx_playlist_songs_playlist ON public.playlist_songs(playlist_id);
CREATE INDEX IF NOT EXISTS idx_listening_history_user ON public.listening_history(user_id);
CREATE INDEX IF NOT EXISTS idx_blend_members_lookup ON public.blend_members(blend_id, user_id);
CREATE INDEX IF NOT EXISTS idx_blends_invite_code ON public.blends(invite_code);
CREATE INDEX IF NOT EXISTS idx_blend_songs_blend ON public.blend_songs(blend_id);
CREATE INDEX IF NOT EXISTS idx_friendships_users ON public.friendships(user_id_1, user_id_2);

-- ========================================================
-- PREFERRED GENRES AND MOODS PRE-POPULATION
-- ========================================================

INSERT INTO public.genres (name) VALUES
('Bollywood'), ('Punjabi'), ('Pop'), ('Hip-Hop'), ('Rock'),
('Indie'), ('R&B'), ('Classical'), ('Electronic'), ('Lo-fi')
ON CONFLICT (name) DO NOTHING;

INSERT INTO public.moods (name) VALUES
('Happy'), ('Chill'), ('Romantic'), ('Energetic'), ('Sad'),
('Focus'), ('Party'), ('Relaxed')
ON CONFLICT (name) DO NOTHING;
