import fs from 'fs';

console.log('Building full catalog dataset from seed_data.sql...');

const content = fs.readFileSync('seed_data.sql', 'utf-8');

// Parse artists
const artistRegex = /VALUES\s*\('([^']+)',\s*'([^']+)',\s*'([^']+)'\)\s*RETURNING\s+id\s+INTO\s+(art_\d+);/g;
let match;
const artists = [];
const artistIdMap = {};

while ((match = artistRegex.exec(content)) !== null) {
  const artKey = match[4];
  const artistObj = {
    id: `artist-${artKey}`,
    name: match[1],
    image_url: match[2],
    bio: match[3],
    created_at: new Date().toISOString()
  };
  artists.push(artistObj);
  artistIdMap[artKey] = artistObj;
}

console.log(`Extracted ${artists.length} artists.`);

// Parse songs
const songRegex = /\('([^']+)',\s*(art_\d+),\s*'([^']*)',\s*'([^']*)',\s*(\d+),\s*'([^']+)',\s*'([^']+)',\s*'([^']*)'\)/g;
const songs = [];
let songIdx = 1;

while ((match = songRegex.exec(content)) !== null) {
  const artKey = match[2];
  const artistObj = artistIdMap[artKey];
  const audioUrl = match[8] || 'https://cdn.freesound.org/previews/612/612089_5674468-lq.mp3';

  if (artistObj) {
    songs.push({
      id: `song-${songIdx++}`,
      title: match[1],
      artist_id: artistObj.id,
      album_name: match[3] || 'Single',
      album_image_url: match[4] || artistObj.image_url || 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400',
      release_year: parseInt(match[5], 10) || 2020,
      genre: match[6],
      mood: match[7],
      external_url: audioUrl,
      created_at: new Date().toISOString(),
      artists: artistObj
    });
  }
}

console.log(`Extracted ${songs.length} songs.`);

const tsCode = `import { Artist, Song } from '../types';

export const fullCatalogArtists: Artist[] = ${JSON.stringify(artists, null, 2)};

export const fullCatalogSongs: Song[] = ${JSON.stringify(songs, null, 2)};
`;

fs.writeFileSync('src/lib/catalogData.ts', tsCode);
console.log('Successfully generated src/lib/catalogData.ts with all catalog songs & artists!');
