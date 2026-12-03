import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || '';

console.log('Testing Supabase connection to:', supabaseUrl);

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function test() {
  const { data: songs, error: songErr } = await supabase.from('songs').select('*').limit(5);
  console.log('Songs count/error:', songErr ? songErr.message : `Success count: ${songs?.length}`);
  if (songs) console.log('Sample song:', songs[0]);
  
  const { data: profiles, error: profErr } = await supabase.from('profiles').select('*').limit(5);
  console.log('Profiles count/error:', profErr ? profErr.message : `Success count: ${profiles?.length}`);

  const { data: artists, error: artErr } = await supabase.from('artists').select('*').limit(5);
  console.log('Artists count/error:', artErr ? artErr.message : `Success count: ${artists?.length}`);

  const { data: blends, error: blendErr } = await supabase.from('blends').select('*').limit(5);
  console.log('Blends count/error:', blendErr ? blendErr.message : `Success count: ${blends?.length}`);
}

test();
