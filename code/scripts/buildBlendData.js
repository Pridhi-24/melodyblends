import fs from 'fs';
import path from 'path';

// Extract songs from catalogData
const catalogContent = fs.readFileSync(path.join(process.cwd(), 'src/lib/catalogData.ts'), 'utf8');

// Use regex to get the songs
const songsMatch = catalogContent.match(/export const fullCatalogSongs: Song\[\] = (\[[\s\S]*?\]);\s*$/);
if (!songsMatch) {
  console.error('Could not find fullCatalogSongs in catalogData.ts');
  process.exit(1);
}

const songs = JSON.parse(songsMatch[1]);
console.log(`Loaded ${songs.length} catalog songs.`);

// Indian users list (55+ users)
const usersData = [
  { id: 'user-prashant', name: 'Prashant Kumar', username: 'prashant_k', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Prashant', bio: 'Bollywood, Lo-Fi & EDM enthusiast. Music is therapy.', genres: ['Bollywood', 'Lo-Fi', 'EDM', 'Pop'], score: 98, status: 'Listening to Kesariya' },
  { id: 'user-pranav', name: 'Pranav Sharma', username: 'pranav_beats', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Pranav', bio: 'Desi Hip-Hop, Punjabi vibes & synthwave beats.', genres: ['Punjabi', 'Hip-Hop', 'Bollywood', 'Lo-Fi'], score: 96, status: 'Vibing to Lover' },
  { id: 'user-hazel', name: 'Hazel Kaur', username: 'hazel_vibes', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Hazel', bio: 'Indie acoustic, romantic melodies & soulful pop.', genres: ['Indie', 'Acoustic', 'Pop', 'Bollywood'], score: 95, status: 'Listening to Baarishein' },
  { id: 'user-pridhi', name: 'Pridhi Malhotra', username: 'pridhi_music', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Pridhi', bio: 'Coffee, acoustic guitar, & midnight indie discoveries.', genres: ['Indie', 'Acoustic', 'Soul', 'Lo-Fi'], score: 95, status: 'Vibing to Alag Aasmaan' },
  { id: 'user-aarav', name: 'Aarav Mehta', username: 'aarav_tunes', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Aarav', bio: 'Punjabi drill, trap beats, and gym bangers.', genres: ['Punjabi', 'Hip-Hop', 'Trap', 'Bollywood'], score: 96, status: 'Playing With You - AP Dhillon' },
  { id: 'user-lakshay', name: 'Lakshay Jindal', username: 'lakshay_jindal', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Lakshay', bio: 'EDM festival anthems, electronic drops & party hits.', genres: ['EDM', 'Dance', 'Electro-Bhangra', 'Pop'], score: 94, status: 'Dancing to Saturday Saturday' },
  { id: 'user-arnav', name: 'Arnav Verma', username: 'arnav_v', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Arnav', bio: 'Late night rock, classic bollywood & lofi jams.', genres: ['Rock', 'Lo-Fi', 'Bollywood', 'EDM'], score: 93, status: 'Playing Choo Lo' },
  { id: 'user-agrim', name: 'Agrim Gupta', username: 'agrim_gupta', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Agrim', bio: 'Indie rock guitar solos & alternative hindi sounds.', genres: ['Rock', 'Indie', 'Lo-Fi', 'Acoustic'], score: 92, status: 'Listening to Kasoor' },
  
  { id: 'user-rohan', name: 'Rohan Sharma', username: 'rohan_s', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Rohan', bio: '90s kid with 2020s streaming playlists.', genres: ['Bollywood', 'Pop', 'Acoustic'], score: 89, status: 'Playing Tum Hi Ho' },
  { id: 'user-ananya', name: 'Ananya Verma', username: 'ananya_v', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Ananya', bio: 'Curating soundtracks for every mood.', genres: ['Pop', 'Bollywood', 'Indie'], score: 89, status: 'Listening to Chaleya' },
  { id: 'user-kabir', name: 'Kabir Mehta', username: 'kabir_m', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Kabir', bio: 'Underground DHH & hard-hitting bars.', genres: ['Hip-Hop', 'Rap', 'Punjabi'], score: 93, status: 'Vibing to Kohinoor' },
  { id: 'user-ishaan', name: 'Ishaan Roy', username: 'ishaan_r', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Ishaan', bio: 'Bass-heavy tracks & lyrical masterpieces.', genres: ['Hip-Hop', 'Trap', 'Lo-Fi'], score: 93, status: 'Playing Mirchi' },
  { id: 'user-diya', name: 'Diya Patel', username: 'diya_p', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Diya', bio: '2000s Bollywood nostalgist & melody lover.', genres: ['Bollywood', 'Romantic', 'Dance'], score: 97, status: 'Listening to Aankhon Mein Teri' },
  { id: 'user-riya', name: 'Riya Sen', username: 'riya_s', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Riya', bio: 'Bollywood dance routines & upbeat energy.', genres: ['Bollywood', 'Dance', 'Pop'], score: 97, status: 'Playing Mauja Hi Mauja' },
  { id: 'user-aditya', name: 'Aditya Rao', username: 'aditya_r', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Aditya', bio: 'Sufi, semi-classical, and acoustic warmth.', genres: ['Sufi', 'Acoustic', 'Bollywood'], score: 88, status: 'Listening to Kun Faya Kun' },
  { id: 'user-tanvi', name: 'Tanvi Joshi', username: 'tanvi_j', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Tanvi', bio: 'Evening chai playlists and unplugged sessions.', genres: ['Acoustic', 'Indie', 'Sufi'], score: 88, status: 'Playing Khairiyat' },
  { id: 'user-vivaan', name: 'Vivaan Kapoor', username: 'vivaan_k', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Vivaan', bio: 'Coke Studio collector and Pakistani pop listener.', genres: ['Indie', 'Folk', 'Fusion'], score: 90, status: 'Listening to Pasoori' },
  { id: 'user-meera', name: 'Meera Nair', username: 'meera_n', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Meera', bio: 'Exploring cross-genre indie sounds & live jams.', genres: ['Indie', 'Pop', 'Acoustic'], score: 90, status: 'Listening to Cold/mess' },
  { id: 'user-shreyas', name: 'Shreyas Iyer', username: 'shreyas_i', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Shreyas', bio: 'Rock, fusion instruments, and high bpm beats.', genres: ['Rock', 'Fusion', 'Electronic'], score: 87, status: 'Playing Dil Chahta Hai' },
  { id: 'user-devika', name: 'Devika Menon', username: 'devika_m', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Devika', bio: 'Melodies from Kerala to Mumbai.', genres: ['Fusion', 'Indie', 'Bollywood'], score: 87, status: 'Listening to Jiya Jale' },
  { id: 'user-aryan', name: 'Aryan Khanna', username: 'aryan_k', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Aryan', bio: 'Weekend party DJ and house music connoisseur.', genres: ['Dance', 'EDM', 'Punjabi'], score: 95, status: 'Playing Kala Chashma' },
  { id: 'user-neha', name: 'Neha Gupta', username: 'neha_g', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Neha', bio: 'Bollywood bangers and cardio motivation tracks.', genres: ['Bollywood', 'Dance', 'Pop'], score: 95, status: 'Playing London Thumakda' },
  { id: 'user-siddharth', name: 'Siddharth Malhotra', username: 'sid_m', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=SidM', bio: 'Road trip soundtracks & breezy acoustic pop.', genres: ['Pop', 'Bollywood', 'Lo-Fi'], score: 92, status: 'Playing Raataan Lambiyan' },
  { id: 'user-sneha', name: 'Sneha Reddy', username: 'sneha_r', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Sneha', bio: 'Sunset drives & dreamy lo-fi acoustics.', genres: ['Lo-Fi', 'Pop', 'Indie'], score: 92, status: 'Listening to Ranjha' },
  { id: 'user-karan', name: 'Karan Joshi', username: 'karan_j', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Karan', bio: 'Punjabi drill beats and energetic hip-hop flows.', genres: ['Punjabi', 'Hip-Hop', 'Trap'], score: 94, status: 'Playing Softly' },
  { id: 'user-priya', name: 'Priya Nair', username: 'priya_n', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Priya', bio: 'Desi urban rhythm & bass heavy tracks.', genres: ['Punjabi', 'Hip-Hop', 'Pop'], score: 94, status: 'Listening to 52 Bars' },
  { id: 'user-varun', name: 'Varun Dhawan', username: 'varun_d', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Varun', bio: 'Pure commercial Bollywood party bangers.', genres: ['Bollywood', 'Dance', 'Party'], score: 96, status: 'Playing First Class' },
  { id: 'user-tara', name: 'Tara Kapoor', username: 'tara_k', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Tara', bio: 'Upbeat pop, glittery vocals & festival anthems.', genres: ['Bollywood', 'Pop', 'Dance'], score: 96, status: 'Dancing to Kar Gayi Chull' },
  { id: 'user-nikhil', name: 'Nikhil Chopra', username: 'nikhil_c', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Nikhil', bio: 'Heartfelt ghazals, melancholic chords & soul.', genres: ['Ghazal', 'Romantic', 'Bollywood'], score: 91, status: 'Listening to Agar Tum Saath Ho' },
  { id: 'user-pooja', name: 'Pooja Hegde', username: 'pooja_h', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Pooja', bio: 'Monsoon rainfall and acoustic serenades.', genres: ['Romantic', 'Acoustic', 'Bollywood'], score: 91, status: 'Playing Shayad' },
  { id: 'user-harsh', name: 'Harsh Vardhan', username: 'harsh_v', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Harsh', bio: 'Synthwave neon rhythms & electro retro sounds.', genres: ['Electronic', 'Synthwave', 'EDM'], score: 89, status: 'Listening to Midnight City' },
  { id: 'user-ritika', name: 'Ritika Sen', username: 'ritika_s', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Ritika', bio: 'Dream pop, atmospheric vocals & lofi chills.', genres: ['Indie', 'Lo-Fi', 'Pop'], score: 89, status: 'Listening to Kasoor' },
  { id: 'user-kunal', name: 'Kunal Rajput', username: 'kunal_r', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Kunal', bio: 'Punjabi folk mixed with modern bass drops.', genres: ['Punjabi', 'Folk', 'Dance'], score: 93, status: 'Playing Excuses' },
  { id: 'user-simran', name: 'Simran Sandhu', username: 'simran_s', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Simran', bio: 'Bhangra beats, dhol grooves & viral hooks.', genres: ['Punjabi', 'Dance', 'Pop'], score: 93, status: 'Listening to Insane' },
  { id: 'user-manav', name: 'Manav Seth', username: 'manav_s', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Manav', bio: 'Heavy lifting motivation & intense gym beats.', genres: ['Hip-Hop', 'Trap', 'Rock'], score: 90, status: 'Playing No Love' },
  { id: 'user-gaurav', name: 'Gaurav Tiwari', username: 'gaurav_t', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Gaurav', bio: 'PR breaker songs, hype hip-hop & bass boost.', genres: ['Hip-Hop', 'Rock', 'EDM'], score: 90, status: 'Playing Bandana' },
  { id: 'user-jaspreet', name: 'Jaspreet Kaur', username: 'jaspreet_k', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Jaspreet', bio: 'Sweet romantic duets and unplugged covers.', genres: ['Romantic', 'Acoustic', 'Bollywood'], score: 97, status: 'Listening to Pehla Pyaar' },
  { id: 'user-armaan', name: 'Armaan Malik', username: 'armaan_m', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Armaan', bio: 'Soulful acoustic guitars & midnight serenades.', genres: ['Romantic', 'Pop', 'Acoustic'], score: 97, status: 'Playing Main Hoon Hero Tera' },
  { id: 'user-reyansh', name: 'Reyansh Singhania', username: 'reyansh_s', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Reyansh', bio: '2 AM study beats & chillhop instrumentals.', genres: ['Lo-Fi', 'Chill', 'Acoustic'], score: 88, status: 'Listening to Lofi Study Beats' },
  { id: 'user-avani', name: 'Avani Desai', username: 'avani_d', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Avani', bio: 'Rainy window vibes & acoustic piano tunes.', genres: ['Lo-Fi', 'Indie', 'Acoustic'], score: 88, status: 'Listening to Baarishein Lofi' },
  { id: 'user-yash', name: 'Yash Mehra', username: 'yash_m', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Yash', bio: 'Kishore Kumar & RD Burman enthusiast.', genres: ['Retro', 'Bollywood', 'Classic'], score: 95, status: 'Playing Mere Sapnon Ki Rani' },
  { id: 'user-bhavna', name: 'Bhavna Bhatia', username: 'bhavna_b', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Bhavna', bio: 'Lata Mangeshkar & Mohammad Rafi vintage vinyl.', genres: ['Retro', 'Bollywood', 'Classic'], score: 95, status: 'Listening to Lag Jaa Gale' },
  { id: 'user-tanishq', name: 'Tanishq Chawla', username: 'tanishq_c', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Tanishq', bio: 'Coffee house acoustic jams and fingerstyle.', genres: ['Acoustic', 'Indie', 'Folk'], score: 92, status: 'Playing Gul' },
  { id: 'user-pallavi', name: 'Pallavi Deshmukh', username: 'pallavi_d', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Pallavi', bio: 'Warm melodies, acoustic chords & soothing vocals.', genres: ['Acoustic', 'Indie', 'Bollywood'], score: 92, status: 'Listening to Riha' },
  { id: 'user-sameer', name: 'Sameer Kulkarni', username: 'sameer_k', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Sameer', bio: 'Indie rock bands & live concert tapes.', genres: ['Rock', 'Indie', 'Alternative'], score: 86, status: 'Playing Aaoge Tum Kabhi' },
  { id: 'user-kriti', name: 'Kriti Sanon', username: 'kriti_s', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Kriti', bio: 'Groovy Bollywood rhythms and pop remixes.', genres: ['Bollywood', 'Pop', 'Dance'], score: 94, status: 'Playing Param Sundari' },
  { id: 'user-raghav', name: 'Raghav Juyal', username: 'raghav_j', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Raghav', bio: 'Hip-hop cyphers, funk beats & freestyle rhythms.', genres: ['Hip-Hop', 'Funk', 'Dance'], score: 91, status: 'Vibing to Machayenge' },
  { id: 'user-mahira', name: 'Mahira Khan', username: 'mahira_k', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Mahira', bio: 'Soulful poetry, semi-classical & ghazal blends.', genres: ['Sufi', 'Ghazal', 'Acoustic'], score: 93, status: 'Listening to Afreen Afreen' },
  { id: 'user-vihaan', name: 'Vihaan Goel', username: 'vihaan_g', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Vihaan', bio: 'Modern electropop and futuristic beat production.', genres: ['Pop', 'Electronic', 'Lo-Fi'], score: 87, status: 'Listening to Starboy' },
  { id: 'user-samarjeet', name: 'Samarjeet Singh', username: 'samar_s', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Samar', bio: 'Punjabi lyrical hip-hop and rustic melodies.', genres: ['Punjabi', 'Hip-Hop', 'Folk'], score: 95, status: 'Playing G.O.A.T.' },
  { id: 'user-dhruv', name: 'Dhruv Rathee', username: 'dhruv_r', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Dhruv', bio: 'Podcasts by day, ambient synth & rock by night.', genres: ['Rock', 'Ambient', 'Indie'], score: 84, status: 'Listening to Fix You' },
  { id: 'user-trisha', name: 'Trisha Krishnan', username: 'trisha_k', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Trisha', bio: 'A. R. Rahman classics & melody king tunes.', genres: ['Bollywood', 'South Fusion', 'Melody'], score: 96, status: 'Playing Jai Ho' },
  { id: 'user-alok', name: 'Alok Nath', username: 'alok_n', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Alok', bio: 'Devotional, classical ragas & calming santoor.', genres: ['Classical', 'Spiritual', 'Sufi'], score: 79, status: 'Listening to Hanuman Chalisa' },
  { id: 'user-natasha', name: 'Natasha Poonawalla', username: 'natasha_p', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Natasha', bio: 'Global EDM, runway beats & pop divas.', genres: ['EDM', 'Pop', 'Dance'], score: 88, status: 'Listening to Levitating' },
  { id: 'user-chirag', name: 'Chirag Singhal', username: 'chirag_s', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Chirag', bio: 'Tech coder coding to drum and bass & chillstep.', genres: ['Electronic', 'DnB', 'Lo-Fi'], score: 85, status: 'Playing Synthwave Mix' },
  { id: 'user-aditi', name: 'Aditi Rao Hydari', username: 'aditi_r', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Aditi', bio: 'Royal ghazals, delicate strings & sufi transcendence.', genres: ['Sufi', 'Ghazal', 'Bollywood'], score: 93, status: 'Listening to Chaap Tilak' }
];

console.log(`Generated ${usersData.length} Indian user profiles.`);

// Duo Blended Playlists (24+ playlists)
const duoPairs = [
  {
    id: 'blend-prashant-pranav',
    userA: usersData[0], // Prashant
    userB: usersData[1], // Pranav
    name: 'Prashant & Pranav: Bollywood & Desi Lo-Fi Blend',
    description: 'Ultimate dynamic blend of soulful Bollywood melodies, Punjabi heat, and chill lo-fi vibes.',
    code: 'BLEND-PP98',
    score: 98,
    cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600',
    tags: ['Bollywood', 'Punjabi', 'Lo-Fi', 'Hip-Hop']
  },
  {
    id: 'blend-hazel-pridhi',
    userA: usersData[2], // Hazel
    userB: usersData[3], // Pridhi
    name: 'Hazel & Pridhi: Indie Acoustic & Soulful Harmony',
    description: 'Cozy acoustic guitar sessions, indie pop discoveries, and heartwarming emotional anthems.',
    code: 'BLEND-HP95',
    score: 95,
    cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600',
    tags: ['Indie', 'Acoustic', 'Soul', 'Pop']
  },
  {
    id: 'blend-aarav-pranav',
    userA: usersData[4], // Aarav
    userB: usersData[1], // Pranav
    name: 'Aarav & Pranav: Punjabi Hype & Desi Hip-Hop Wave',
    description: 'High octane Punjabi drill, trap beats, hard-hitting DHH flows, and gym bangers.',
    code: 'BLEND-AP96',
    score: 96,
    cover: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600',
    tags: ['Punjabi', 'Hip-Hop', 'Trap', 'Workout']
  },
  {
    id: 'blend-lakshay-arnav',
    userA: usersData[5], // Lakshay Jindal
    userB: usersData[6], // Arnav
    name: 'Lakshay Jindal & Arnav: EDM Party & Electro-Bhangra Fusion',
    description: 'Massive festival drops, electro-bhangra crossovers, rock solos, and late-night party energy.',
    code: 'BLEND-LA94',
    score: 94,
    cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600',
    tags: ['EDM', 'Electro-Bhangra', 'Rock', 'Party']
  },
  {
    id: 'blend-agrim-arnav',
    userA: usersData[7], // Agrim Gupta
    userB: usersData[6], // Arnav
    name: 'Agrim Gupta & Arnav: Late Night Rock & Lo-Fi Melodies',
    description: 'Soulful alternative rock, guitar solos, atmospheric indie grooves, and mellow midnight chords.',
    code: 'BLEND-AA92',
    score: 92,
    cover: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=600',
    tags: ['Rock', 'Lo-Fi', 'Indie', 'Late Night']
  },
  {
    id: 'blend-prashant-hazel',
    userA: usersData[0], // Prashant
    userB: usersData[2], // Hazel
    name: 'Prashant & Hazel: Romantic Duets & Monsoon Coffee',
    description: 'Soulful romantic tracks, acoustic ballads, and soothing rainy day melodies.',
    code: 'BLEND-PH91',
    score: 91,
    cover: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=600',
    tags: ['Romantic', 'Bollywood', 'Acoustic']
  },
  {
    id: 'blend-rohan-ananya',
    userA: usersData[8], // Rohan
    userB: usersData[9], // Ananya
    name: 'Rohan & Ananya: Modern Bollywood Pop & Chartbusters',
    description: 'Top trending Bollywood hits, radio pop favorites, and high-energy singalongs.',
    code: 'BLEND-RA89',
    score: 89,
    cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600',
    tags: ['Bollywood', 'Pop', 'Chartbusters']
  },
  {
    id: 'blend-kabir-ishaan',
    userA: usersData[10], // Kabir
    userB: usersData[11], // Ishaan
    name: 'Kabir & Ishaan: Underground DHH & Heavy Bass Cypher',
    description: 'Raw lyrical hip-hop, underground Delhi-Mumbai rap, 808s, and heavy boom-bap.',
    code: 'BLEND-KI93',
    score: 93,
    cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600',
    tags: ['Hip-Hop', 'DHH', 'Rap', 'Bass']
  },
  {
    id: 'blend-diya-riya',
    userA: usersData[12], // Diya
    userB: usersData[13], // Riya
    name: 'Diya & Riya: 2000s Bollywood Nostalgia & Dance Hits',
    description: 'Timeless Bollywood romantic anthems, nostalgic 2000s club dance, and wedding bangers.',
    code: 'BLEND-DR97',
    score: 97,
    cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600',
    tags: ['Nostalgia', 'Bollywood', 'Dance', '2000s']
  },
  {
    id: 'blend-aditya-tanvi',
    userA: usersData[14], // Aditya
    userB: usersData[15], // Tanvi
    name: 'Aditya & Tanvi: Sufi Soul & Acoustic Evenings',
    description: 'Trance-inducing sufi compositions, unplugged vocals, and evening acoustic bliss.',
    code: 'BLEND-AT88',
    score: 88,
    cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600',
    tags: ['Sufi', 'Acoustic', 'Soul']
  },
  {
    id: 'blend-vivaan-meera',
    userA: usersData[16], // Vivaan
    userB: usersData[17], // Meera
    name: 'Vivaan & Meera: Coke Studio & Indie Discoveries',
    description: 'Sublime fusion melodies, cross-border Coke Studio masterpieces, and fresh indie talent.',
    code: 'BLEND-VM90',
    score: 90,
    cover: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=600',
    tags: ['Coke Studio', 'Indie', 'Fusion']
  },
  {
    id: 'blend-shreyas-devika',
    userA: usersData[18], // Shreyas
    userB: usersData[19], // Devika
    name: 'Shreyas & Devika: Progressive Fusion & Indian Rock',
    description: 'Electric riffs meeting classical rhythms, energetic rock anthems, and vibrant tunes.',
    code: 'BLEND-SD87',
    score: 87,
    cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600',
    tags: ['Rock', 'Fusion', 'Electric']
  },
  {
    id: 'blend-aryan-neha',
    userA: usersData[20], // Aryan
    userB: usersData[21], // Neha
    name: 'Aryan & Neha: Club Bangers & Punjabi Dancefloor',
    description: 'Floor-shaking club mixes, Punjabi party tracks, and non-stop weekend energy.',
    code: 'BLEND-AN95',
    score: 95,
    cover: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600',
    tags: ['Club', 'Punjabi', 'Dance']
  },
  {
    id: 'blend-siddharth-sneha',
    userA: usersData[22], // Siddharth
    userB: usersData[23], // Sneha
    name: 'Siddharth & Sneha: Sunset Long Drives & Melodic Chill',
    description: 'Highway sunsets, breezy melodies, romantic pop, and soulful acoustics.',
    code: 'BLEND-SS92',
    score: 92,
    cover: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=600',
    tags: ['Long Drive', 'Sunset', 'Pop', 'Chill']
  },
  {
    id: 'blend-karan-priya',
    userA: usersData[24], // Karan
    userB: usersData[25], // Priya
    name: 'Karan & Priya: Punjabi Drill & Urban Desi Hits',
    description: 'Modern UK-Canadian Punjabi drill, sleek production, and swagger-filled verses.',
    code: 'BLEND-KP94',
    score: 94,
    cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600',
    tags: ['Punjabi Drill', 'Urban Desi', 'Trap']
  },
  {
    id: 'blend-varun-tara',
    userA: usersData[26], // Varun
    userB: usersData[27], // Tara
    name: 'Varun & Tara: High Energy Bollywood Dance Party',
    description: 'Full-throttle wedding and festive bangers, upbeat hooks, and pure Bollywood magic.',
    code: 'BLEND-VT96',
    score: 96,
    cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600',
    tags: ['Bollywood', 'Party', 'Dance']
  },
  {
    id: 'blend-nikhil-pooja',
    userA: usersData[28], // Nikhil
    userB: usersData[29], // Pooja
    name: 'Nikhil & Pooja: Heartbreak Anthems & Soulful Ghazals',
    description: 'Deep emotional ballads, melancholic strings, and timeless poetry in music.',
    code: 'BLEND-NP91',
    score: 91,
    cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600',
    tags: ['Ghazal', 'Emotional', 'Soul']
  },
  {
    id: 'blend-harsh-ritika',
    userA: usersData[30], // Harsh
    userB: usersData[31], // Ritika
    name: 'Harsh & Ritika: Synthwave & Electronic Dream Pop',
    description: 'Retro 80s synthesizers, dreamy reverbs, electronic bliss, and lo-fi textures.',
    code: 'BLEND-HR89',
    score: 89,
    cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600',
    tags: ['Synthwave', 'Electronic', 'Dream Pop']
  },
  {
    id: 'blend-kunal-simran',
    userA: usersData[32], // Kunal
    userB: usersData[33], // Simran
    name: 'Kunal & Simran: Folk Fusion & Bhangra Waves',
    description: 'Traditional Punjabi folk heritage fused with contemporary beats and dhol rhythms.',
    code: 'BLEND-KS93',
    score: 93,
    cover: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600',
    tags: ['Folk', 'Bhangra', 'Punjabi']
  },
  {
    id: 'blend-manav-gaurav',
    userA: usersData[34], // Manav
    userB: usersData[35], // Gaurav
    name: 'Manav & Gaurav: Beast Mode Gym Workout Blend',
    description: 'Adrenaline pumping bass, motivational hip-hop drops, and workout power anthems.',
    code: 'BLEND-MG90',
    score: 90,
    cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600',
    tags: ['Workout', 'Gym', 'Hip-Hop', 'Beast Mode']
  },
  {
    id: 'blend-jaspreet-armaan',
    userA: usersData[36], // Jaspreet
    userB: usersData[37], // Armaan
    name: 'Jaspreet & Armaan: Romantic Acoustic & Candlelight Serenade',
    description: 'Intimate acoustic guitar serenades, tender vocal harmonies, and heartfelt love songs.',
    code: 'BLEND-JA97',
    score: 97,
    cover: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=600',
    tags: ['Romantic', 'Acoustic', 'Serenade']
  },
  {
    id: 'blend-reyansh-avani',
    userA: usersData[38], // Reyansh
    userB: usersData[39], // Avani
    name: 'Reyansh & Avani: Late Night Lo-Fi & Rainy Window Chills',
    description: 'Chillhop beats, rainy window atmosphere, gentle piano keys, and cozy lo-fi vibes.',
    code: 'BLEND-RA88',
    score: 88,
    cover: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=600',
    tags: ['Lo-Fi', 'Chillhop', 'Rainy Day']
  },
  {
    id: 'blend-yash-bhavna',
    userA: usersData[40], // Yash
    userB: usersData[41], // Bhavna
    name: 'Yash & Bhavna: Evergreen Retro Bollywood Golden Era',
    description: 'Immortal golden hits of Kishore Kumar, Lata Mangeshkar, RD Burman, and Rafi.',
    code: 'BLEND-YB95',
    score: 95,
    cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600',
    tags: ['Golden Era', 'Retro', 'Kishore Kumar', 'Lata']
  },
  {
    id: 'blend-tanishq-pallavi',
    userA: usersData[42], // Tanishq
    userB: usersData[43], // Pallavi
    name: 'Tanishq & Pallavi: Chai, Guitar & Rainy Day Acoustic',
    description: 'Acoustic strums, warm tea conversations, indie folk lyrics, and organic harmonies.',
    code: 'BLEND-TP92',
    score: 92,
    cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600',
    tags: ['Chai Vibe', 'Acoustic', 'Indie Folk']
  }
];

console.log(`Generated ${duoPairs.length} duo playlists.`);

// Build 25-30 songs for each playlist from real catalog songs
const fullBlendsWithSongs = duoPairs.map((duo, idx) => {
  const blendSongs = [];
  const songsCount = 28;
  
  // Pick songs with offset so each blend gets a unique mix of songs
  const offset = (idx * 37) % (songs.length - 35);
  
  for (let sIdx = 0; sIdx < songsCount; sIdx++) {
    const song = songs[(offset + sIdx) % songs.length];
    
    // Assign attribution: both_like (first 10), user_a (next 9), user_b (next 9)
    let source = 'both_like';
    let score = Math.floor(Math.random() * 10) + 90; // 90-99
    if (sIdx >= 10 && sIdx < 19) {
      source = 'user_a';
      score = Math.floor(Math.random() * 15) + 80;
    } else if (sIdx >= 19) {
      source = 'user_b';
      score = Math.floor(Math.random() * 15) + 80;
    }
    
    blendSongs.push({
      id: `bs-${duo.id}-${sIdx + 1}`,
      blend_id: duo.id,
      song_id: song.id,
      source: source,
      score: score,
      created_at: new Date().toISOString(),
      song: song
    });
  }
  
  return {
    ...duo,
    songs: blendSongs
  };
});

// Create the TypeScript file content
const outputTs = `// MelodyBlend Community & Taste Blends Data
// Contains 55+ Indian users with compatibility scores and 24+ rich playable blended playlists

import { Song } from '../types';
import { fullCatalogSongs } from './catalogData';

export interface CommunityUser {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  genres: string[];
  score: number; // Compatibility score with current user
  status: string;
  mutualCount?: number;
}

export interface CuratedDuoBlend {
  id: string;
  userA: CommunityUser;
  userB: CommunityUser;
  name: string;
  description: string;
  code: string;
  score: number;
  cover: string;
  tags: string[];
  songs: {
    id: string;
    blend_id: string;
    song_id: string;
    source: 'both_like' | 'user_a' | 'user_b' | 'recommendation';
    score: number;
    created_at: string;
    song: Song;
  }[];
}

export const communityUsers: CommunityUser[] = ${JSON.stringify(usersData, null, 2)};

export const curatedBlends: CuratedDuoBlend[] = ${JSON.stringify(fullBlendsWithSongs, null, 2)};

// Helper: Get blend by code or id
export function getBlendByCodeOrId(codeOrId: string): CuratedDuoBlend | undefined {
  const normalized = (codeOrId || '').toLowerCase().trim();
  return curatedBlends.find(b => 
    b.id.toLowerCase() === normalized || 
    b.code.toLowerCase() === normalized ||
    b.code.toLowerCase() === 'blend-' + normalized
  );
}

// Helper: Generate dynamic blend between any two users or current user & any friend
export function generateDynamicBlend(userA: CommunityUser, userB: CommunityUser): CuratedDuoBlend {
  const pairId = \`blend-\${userA.id.replace('user-', '')}-\${userB.id.replace('user-', '')}\`;
  const code = \`BLEND-\${userA.name.substring(0, 2).toUpperCase()}\${userB.name.substring(0, 2).toUpperCase()}\${Math.floor(Math.random() * 90 + 10)}\`;
  
  // Calculate combined compatibility
  const score = Math.round((userA.score + userB.score) / 2);
  
  // Pick 30 songs from catalog
  const blendSongs = [];
  const startOffset = (Math.abs(userA.name.charCodeAt(0) * 17 + userB.name.charCodeAt(0) * 23)) % Math.max(1, fullCatalogSongs.length - 35);
  
  for (let i = 0; i < 30; i++) {
    const song = fullCatalogSongs[(startOffset + i) % fullCatalogSongs.length];
    let source: 'both_like' | 'user_a' | 'user_b' = 'both_like';
    if (i >= 10 && i < 20) source = 'user_a';
    else if (i >= 20) source = 'user_b';
    
    blendSongs.push({
      id: \`bs-\${pairId}-\${i + 1}\`,
      blend_id: pairId,
      song_id: song.id,
      source,
      score: Math.floor(Math.random() * 10) + 90,
      created_at: new Date().toISOString(),
      song
    });
  }
  
  return {
    id: pairId,
    userA,
    userB,
    name: \`\${userA.name.split(' ')[0]} & \${userB.name.split(' ')[0]}: Personalized Taste Fusion\`,
    description: \`A hand-curated 30-track mixed playlist blending \${userA.name}'s and \${userB.name}'s music preferences (\${userA.genres.join(', ')}).\`,
    code,
    score,
    cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600',
    tags: Array.from(new Set([...userA.genres, ...userB.genres])).slice(0, 4),
    songs: blendSongs
  };
}
`;

fs.writeFileSync(path.join(process.cwd(), 'src/lib/blendCommunityData.ts'), outputTs);
console.log('Successfully written src/lib/blendCommunityData.ts!');
