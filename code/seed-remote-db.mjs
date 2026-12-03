import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || '';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function seed() {
  console.log('Seeding initial artists and songs to cloud Supabase database...');

  const artistsData = [
    { name: 'Arijit Singh', image_url: 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg', bio: 'Soulful playback singer and music composer from India.' },
    { name: 'Diljit Dosanjh', image_url: 'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg', bio: 'Global Punjabi sensation, actor, and singer.' },
    { name: 'AP Dhillon', image_url: 'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg', bio: 'Indie Punjabi hip-hop artist and record producer.' },
    { name: 'A. R. Rahman', image_url: 'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a8/92/ca/a892ca65-89ae-7ce3-ce08-e5aef83cfd11/00602527009230.rgb.jpg/500x500bb.jpg', bio: 'Academy Award-winning composer, musician and producer.' },
    { name: 'Shreya Ghoshal', image_url: 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/500x500bb.jpg', bio: 'Renowned Indian vocalist with versatile multilingual discography.' }
  ];

  for (const art of artistsData) {
    const { data: existing } = await supabase.from('artists').select('*').eq('name', art.name).maybeSingle();
    let artistId = existing?.id;
    if (!existing) {
      const { data: created, error } = await supabase.from('artists').insert(art).select().single();
      if (error) console.error('Artist insert error:', error.message);
      else artistId = created?.id;
    }

    if (artistId && art.name === 'Arijit Singh') {
      await supabase.from('songs').insert([
        {
          title: 'Tum Hi Ho',
          artist_id: artistId,
          album_name: 'Aashiqui 2',
          album_image_url: 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg',
          release_year: 2013,
          genre: 'Bollywood',
          mood: 'Romantic',
          external_url: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/bf/1d/a3/bf1da3c0-3023-e18e-49b9-62aa53ec1ef1/mzaf_10332890525287612711.plus.aac.p.m4a'
        },
        {
          title: 'Kesariya',
          artist_id: artistId,
          album_name: 'Brahmastra',
          album_image_url: 'https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/3d/c7/43/3dc74387-e7f4-2342-397c-4cf2037c69a5/8902894623223_cover.jpg/500x500bb.jpg',
          release_year: 2022,
          genre: 'Bollywood',
          mood: 'Romantic',
          external_url: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview112/v4/05/27/1a/05271a53-f725-78ff-3893-6a9b40742f1b/mzaf_17208154562095941655.plus.aac.p.m4a'
        }
      ]);
    }
  }

  console.log('Seed completed successfully!');
}

seed();
