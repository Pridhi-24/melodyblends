import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || '';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testLiveFlow() {
  console.log('Testing live auth and database operations on Supabase...');

  // 1. Fetch catalog tables
  const { data: genres, error: gErr } = await supabase.from('genres').select('*');
  console.log('Genres in Supabase:', genres?.length || 0, gErr ? gErr.message : '');

  const { data: moods, error: mErr } = await supabase.from('moods').select('*');
  console.log('Moods in Supabase:', moods?.length || 0, mErr ? mErr.message : '');

  // 2. Test inserting a test song to database
  const { data: artist, error: aErr } = await supabase.from('artists').upsert(
    { name: 'Live Supabase Test Artist', bio: 'Created during live verification' },
    { onConflict: 'name' }
  ).select().single();

  if (artist) {
    console.log('Successfully created/retrieved artist in cloud Supabase:', artist.name, artist.id);

    const { data: song, error: sErr } = await supabase.from('songs').insert({
      title: 'Live Connection Test Song',
      artist_id: artist.id,
      album_name: 'Test Album',
      release_year: 2026,
      genre: 'Bollywood',
      mood: 'Chill',
      external_url: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/bf/1d/a3/bf1da3c0-3023-e18e-49b9-62aa53ec1ef1/mzaf_10332890525287612711.plus.aac.p.m4a'
    }).select().single();

    if (song) {
      console.log('Successfully inserted live song to Supabase DB:', song.title, song.id);
    } else {
      console.log('Song insertion error:', sErr?.message);
    }
  } else {
    console.log('Artist insertion error:', aErr?.message);
  }
}

testLiveFlow();
