import { supabase } from '../lib/supabaseClient';
import { Song } from '../types';

/**
 * Checks if a song from iTunes search exists in the Supabase database.
 * If not, it automatically inserts the artist (if new) and the song into the database,
 * making it a permanent part of the catalog so it can be favorited, added to playlists, or blended.
 */
export async function syncItunesSongToDatabase(song: Song): Promise<Song> {
  // If the ID is already a standard UUID (not starting with 'itunes-'), it already exists
  if (song.id && !song.id.startsWith('itunes-')) {
    return song;
  }

  const previewUrl = song.external_url;
  if (!previewUrl) {
    throw new Error("Cannot sync a song without an audio streaming preview URL.");
  }

  try {
    // 1. Check if the song already exists by matching external_url
    const { data: existingSong, error: songCheckErr } = await supabase
      .from('songs')
      .select('*, artists(*)')
      .eq('external_url', previewUrl)
      .maybeSingle();

    if (songCheckErr) throw songCheckErr;
    if (existingSong) {
      return existingSong as unknown as Song;
    }

    // 2. Artist check/creation
    const artistName = song.artists?.name || 'Unknown Artist';
    const { data: existingArtist, error: artistCheckErr } = await supabase
      .from('artists')
      .select('*')
      .eq('name', artistName)
      .maybeSingle();

    if (artistCheckErr) throw artistCheckErr;

    let artistId = '';
    if (existingArtist) {
      artistId = existingArtist.id;
    } else {
      // Create artist
      const { data: newArtist, error: artistCreateErr } = await supabase
        .from('artists')
        .insert({
          name: artistName,
          image_url: song.album_image_url || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=200',
          bio: 'Global iTunes Library Catalog Artist',
        })
        .select()
        .single();

      if (artistCreateErr) throw artistCreateErr;
      artistId = newArtist.id;
    }

    // 3. Insert the Song
    const { data: newSong, error: songInsertErr } = await supabase
      .from('songs')
      .insert({
        title: song.title,
        artist_id: artistId,
        album_name: song.album_name,
        album_image_url: song.album_image_url,
        release_year: song.release_year || new Date().getFullYear(),
        genre: song.genre || 'Pop',
        mood: song.mood || 'Chill',
        external_url: previewUrl,
      })
      .select('*, artists(*)')
      .single();

    if (songInsertErr) throw songInsertErr;

    console.log(`Synced song "${song.title}" by "${artistName}" to database successfully!`);
    return newSong as unknown as Song;

  } catch (err: any) {
    console.warn("iTunes sync warning (returning original song for playback):", err.message);
    // On failure, return the original song object so playback continues uninterrupted
    return song;
  }
}

