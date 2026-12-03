import { createClient } from '@supabase/supabase-js';
import fs from 'fs';

const supabaseUrl = process.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || '';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function run() {
  console.log('Signing in seeder user to satisfy RLS...');
  const email = 'seeder_admin@melodyblend.com';
  const password = 'SeederPassword123!';

  let sessionUser;
  const { data: signinData, error: signinErr } = await supabase.auth.signInWithPassword({ email, password });
  if (signinErr) {
    const { data: signupData, error: signupErr } = await supabase.auth.signUp({ email, password });
    if (signupErr) {
      console.error('Failed to create seeder account:', signupErr.message);
    } else {
      sessionUser = signupData.user;
    }
  } else {
    sessionUser = signinData.user;
  }

  console.log('Seeder authenticated:', sessionUser?.id || 'anon fallback');

  console.log('Reading seed_data.sql...');
  const content = fs.readFileSync('seed_data.sql', 'utf-8');

  // Extract artists
  const artistRegex = /VALUES\s*\('([^']+)',\s*'([^']+)',\s*'([^']+)'\)/g;
  let match;
  const artists = [];
  while ((match = artistRegex.exec(content)) !== null) {
    artists.push({ name: match[1], image_url: match[2], bio: match[3] });
  }

  console.log(`Parsed ${artists.length} artists from SQL file.`);

  const artistIdMap = {};
  for (let i = 0; i < artists.length; i++) {
    const art = artists[i];
    const { data: existing } = await supabase.from('artists').select('*').eq('name', art.name).maybeSingle();
    if (existing) {
      artistIdMap[`art_${i}`] = existing.id;
    } else {
      const { data: inserted, error } = await supabase.from('artists').insert(art).select().single();
      if (error) {
        console.error(`Failed to insert artist ${art.name}:`, error.message);
      } else if (inserted) {
        artistIdMap[`art_${i}`] = inserted.id;
      }
    }
  }

  console.log('Artist IDs mapped successfully:', Object.keys(artistIdMap).length);

  // Extract songs
  const songRegex = /\('([^']+)',\s*(art_\d+),\s*'([^']*)',\s*'([^']*)',\s*(\d+),\s*'([^']+)',\s*'([^']+)',\s*'([^']*)'\)/g;
  const songsBatch = [];
  while ((match = songRegex.exec(content)) !== null) {
    const artKey = match[2];
    const realArtistId = artistIdMap[artKey];
    if (realArtistId) {
      songsBatch.push({
        title: match[1],
        artist_id: realArtistId,
        album_name: match[3] || 'Single',
        album_image_url: match[4] || null,
        release_year: parseInt(match[5], 10),
        genre: match[6],
        mood: match[7],
        external_url: match[8] || null
      });
    }
  }

  console.log(`Parsed ${songsBatch.length} songs from SQL file.`);

  // Insert in batches of 100
  const BATCH_SIZE = 100;
  for (let i = 0; i < songsBatch.length; i += BATCH_SIZE) {
    const chunk = songsBatch.slice(i, i + BATCH_SIZE);
    const { error } = await supabase.from('songs').insert(chunk);
    if (error) {
      console.error(`Error inserting batch ${i / BATCH_SIZE}:`, error.message);
    } else {
      console.log(`Inserted batch ${i / BATCH_SIZE + 1}/${Math.ceil(songsBatch.length / BATCH_SIZE)} (${chunk.length} songs)`);
    }
  }

  console.log('Seeding process finished!');
}

run();
