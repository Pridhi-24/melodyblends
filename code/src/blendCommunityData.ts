// MelodyBlend Community & Taste Blends Data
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

export const communityUsers: CommunityUser[] = [
  {
    "id": "user-prashant",
    "name": "Prashant Narayan (P³H)",
    "username": "prashant_k",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Prashant",
    "bio": "Bollywood, Lo-Fi & EDM enthusiast. Music is therapy.",
    "genres": [
      "Bollywood",
      "Lo-Fi",
      "EDM",
      "Pop"
    ],
    "score": 98,
    "status": "Listening to Kesariya"
  },
  {
    "id": "user-pranav",
    "name": "Pranav Thapar",
    "username": "pranav_thapar",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Pranav",
    "bio": "Desi Hip-Hop, Punjabi vibes & synthwave beats.",
    "genres": [
      "Punjabi",
      "Hip-Hop",
      "Bollywood",
      "Lo-Fi"
    ],
    "score": 96,
    "status": "Vibing to Lover"
  },
  {
    "id": "user-hazel",
    "name": "Hazel Kaur",
    "username": "hazel_vibes",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Hazel",
    "bio": "Indie acoustic, romantic melodies & soulful pop.",
    "genres": [
      "Indie",
      "Acoustic",
      "Pop",
      "Bollywood"
    ],
    "score": 95,
    "status": "Listening to Baarishein"
  },
  {
    "id": "user-pridhi",
    "name": "Pridhi Malhotra",
    "username": "pridhi_music",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Pridhi",
    "bio": "Coffee, acoustic guitar, & midnight indie discoveries.",
    "genres": [
      "Indie",
      "Acoustic",
      "Soul",
      "Lo-Fi"
    ],
    "score": 95,
    "status": "Vibing to Alag Aasmaan"
  },
  {
    "id": "user-aarav",
    "name": "Aarav Mehta",
    "username": "aarav_tunes",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Aarav",
    "bio": "Punjabi drill, trap beats, and gym bangers.",
    "genres": [
      "Punjabi",
      "Hip-Hop",
      "Trap",
      "Bollywood"
    ],
    "score": 96,
    "status": "Playing With You - AP Dhillon"
  },
  {
    "id": "user-lakshay",
    "name": "Lakshay Jindal",
    "username": "lakshay_jindal",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Lakshay",
    "bio": "EDM festival anthems, electronic drops & party hits.",
    "genres": [
      "EDM",
      "Dance",
      "Electro-Bhangra",
      "Pop"
    ],
    "score": 94,
    "status": "Dancing to Saturday Saturday"
  },
  {
    "id": "user-arnav",
    "name": "Arnav Verma",
    "username": "arnav_v",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Arnav",
    "bio": "Late night rock, classic bollywood & lofi jams.",
    "genres": [
      "Rock",
      "Lo-Fi",
      "Bollywood",
      "EDM"
    ],
    "score": 93,
    "status": "Playing Choo Lo"
  },
  {
    "id": "user-agrim",
    "name": "Agrim Gupta",
    "username": "agrim_gupta",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Agrim",
    "bio": "Indie rock guitar solos & alternative hindi sounds.",
    "genres": [
      "Rock",
      "Indie",
      "Lo-Fi",
      "Acoustic"
    ],
    "score": 92,
    "status": "Listening to Kasoor"
  },
  {
    "id": "user-rohan",
    "name": "Rohan Sharma",
    "username": "rohan_s",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Rohan",
    "bio": "90s kid with 2020s streaming playlists.",
    "genres": [
      "Bollywood",
      "Pop",
      "Acoustic"
    ],
    "score": 89,
    "status": "Playing Tum Hi Ho"
  },
  {
    "id": "user-ananya",
    "name": "Ananya Verma",
    "username": "ananya_v",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Ananya",
    "bio": "Curating soundtracks for every mood.",
    "genres": [
      "Pop",
      "Bollywood",
      "Indie"
    ],
    "score": 89,
    "status": "Listening to Chaleya"
  },
  {
    "id": "user-kabir",
    "name": "Kabir Mehta",
    "username": "kabir_m",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Kabir",
    "bio": "Underground DHH & hard-hitting bars.",
    "genres": [
      "Hip-Hop",
      "Rap",
      "Punjabi"
    ],
    "score": 93,
    "status": "Vibing to Kohinoor"
  },
  {
    "id": "user-ishaan",
    "name": "Ishaan Roy",
    "username": "ishaan_r",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Ishaan",
    "bio": "Bass-heavy tracks & lyrical masterpieces.",
    "genres": [
      "Hip-Hop",
      "Trap",
      "Lo-Fi"
    ],
    "score": 93,
    "status": "Playing Mirchi"
  },
  {
    "id": "user-diya",
    "name": "Diya Patel",
    "username": "diya_p",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Diya",
    "bio": "2000s Bollywood nostalgist & melody lover.",
    "genres": [
      "Bollywood",
      "Romantic",
      "Dance"
    ],
    "score": 97,
    "status": "Listening to Aankhon Mein Teri"
  },
  {
    "id": "user-riya",
    "name": "Riya Sen",
    "username": "riya_s",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Riya",
    "bio": "Bollywood dance routines & upbeat energy.",
    "genres": [
      "Bollywood",
      "Dance",
      "Pop"
    ],
    "score": 97,
    "status": "Playing Mauja Hi Mauja"
  },
  {
    "id": "user-aditya",
    "name": "Aditya Rao",
    "username": "aditya_r",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Aditya",
    "bio": "Sufi, semi-classical, and acoustic warmth.",
    "genres": [
      "Sufi",
      "Acoustic",
      "Bollywood"
    ],
    "score": 88,
    "status": "Listening to Kun Faya Kun"
  },
  {
    "id": "user-tanvi",
    "name": "Tanvi Joshi",
    "username": "tanvi_j",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Tanvi",
    "bio": "Evening chai playlists and unplugged sessions.",
    "genres": [
      "Acoustic",
      "Indie",
      "Sufi"
    ],
    "score": 88,
    "status": "Playing Khairiyat"
  },
  {
    "id": "user-vivaan",
    "name": "Vivaan Kapoor",
    "username": "vivaan_k",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Vivaan",
    "bio": "Coke Studio collector and Pakistani pop listener.",
    "genres": [
      "Indie",
      "Folk",
      "Fusion"
    ],
    "score": 90,
    "status": "Listening to Pasoori"
  },
  {
    "id": "user-meera",
    "name": "Meera Nair",
    "username": "meera_n",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Meera",
    "bio": "Exploring cross-genre indie sounds & live jams.",
    "genres": [
      "Indie",
      "Pop",
      "Acoustic"
    ],
    "score": 90,
    "status": "Listening to Cold/mess"
  },
  {
    "id": "user-shreyas",
    "name": "Shreyas Iyer",
    "username": "shreyas_i",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Shreyas",
    "bio": "Rock, fusion instruments, and high bpm beats.",
    "genres": [
      "Rock",
      "Fusion",
      "Electronic"
    ],
    "score": 87,
    "status": "Playing Dil Chahta Hai"
  },
  {
    "id": "user-devika",
    "name": "Devika Menon",
    "username": "devika_m",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Devika",
    "bio": "Melodies from Kerala to Mumbai.",
    "genres": [
      "Fusion",
      "Indie",
      "Bollywood"
    ],
    "score": 87,
    "status": "Listening to Jiya Jale"
  },
  {
    "id": "user-aryan",
    "name": "Aryan Khanna",
    "username": "aryan_k",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Aryan",
    "bio": "Weekend party DJ and house music connoisseur.",
    "genres": [
      "Dance",
      "EDM",
      "Punjabi"
    ],
    "score": 95,
    "status": "Playing Kala Chashma"
  },
  {
    "id": "user-neha",
    "name": "Neha Gupta",
    "username": "neha_g",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Neha",
    "bio": "Bollywood bangers and cardio motivation tracks.",
    "genres": [
      "Bollywood",
      "Dance",
      "Pop"
    ],
    "score": 95,
    "status": "Playing London Thumakda"
  },
  {
    "id": "user-siddharth",
    "name": "Siddharth Malhotra",
    "username": "sid_m",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=SidM",
    "bio": "Road trip soundtracks & breezy acoustic pop.",
    "genres": [
      "Pop",
      "Bollywood",
      "Lo-Fi"
    ],
    "score": 92,
    "status": "Playing Raataan Lambiyan"
  },
  {
    "id": "user-sneha",
    "name": "Sneha Reddy",
    "username": "sneha_r",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Sneha",
    "bio": "Sunset drives & dreamy lo-fi acoustics.",
    "genres": [
      "Lo-Fi",
      "Pop",
      "Indie"
    ],
    "score": 92,
    "status": "Listening to Ranjha"
  },
  {
    "id": "user-karan",
    "name": "Karan Joshi",
    "username": "karan_j",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Karan",
    "bio": "Punjabi drill beats and energetic hip-hop flows.",
    "genres": [
      "Punjabi",
      "Hip-Hop",
      "Trap"
    ],
    "score": 94,
    "status": "Playing Softly"
  },
  {
    "id": "user-priya",
    "name": "Priya Nair",
    "username": "priya_n",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Priya",
    "bio": "Desi urban rhythm & bass heavy tracks.",
    "genres": [
      "Punjabi",
      "Hip-Hop",
      "Pop"
    ],
    "score": 94,
    "status": "Listening to 52 Bars"
  },
  {
    "id": "user-varun",
    "name": "Varun Dhawan",
    "username": "varun_d",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Varun",
    "bio": "Pure commercial Bollywood party bangers.",
    "genres": [
      "Bollywood",
      "Dance",
      "Party"
    ],
    "score": 96,
    "status": "Playing First Class"
  },
  {
    "id": "user-tara",
    "name": "Tara Kapoor",
    "username": "tara_k",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Tara",
    "bio": "Upbeat pop, glittery vocals & festival anthems.",
    "genres": [
      "Bollywood",
      "Pop",
      "Dance"
    ],
    "score": 96,
    "status": "Dancing to Kar Gayi Chull"
  },
  {
    "id": "user-nikhil",
    "name": "Nikhil Chopra",
    "username": "nikhil_c",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Nikhil",
    "bio": "Heartfelt ghazals, melancholic chords & soul.",
    "genres": [
      "Ghazal",
      "Romantic",
      "Bollywood"
    ],
    "score": 91,
    "status": "Listening to Agar Tum Saath Ho"
  },
  {
    "id": "user-pooja",
    "name": "Pooja Hegde",
    "username": "pooja_h",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Pooja",
    "bio": "Monsoon rainfall and acoustic serenades.",
    "genres": [
      "Romantic",
      "Acoustic",
      "Bollywood"
    ],
    "score": 91,
    "status": "Playing Shayad"
  },
  {
    "id": "user-harsh",
    "name": "Harsh Vardhan",
    "username": "harsh_v",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Harsh",
    "bio": "Synthwave neon rhythms & electro retro sounds.",
    "genres": [
      "Electronic",
      "Synthwave",
      "EDM"
    ],
    "score": 89,
    "status": "Listening to Midnight City"
  },
  {
    "id": "user-ritika",
    "name": "Ritika Sen",
    "username": "ritika_s",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Ritika",
    "bio": "Dream pop, atmospheric vocals & lofi chills.",
    "genres": [
      "Indie",
      "Lo-Fi",
      "Pop"
    ],
    "score": 89,
    "status": "Listening to Kasoor"
  },
  {
    "id": "user-kunal",
    "name": "Kunal Rajput",
    "username": "kunal_r",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Kunal",
    "bio": "Punjabi folk mixed with modern bass drops.",
    "genres": [
      "Punjabi",
      "Folk",
      "Dance"
    ],
    "score": 93,
    "status": "Playing Excuses"
  },
  {
    "id": "user-simran",
    "name": "Simran Sandhu",
    "username": "simran_s",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Simran",
    "bio": "Bhangra beats, dhol grooves & viral hooks.",
    "genres": [
      "Punjabi",
      "Dance",
      "Pop"
    ],
    "score": 93,
    "status": "Listening to Insane"
  },
  {
    "id": "user-manav",
    "name": "Manav Seth",
    "username": "manav_s",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Manav",
    "bio": "Heavy lifting motivation & intense gym beats.",
    "genres": [
      "Hip-Hop",
      "Trap",
      "Rock"
    ],
    "score": 90,
    "status": "Playing No Love"
  },
  {
    "id": "user-gaurav",
    "name": "Gaurav Tiwari",
    "username": "gaurav_t",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Gaurav",
    "bio": "PR breaker songs, hype hip-hop & bass boost.",
    "genres": [
      "Hip-Hop",
      "Rock",
      "EDM"
    ],
    "score": 90,
    "status": "Playing Bandana"
  },
  {
    "id": "user-jaspreet",
    "name": "Jaspreet Kaur",
    "username": "jaspreet_k",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Jaspreet",
    "bio": "Sweet romantic duets and unplugged covers.",
    "genres": [
      "Romantic",
      "Acoustic",
      "Bollywood"
    ],
    "score": 97,
    "status": "Listening to Pehla Pyaar"
  },
  {
    "id": "user-armaan",
    "name": "Armaan Malik",
    "username": "armaan_m",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Armaan",
    "bio": "Soulful acoustic guitars & midnight serenades.",
    "genres": [
      "Romantic",
      "Pop",
      "Acoustic"
    ],
    "score": 97,
    "status": "Playing Main Hoon Hero Tera"
  },
  {
    "id": "user-reyansh",
    "name": "Reyansh Singhania",
    "username": "reyansh_s",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Reyansh",
    "bio": "2 AM study beats & chillhop instrumentals.",
    "genres": [
      "Lo-Fi",
      "Chill",
      "Acoustic"
    ],
    "score": 88,
    "status": "Listening to Lofi Study Beats"
  },
  {
    "id": "user-avani",
    "name": "Avani Desai",
    "username": "avani_d",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Avani",
    "bio": "Rainy window vibes & acoustic piano tunes.",
    "genres": [
      "Lo-Fi",
      "Indie",
      "Acoustic"
    ],
    "score": 88,
    "status": "Listening to Baarishein Lofi"
  },
  {
    "id": "user-yash",
    "name": "Yash Mehra",
    "username": "yash_m",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Yash",
    "bio": "Kishore Kumar & RD Burman enthusiast.",
    "genres": [
      "Retro",
      "Bollywood",
      "Classic"
    ],
    "score": 95,
    "status": "Playing Mere Sapnon Ki Rani"
  },
  {
    "id": "user-bhavna",
    "name": "Bhavna Bhatia",
    "username": "bhavna_b",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Bhavna",
    "bio": "Lata Mangeshkar & Mohammad Rafi vintage vinyl.",
    "genres": [
      "Retro",
      "Bollywood",
      "Classic"
    ],
    "score": 95,
    "status": "Listening to Lag Jaa Gale"
  },
  {
    "id": "user-tanishq",
    "name": "Tanishq Chawla",
    "username": "tanishq_c",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Tanishq",
    "bio": "Coffee house acoustic jams and fingerstyle.",
    "genres": [
      "Acoustic",
      "Indie",
      "Folk"
    ],
    "score": 92,
    "status": "Playing Gul"
  },
  {
    "id": "user-pallavi",
    "name": "Pallavi Deshmukh",
    "username": "pallavi_d",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Pallavi",
    "bio": "Warm melodies, acoustic chords & soothing vocals.",
    "genres": [
      "Acoustic",
      "Indie",
      "Bollywood"
    ],
    "score": 92,
    "status": "Listening to Riha"
  },
  {
    "id": "user-sameer",
    "name": "Sameer Kulkarni",
    "username": "sameer_k",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Sameer",
    "bio": "Indie rock bands & live concert tapes.",
    "genres": [
      "Rock",
      "Indie",
      "Alternative"
    ],
    "score": 86,
    "status": "Playing Aaoge Tum Kabhi"
  },
  {
    "id": "user-kriti",
    "name": "Kriti Sanon",
    "username": "kriti_s",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Kriti",
    "bio": "Groovy Bollywood rhythms and pop remixes.",
    "genres": [
      "Bollywood",
      "Pop",
      "Dance"
    ],
    "score": 94,
    "status": "Playing Param Sundari"
  },
  {
    "id": "user-raghav",
    "name": "Raghav Juyal",
    "username": "raghav_j",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Raghav",
    "bio": "Hip-hop cyphers, funk beats & freestyle rhythms.",
    "genres": [
      "Hip-Hop",
      "Funk",
      "Dance"
    ],
    "score": 91,
    "status": "Vibing to Machayenge"
  },
  {
    "id": "user-mahira",
    "name": "Mahira Khan",
    "username": "mahira_k",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Mahira",
    "bio": "Soulful poetry, semi-classical & ghazal blends.",
    "genres": [
      "Sufi",
      "Ghazal",
      "Acoustic"
    ],
    "score": 93,
    "status": "Listening to Afreen Afreen"
  },
  {
    "id": "user-vihaan",
    "name": "Vihaan Goel",
    "username": "vihaan_g",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Vihaan",
    "bio": "Modern electropop and futuristic beat production.",
    "genres": [
      "Pop",
      "Electronic",
      "Lo-Fi"
    ],
    "score": 87,
    "status": "Listening to Starboy"
  },
  {
    "id": "user-samarjeet",
    "name": "Samarjeet Singh",
    "username": "samar_s",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Samar",
    "bio": "Punjabi lyrical hip-hop and rustic melodies.",
    "genres": [
      "Punjabi",
      "Hip-Hop",
      "Folk"
    ],
    "score": 95,
    "status": "Playing G.O.A.T."
  },
  {
    "id": "user-dhruv",
    "name": "Dhruv Rathee",
    "username": "dhruv_r",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Dhruv",
    "bio": "Podcasts by day, ambient synth & rock by night.",
    "genres": [
      "Rock",
      "Ambient",
      "Indie"
    ],
    "score": 84,
    "status": "Listening to Fix You"
  },
  {
    "id": "user-trisha",
    "name": "Trisha Krishnan",
    "username": "trisha_k",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Trisha",
    "bio": "A. R. Rahman classics & melody king tunes.",
    "genres": [
      "Bollywood",
      "South Fusion",
      "Melody"
    ],
    "score": 96,
    "status": "Playing Jai Ho"
  },
  {
    "id": "user-alok",
    "name": "Alok Nath",
    "username": "alok_n",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Alok",
    "bio": "Devotional, classical ragas & calming santoor.",
    "genres": [
      "Classical",
      "Spiritual",
      "Sufi"
    ],
    "score": 79,
    "status": "Listening to Hanuman Chalisa"
  },
  {
    "id": "user-natasha",
    "name": "Natasha Poonawalla",
    "username": "natasha_p",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Natasha",
    "bio": "Global EDM, runway beats & pop divas.",
    "genres": [
      "EDM",
      "Pop",
      "Dance"
    ],
    "score": 88,
    "status": "Listening to Levitating"
  },
  {
    "id": "user-chirag",
    "name": "Chirag Singhal",
    "username": "chirag_s",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Chirag",
    "bio": "Tech coder coding to drum and bass & chillstep.",
    "genres": [
      "Electronic",
      "DnB",
      "Lo-Fi"
    ],
    "score": 85,
    "status": "Playing Synthwave Mix"
  },
  {
    "id": "user-aditi",
    "name": "Aditi Rao Hydari",
    "username": "aditi_r",
    "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Aditi",
    "bio": "Royal ghazals, delicate strings & sufi transcendence.",
    "genres": [
      "Sufi",
      "Ghazal",
      "Bollywood"
    ],
    "score": 93,
    "status": "Listening to Chaap Tilak"
  }
];

export const curatedBlends: CuratedDuoBlend[] = [
  {
    "id": "blend-prashant-pranav",
    "userA": {
      "id": "user-prashant",
      "name": "Prashant Narayan (P³H)",
      "username": "prashant_k",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Prashant",
      "bio": "Bollywood, Lo-Fi & EDM enthusiast. Music is therapy.",
      "genres": [
        "Bollywood",
        "Lo-Fi",
        "EDM",
        "Pop"
      ],
      "score": 98,
      "status": "Listening to Kesariya"
    },
    "userB": {
      "id": "user-pranav",
      "name": "Pranav Sharma",
      "username": "pranav_beats",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Pranav",
      "bio": "Desi Hip-Hop, Punjabi vibes & synthwave beats.",
      "genres": [
        "Punjabi",
        "Hip-Hop",
        "Bollywood",
        "Lo-Fi"
      ],
      "score": 96,
      "status": "Vibing to Lover"
    },
    "name": "Prashant Narayan (P³H) & Pranav: Bollywood & Desi Lo-Fi Blend",
    "description": "Ultimate dynamic blend of soulful Bollywood melodies, Punjabi heat, and chill lo-fi vibes.",
    "code": "BLEND-PP98",
    "score": 98,
    "cover": "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600",
    "tags": [
      "Bollywood",
      "Punjabi",
      "Lo-Fi",
      "Hip-Hop"
    ],
    "songs": [
      {
        "id": "bs-blend-prashant-pranav-1",
        "blend_id": "blend-prashant-pranav",
        "song_id": "song-1",
        "source": "both_like",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.295Z",
        "song": {
          "id": "song-1",
          "title": "Jaan Nisaar (Arijit)",
          "artist_id": "artist-art_0",
          "album_name": "Soft Romance Bollywood",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/68/fd/17/68fd176a-0bc5-1040-6cb5-43381d5a80e5/mzaf_6203596187463428235.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-pranav-2",
        "blend_id": "blend-prashant-pranav",
        "song_id": "song-2",
        "source": "both_like",
        "score": 96,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-2",
          "title": "Main Hoon Saath Tere",
          "artist_id": "artist-art_0",
          "album_name": "Soft Romance Bollywood",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ed/8e/51/ed8e51f3-5740-824e-f27e-6cb6fee15f06/mzaf_13718901576283010105.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-pranav-3",
        "blend_id": "blend-prashant-pranav",
        "song_id": "song-3",
        "source": "both_like",
        "score": 97,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-3",
          "title": "Zaalima",
          "artist_id": "artist-art_0",
          "album_name": "Bollywood Through the Years",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/dd/6f/35/dd6f35c9-438a-71e4-6b64-91b4c3022ad9/mzaf_10365881904869938279.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-pranav-4",
        "blend_id": "blend-prashant-pranav",
        "song_id": "song-4",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-4",
          "title": "Teri Meri Kahaani",
          "artist_id": "artist-art_0",
          "album_name": "Bollywood Through the Years",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ad/e6/f4/ade6f488-13dd-7ae9-e903-b090d5731660/mzaf_12778815909140173761.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-pranav-5",
        "blend_id": "blend-prashant-pranav",
        "song_id": "song-5",
        "source": "both_like",
        "score": 97,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-5",
          "title": "Apna Bana Le",
          "artist_id": "artist-art_0",
          "album_name": "Bollywood Through the Years",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/de/45/00/de4500cf-b36a-7910-e453-8484e97f26a3/mzaf_10025253094174236434.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-pranav-6",
        "blend_id": "blend-prashant-pranav",
        "song_id": "song-6",
        "source": "both_like",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-6",
          "title": "Pal Pal Dil Ke Paas - Title Track",
          "artist_id": "artist-art_0",
          "album_name": "Bollywood Through the Years",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0f/24/3e/0f243ec3-98c1-d05f-1873-c00a2741aac9/mzaf_17595361036983198094.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-pranav-7",
        "blend_id": "blend-prashant-pranav",
        "song_id": "song-7",
        "source": "both_like",
        "score": 97,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-7",
          "title": "Aaj Se Teri",
          "artist_id": "artist-art_0",
          "album_name": "Bollywood Through the Years",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ad/63/dc/ad63dcd3-a80b-789f-c47a-ef306dd5bad6/mzaf_17314116802848986628.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-pranav-8",
        "blend_id": "blend-prashant-pranav",
        "song_id": "song-8",
        "source": "both_like",
        "score": 99,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-8",
          "title": "Tainu Khabar Nahi",
          "artist_id": "artist-art_0",
          "album_name": "Bollywood Through the Years",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ca/0d/99/ca0d9971-7e25-04ea-383d-2268aa5392ff/mzaf_3040192588715792821.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-pranav-9",
        "blend_id": "blend-prashant-pranav",
        "song_id": "song-9",
        "source": "both_like",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-9",
          "title": "Dekha Hazaro Dafaa",
          "artist_id": "artist-art_0",
          "album_name": "Soft Romance Bollywood",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f7/2a/15/f72a1589-8a40-2354-4560-3e4294c31044/mzaf_15620952706884655741.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-pranav-10",
        "blend_id": "blend-prashant-pranav",
        "song_id": "song-10",
        "source": "both_like",
        "score": 96,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-10",
          "title": "Dil Na Jaaneya (Unplugged)",
          "artist_id": "artist-art_0",
          "album_name": "Soft Romance Bollywood",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/59/d9/6a/59d96a3a-1c4d-0bcf-496f-2fee57ffc775/mzaf_364708047787906083.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-pranav-11",
        "blend_id": "blend-prashant-pranav",
        "song_id": "song-11",
        "source": "user_a",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-11",
          "title": "Aahista",
          "artist_id": "artist-art_0",
          "album_name": "Soft Romance Bollywood",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/48/fb/c8/48fbc8cf-2c13-a7f8-567e-b990584bdf11/mzaf_15049563091656229285.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-pranav-12",
        "blend_id": "blend-prashant-pranav",
        "song_id": "song-12",
        "source": "user_a",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-12",
          "title": "Qaafirana",
          "artist_id": "artist-art_0",
          "album_name": "Soft Romance Bollywood",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0f/91/c4/0f91c40e-a33d-bd14-bc6e-5aa8b0067747/mzaf_3326061319660822163.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-pranav-13",
        "blend_id": "blend-prashant-pranav",
        "song_id": "song-13",
        "source": "user_a",
        "score": 85,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-13",
          "title": "Jo Tum Saath Ho",
          "artist_id": "artist-art_0",
          "album_name": "Raakhi Special Songs",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d3/7b/78/d37b781c-1040-2a90-8e5a-57182010fe93/mzaf_3866345961467257422.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-pranav-14",
        "blend_id": "blend-prashant-pranav",
        "song_id": "song-14",
        "source": "user_a",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-14",
          "title": "Dhaagon Se Baandhaa",
          "artist_id": "artist-art_0",
          "album_name": "Raakhi Special Songs",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ba/c9/4e/bac94e1a-4017-2c33-4a9a-75fe9d63a797/mzaf_17067183140503058266.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-pranav-15",
        "blend_id": "blend-prashant-pranav",
        "song_id": "song-15",
        "source": "user_a",
        "score": 81,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-15",
          "title": "Khairiyat",
          "artist_id": "artist-art_0",
          "album_name": "Raakhi Special Songs",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/34/c5/bc/34c5bcd6-3bd0-1c57-c5f8-44b57de28ff3/mzaf_6095367379730417665.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-pranav-16",
        "blend_id": "blend-prashant-pranav",
        "song_id": "song-16",
        "source": "user_a",
        "score": 88,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-16",
          "title": "Kesariya (From \"Brahmastra\")",
          "artist_id": "artist-art_0",
          "album_name": "Kesariya (From \"Brahmastra\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/9f/13/ca/9f13ca3b-e533-03e0-f19a-f0aaa774581d/196589311191.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/38/4c/5c/384c5c8f-3ff8-e457-b2f7-3158ce108649/mzaf_12389299033886433185.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-pranav-17",
        "blend_id": "blend-prashant-pranav",
        "song_id": "song-17",
        "source": "user_a",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-17",
          "title": "Tum Hi Ho",
          "artist_id": "artist-art_0",
          "album_name": "Aashiqui 2 (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/bb/23/ee/bb23eeed-0c35-4f1d-2b11-485622777ae4/8902894353007_cover.jpg/400x400bb.jpg",
          "release_year": 2013,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/38/de/b9/38deb942-d44a-f2bb-205c-ddf05be84693/mzaf_9747647124859107103.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-pranav-18",
        "blend_id": "blend-prashant-pranav",
        "song_id": "song-18",
        "source": "user_a",
        "score": 81,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-18",
          "title": "Apna Bana Le (From \"Bhediya\")",
          "artist_id": "artist-art_0",
          "album_name": "Apna Bana Le (From \"Bhediya\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/2e/0b/c0/2e0bc070-112f-a827-6ad8-6bc64f7caaff/840214460180.png/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview122/v4/09/51/0d/09510dea-6579-5cd0-b13b-696abc2c520b/mzaf_10718921821360997069.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-pranav-19",
        "blend_id": "blend-prashant-pranav",
        "song_id": "song-19",
        "source": "user_a",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-19",
          "title": "Agar Tum Saath Ho",
          "artist_id": "artist-art_0",
          "album_name": "Tamasha (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/cb/ac/67/cbac673a-9213-7118-bb4e-2440273afb03/8902894357470_cover.jpg/400x400bb.jpg",
          "release_year": 2015,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/b1/ef/60/b1ef60e4-edb1-9c6c-831c-63156a648460/mzaf_1954453039481622269.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-pranav-20",
        "blend_id": "blend-prashant-pranav",
        "song_id": "song-20",
        "source": "user_b",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-20",
          "title": "Channa Mereya",
          "artist_id": "artist-art_0",
          "album_name": "Ae Dil Hai Mushkil (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/bc/6e/4d/bc6e4d0c-adec-b431-7b60-16f5689f9664/886446201597.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d5/f9/98/d5f998a7-0090-ee2d-03f8-557ad6c5bf65/mzaf_14251357991592637728.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-pranav-21",
        "blend_id": "blend-prashant-pranav",
        "song_id": "song-21",
        "source": "user_b",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-21",
          "title": "Dhun",
          "artist_id": "artist-art_0",
          "album_name": "Saiyaara (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c6/6a/a3/c66aa366-4522-14b8-c629-7cfee5422fc0/Saiyaara_Album_Cover.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/43/55/7e/43557ef0-ece1-632f-3e5b-c6dee38e4d62/mzaf_11064858646624629484.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-pranav-22",
        "blend_id": "blend-prashant-pranav",
        "song_id": "song-22",
        "source": "user_b",
        "score": 84,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-22",
          "title": "Ghungroo (From \"War\")",
          "artist_id": "artist-art_0",
          "album_name": "Ghungroo (From \"War\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/f4/0b/88/f40b88d5-75cb-27b8-6b00-bba98f0f2fd0/849486006911_cover.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d1/90/95/d190958b-cb33-34b6-83d2-4d88b6ff1348/mzaf_8015651280578447253.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-pranav-23",
        "blend_id": "blend-prashant-pranav",
        "song_id": "song-23",
        "source": "user_b",
        "score": 82,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-23",
          "title": "Sapphire (feat. Arijit Singh)",
          "artist_id": "artist-art_0",
          "album_name": "Sapphire (feat. Arijit Singh) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/29/53/dc/2953dcf9-afe9-82d5-4035-bcaca117849c/5021732833785.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ad/fd/bc/adfdbcca-c021-eb4f-4832-fbab211a8b2b/mzaf_13305391657250572374.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-pranav-24",
        "blend_id": "blend-prashant-pranav",
        "song_id": "song-24",
        "source": "user_b",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-24",
          "title": "Tujhe Kitna Chahne Lage",
          "artist_id": "artist-art_0",
          "album_name": "Kabir Singh (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/f6/70/84/f6708434-0123-ff36-0ac3-7401e8cf0f94/8902894360807_cover.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7e/f3/43/7ef34316-c0d1-4c3c-afc9-53716b8f3473/mzaf_13869194700915977502.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-pranav-25",
        "blend_id": "blend-prashant-pranav",
        "song_id": "song-25",
        "source": "user_b",
        "score": 81,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-25",
          "title": "Enna Sona",
          "artist_id": "artist-art_0",
          "album_name": "OK Jaanu (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b0/f7/81/b0f78164-e057-e185-da9d-ea90f7251345/886446309835.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/5b/b6/d7/5bb6d78f-1bba-c0a9-0731-d3286ed06914/mzaf_1092273590896407309.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-pranav-26",
        "blend_id": "blend-prashant-pranav",
        "song_id": "song-26",
        "source": "user_b",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-26",
          "title": "Chaleya (From \"Jawan\")",
          "artist_id": "artist-art_0",
          "album_name": "Chaleya (From \"Jawan\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/1e/ff/32/1eff3216-190d-6fd9-8f68-acbba846e6ee/8903431956026_cover.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/87/61/a9/8761a939-8e1c-678e-b186-09401480b314/mzaf_2211340113577128300.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-pranav-27",
        "blend_id": "blend-prashant-pranav",
        "song_id": "song-27",
        "source": "user_b",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-27",
          "title": "Kalank (Title Track)",
          "artist_id": "artist-art_0",
          "album_name": "Kalank (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/4e/39/49/4e3949f3-d59d-4295-4bb2-036269f9a88f/8718857678083.png/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d1/54/a5/d154a507-0ea3-a241-5312-82f7564b8498/mzaf_7818007274725956449.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-pranav-28",
        "blend_id": "blend-prashant-pranav",
        "song_id": "song-28",
        "source": "user_b",
        "score": 88,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-28",
          "title": "Hawayein",
          "artist_id": "artist-art_0",
          "album_name": "Jab Harry Met Sejal (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/41/aa/e3/41aae321-0a81-2762-e0eb-c60844109fe7/886446683584.jpg/400x400bb.jpg",
          "release_year": 2017,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/15/d1/a8/15d1a862-edcd-6a92-624a-2bbf0f7eff26/mzaf_7165241817401822857.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      }
    ]
  },
  {
    "id": "blend-hazel-pridhi",
    "userA": {
      "id": "user-hazel",
      "name": "Hazel Kaur",
      "username": "hazel_vibes",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Hazel",
      "bio": "Indie acoustic, romantic melodies & soulful pop.",
      "genres": [
        "Indie",
        "Acoustic",
        "Pop",
        "Bollywood"
      ],
      "score": 95,
      "status": "Listening to Baarishein"
    },
    "userB": {
      "id": "user-pridhi",
      "name": "Pridhi Malhotra",
      "username": "pridhi_music",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Pridhi",
      "bio": "Coffee, acoustic guitar, & midnight indie discoveries.",
      "genres": [
        "Indie",
        "Acoustic",
        "Soul",
        "Lo-Fi"
      ],
      "score": 95,
      "status": "Vibing to Alag Aasmaan"
    },
    "name": "Hazel & Pridhi: Indie Acoustic & Soulful Harmony",
    "description": "Cozy acoustic guitar sessions, indie pop discoveries, and heartwarming emotional anthems.",
    "code": "BLEND-HP95",
    "score": 95,
    "cover": "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600",
    "tags": [
      "Indie",
      "Acoustic",
      "Soul",
      "Pop"
    ],
    "songs": [
      {
        "id": "bs-blend-hazel-pridhi-1",
        "blend_id": "blend-hazel-pridhi",
        "song_id": "song-38",
        "source": "both_like",
        "score": 99,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-38",
          "title": "Sajni",
          "artist_id": "artist-art_0",
          "album_name": "Laapataa Ladies (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/48/d8/bf/48d8bf8f-df58-e05f-62e2-bc494d748ea4/8902894362252_cover.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0e/5f/a4/0e5fa4f9-c67b-31f1-1d1e-4c3e0f86e233/mzaf_15112412104812626230.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-hazel-pridhi-2",
        "blend_id": "blend-hazel-pridhi",
        "song_id": "song-39",
        "source": "both_like",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-39",
          "title": "Soch Na Sake",
          "artist_id": "artist-art_0",
          "album_name": "Airlift (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/e5/c2/73/e5c27399-7cda-db04-b038-5b95b1cf4fc4/8902894357623_cover.jpg/400x400bb.jpg",
          "release_year": 2015,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/72/9f/cc/729fccc5-f040-286a-9280-c4db3340e895/mzaf_7361386354918913207.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-hazel-pridhi-3",
        "blend_id": "blend-hazel-pridhi",
        "song_id": "song-40",
        "source": "both_like",
        "score": 97,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-40",
          "title": "The Breakup Song",
          "artist_id": "artist-art_0",
          "album_name": "Ae Dil Hai Mushkil (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/bc/6e/4d/bc6e4d0c-adec-b431-7b60-16f5689f9664/886446201597.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/da/9f/97/da9f97db-8166-2a2b-9d17-f39bad669fec/mzaf_2946091284630161949.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-hazel-pridhi-4",
        "blend_id": "blend-hazel-pridhi",
        "song_id": "song-41",
        "source": "both_like",
        "score": 97,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-41",
          "title": "Tera Yaar Hoon Main",
          "artist_id": "artist-art_0",
          "album_name": "Sonu Ke Titu Ki Sweety (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/81/a5/b0/81a5b084-89f7-7ed8-372e-aefd67504922/8902894360074_cover.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/44/26/50/442650b7-256e-034a-380a-4bbf16e59e53/mzaf_272051127111758324.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-hazel-pridhi-5",
        "blend_id": "blend-hazel-pridhi",
        "song_id": "song-42",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-42",
          "title": "Ae Dil Hai Mushkil (Title Track)",
          "artist_id": "artist-art_0",
          "album_name": "Ae Dil Hai Mushkil (Deluxe Edition) [Original Motion Picture Soundtrack]",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/43/3c/7a/433c7a84-116b-4001-115e-c8e34d57ebd0/886446235608.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/1c/63/0b/1c630b10-aa0e-a973-fc65-459b32cc672c/mzaf_4754094813584492034.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-hazel-pridhi-6",
        "blend_id": "blend-hazel-pridhi",
        "song_id": "song-43",
        "source": "both_like",
        "score": 99,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-43",
          "title": "First Class",
          "artist_id": "artist-art_0",
          "album_name": "Kalank (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/4e/39/49/4e3949f3-d59d-4295-4bb2-036269f9a88f/8718857678083.png/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4a/96/4b/4a964bb8-da68-9ac7-638d-416dbe646566/mzaf_14672495956544433230.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-hazel-pridhi-7",
        "blend_id": "blend-hazel-pridhi",
        "song_id": "song-44",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-44",
          "title": "Sooraj Dooba Hain",
          "artist_id": "artist-art_0",
          "album_name": "Roy (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/e7/fb/65/e7fb6545-17e3-bb5f-ae1a-02895f26a0c5/8902894356688_cover.jpg/400x400bb.jpg",
          "release_year": 2014,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f3/be/66/f3be66d2-7d04-a46a-5461-fca00fec1eac/mzaf_14629173701620458221.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-hazel-pridhi-8",
        "blend_id": "blend-hazel-pridhi",
        "song_id": "song-45",
        "source": "both_like",
        "score": 99,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-45",
          "title": "Sanam Re",
          "artist_id": "artist-art_0",
          "album_name": "Sanam Re (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/fe/1d/e4/fe1de42c-cc56-cd1d-fd40-339bbfa8f0f3/8902894357647_cover.jpg/400x400bb.jpg",
          "release_year": 2015,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c8/7d/4e/c87d4e0a-cdb2-8521-b60b-b2dac4aaa88a/mzaf_12668250169635608901.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_0",
            "name": "Arijit Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-hazel-pridhi-9",
        "blend_id": "blend-hazel-pridhi",
        "song_id": "song-46",
        "source": "both_like",
        "score": 96,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-46",
          "title": "Morni",
          "artist_id": "artist-art_1",
          "album_name": "The Call of Panjab - EP",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f5/6e/e4/f56ee414-2027-b605-7455-a24fbc433373/mzaf_3937962578481238111.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-hazel-pridhi-10",
        "blend_id": "blend-hazel-pridhi",
        "song_id": "song-47",
        "source": "both_like",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-47",
          "title": "Ranjha",
          "artist_id": "artist-art_1",
          "album_name": "Ranjha - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/7f/1b/93/7f1b933b-e8f8-fa07-6f20-70ad4d7e232a/5026854851488.jpg/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/5a/a3/78/5aa37829-dae8-213b-a040-90fa0f6c4b1e/mzaf_5716806422335888455.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-hazel-pridhi-11",
        "blend_id": "blend-hazel-pridhi",
        "song_id": "song-48",
        "source": "user_a",
        "score": 88,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-48",
          "title": "Dealer",
          "artist_id": "artist-art_1",
          "album_name": "Dealer - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/2e/84/342e8467-23ad-5338-95a6-13cfb3db50d7/859733419234_cover.jpg/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c9/f5/36/c9f53664-7e5f-1646-347a-a3836c6b24b4/mzaf_14025775664665894818.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-hazel-pridhi-12",
        "blend_id": "blend-hazel-pridhi",
        "song_id": "song-49",
        "source": "user_a",
        "score": 82,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-49",
          "title": "Lover",
          "artist_id": "artist-art_1",
          "album_name": "MoonChild Era",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/8a/89/e4/8a89e445-d2c6-f8ac-a828-27818b0c1afe/859749638209_cover.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/f9/9b/37/f99b37bf-44ef-9237-72ba-15a32437c832/mzaf_15116792754153694687.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-hazel-pridhi-13",
        "blend_id": "blend-hazel-pridhi",
        "song_id": "song-50",
        "source": "user_a",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-50",
          "title": "Kufar",
          "artist_id": "artist-art_1",
          "album_name": "AURA",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b1/33/44/b133441f-6cb5-d3ba-852c-72608c316900/5026854097978.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ee/b8/6d/eeb86d90-2ee7-6932-1696-563442db5f2c/mzaf_110250619489375199.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-hazel-pridhi-14",
        "blend_id": "blend-hazel-pridhi",
        "song_id": "song-51",
        "source": "user_a",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-51",
          "title": "Sauda Khara Khara",
          "artist_id": "artist-art_1",
          "album_name": "Full Volume Bollywood",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ac/85/59/ac8559a5-b3bf-c0f8-b13b-da7ac972094a/8909024120218.png/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/96/6e/c6/966ec6d9-0ad5-abe8-e1ed-9029aef32259/mzaf_18437920078107283174.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-hazel-pridhi-15",
        "blend_id": "blend-hazel-pridhi",
        "song_id": "song-52",
        "source": "user_a",
        "score": 87,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-52",
          "title": "Ud - Daa Punjab",
          "artist_id": "artist-art_1",
          "album_name": "Full Volume Bollywood",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ac/85/59/ac8559a5-b3bf-c0f8-b13b-da7ac972094a/8909024120218.png/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a4/fe/c1/a4fec10a-f258-dec1-c5fb-f98402640101/mzaf_5618885089344993937.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-hazel-pridhi-16",
        "blend_id": "blend-hazel-pridhi",
        "song_id": "song-53",
        "source": "user_a",
        "score": 87,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-53",
          "title": "Naina (From \"Crew\")",
          "artist_id": "artist-art_1",
          "album_name": "Naina (From \"Crew\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/bd/7b/bf/bd7bbfbd-8711-b6da-473a-7dd35b2d753b/8901854099214.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/09/32/19/0932191a-0b17-bc29-b8fd-185f1cd8da96/mzaf_4251788772887694086.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-hazel-pridhi-17",
        "blend_id": "blend-hazel-pridhi",
        "song_id": "song-54",
        "source": "user_a",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-54",
          "title": "Hass Hass",
          "artist_id": "artist-art_1",
          "album_name": "Hass Hass - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/af/11/f9/af11f978-7b08-8025-eb57-25682c8d9acb/5054197842245.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/eb/db/03/ebdb0359-01ba-81fe-aeb6-951c3a6dbad7/mzaf_15406119153944779161.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-hazel-pridhi-18",
        "blend_id": "blend-hazel-pridhi",
        "song_id": "song-55",
        "source": "user_a",
        "score": 85,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-55",
          "title": "Charmer",
          "artist_id": "artist-art_1",
          "album_name": "AURA",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b1/33/44/b133441f-6cb5-d3ba-852c-72608c316900/5026854097978.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8c/d1/64/8cd164a2-eca2-9721-be13-a2ba01f96985/mzaf_8167614870836702274.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-hazel-pridhi-19",
        "blend_id": "blend-hazel-pridhi",
        "song_id": "song-56",
        "source": "user_a",
        "score": 82,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-56",
          "title": "G.O.A.T.",
          "artist_id": "artist-art_1",
          "album_name": "G.O.A.T.",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/d2/89/ac/d289ac98-749e-3822-6b6e-b06aa4815715/859740651597_cover.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/2e/33/31/2e333148-70fe-ea73-759f-f3af0a73eda1/mzaf_14222836181033911236.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-hazel-pridhi-20",
        "blend_id": "blend-hazel-pridhi",
        "song_id": "song-57",
        "source": "user_b",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-57",
          "title": "Proper Patola",
          "artist_id": "artist-art_1",
          "album_name": "Namaste England (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a9/f7/b4/a9f7b4e7-6ec1-5c95-1d56-ec08e038ca5a/886447356036.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e5/c2/0a/e5c20a8d-f1b4-5d95-2ac1-e2e9efa502bb/mzaf_11124996926999296098.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-hazel-pridhi-21",
        "blend_id": "blend-hazel-pridhi",
        "song_id": "song-58",
        "source": "user_b",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-58",
          "title": "Kinni Kinni",
          "artist_id": "artist-art_1",
          "album_name": "Ghost",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/94/80/be/9480bec1-6ca2-5bae-a7da-d0e7c45633ce/859779847831_cover.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/d8/a9/a9/d8a9a93e-0a6a-5807-7348-9d144e7e3e8d/mzaf_10750392436031689062.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-hazel-pridhi-22",
        "blend_id": "blend-hazel-pridhi",
        "song_id": "song-59",
        "source": "user_b",
        "score": 87,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-59",
          "title": "Born to Shine",
          "artist_id": "artist-art_1",
          "album_name": "G.O.A.T.",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/d2/89/ac/d289ac98-749e-3822-6b6e-b06aa4815715/859740651597_cover.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/1f/df/6f/1fdf6fc1-b302-4acb-b172-e7b9fa2eb539/mzaf_17912626629598129978.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-hazel-pridhi-23",
        "blend_id": "blend-hazel-pridhi",
        "song_id": "song-60",
        "source": "user_b",
        "score": 87,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-60",
          "title": "Do You Know",
          "artist_id": "artist-art_1",
          "album_name": "Do You Know - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/a6/dd/42/a6dd42c7-5948-93bb-f641-b5ce1208818b/859718245810_cover.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/ed/de/ab/eddeabcb-0d22-d8eb-18c4-f3ab14f70e2c/mzaf_11597844146912458794.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-hazel-pridhi-24",
        "blend_id": "blend-hazel-pridhi",
        "song_id": "song-61",
        "source": "user_b",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-61",
          "title": "Vibe",
          "artist_id": "artist-art_1",
          "album_name": "MoonChild Era",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/8a/89/e4/8a89e445-d2c6-f8ac-a828-27818b0c1afe/859749638209_cover.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/ff/e7/8e/ffe78e8a-c881-6644-9446-e89cc3949087/mzaf_7991570233766193761.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-hazel-pridhi-25",
        "blend_id": "blend-hazel-pridhi",
        "song_id": "song-62",
        "source": "user_b",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-62",
          "title": "Lalkara (feat. Sultaan)",
          "artist_id": "artist-art_1",
          "album_name": "Ghost",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/94/80/be/9480bec1-6ca2-5bae-a7da-d0e7c45633ce/859779847831_cover.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/ec/72/f6/ec72f6ad-4e48-c7b2-f642-76b640e06f38/mzaf_12063807557952439389.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-hazel-pridhi-26",
        "blend_id": "blend-hazel-pridhi",
        "song_id": "song-63",
        "source": "user_b",
        "score": 88,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-63",
          "title": "Clash",
          "artist_id": "artist-art_1",
          "album_name": "G.O.A.T.",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/d2/89/ac/d289ac98-749e-3822-6b6e-b06aa4815715/859740651597_cover.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/21/45/c7/2145c7b8-2ef4-9212-5141-30f49b2c5ec2/mzaf_8984988191927991039.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-hazel-pridhi-27",
        "blend_id": "blend-hazel-pridhi",
        "song_id": "song-64",
        "source": "user_b",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-64",
          "title": "Din Shagna Da",
          "artist_id": "artist-art_1",
          "album_name": "Phillauri (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/d4/82/90/d48290d4-ee9e-207c-2d78-6b0ab05cee4b/8902894358873_cover.jpg/400x400bb.jpg",
          "release_year": 2017,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4f/cc/f8/4fccf86a-eedd-0bba-a3ba-c44041835c9a/mzaf_10644835758459052916.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-hazel-pridhi-28",
        "blend_id": "blend-hazel-pridhi",
        "song_id": "song-65",
        "source": "user_b",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-65",
          "title": "Lemonade",
          "artist_id": "artist-art_1",
          "album_name": "Drive Thru - EP",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/1b/2b/c5/1b2bc5ce-f6c1-c6c2-69bc-d5bc804701c7/859763661467_cover.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/52/49/9f/52499f5f-606c-9172-22b4-2eb6b9f8d5fd/mzaf_4739156113183210533.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      }
    ]
  },
  {
    "id": "blend-aarav-pranav",
    "userA": {
      "id": "user-aarav",
      "name": "Aarav Mehta",
      "username": "aarav_tunes",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Aarav",
      "bio": "Punjabi drill, trap beats, and gym bangers.",
      "genres": [
        "Punjabi",
        "Hip-Hop",
        "Trap",
        "Bollywood"
      ],
      "score": 96,
      "status": "Playing With You - AP Dhillon"
    },
    "userB": {
      "id": "user-pranav",
      "name": "Pranav Sharma",
      "username": "pranav_beats",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Pranav",
      "bio": "Desi Hip-Hop, Punjabi vibes & synthwave beats.",
      "genres": [
        "Punjabi",
        "Hip-Hop",
        "Bollywood",
        "Lo-Fi"
      ],
      "score": 96,
      "status": "Vibing to Lover"
    },
    "name": "Aarav & Pranav: Punjabi Hype & Desi Hip-Hop Wave",
    "description": "High octane Punjabi drill, trap beats, hard-hitting DHH flows, and gym bangers.",
    "code": "BLEND-AP96",
    "score": 96,
    "cover": "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600",
    "tags": [
      "Punjabi",
      "Hip-Hop",
      "Trap",
      "Workout"
    ],
    "songs": [
      {
        "id": "bs-blend-aarav-pranav-1",
        "blend_id": "blend-aarav-pranav",
        "song_id": "song-75",
        "source": "both_like",
        "score": 99,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-75",
          "title": "Case",
          "artist_id": "artist-art_1",
          "album_name": "Ghost",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/94/80/be/9480bec1-6ca2-5bae-a7da-d0e7c45633ce/859779847831_cover.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/36/b5/c2/36b5c2fb-169f-2f40-dd63-8b02ea4c32e3/mzaf_371333474733771376.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aarav-pranav-2",
        "blend_id": "blend-aarav-pranav",
        "song_id": "song-76",
        "source": "both_like",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-76",
          "title": "Naina (From \"Crew\")",
          "artist_id": "artist-art_1",
          "album_name": "Crew (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/80/f8/d0/80f8d093-76c8-24bf-7a23-be0d926458e0/8901854099689.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a2/21/86/a221862a-2abf-9aed-0c27-904705eb6f41/mzaf_14900076643089118189.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aarav-pranav-3",
        "blend_id": "blend-aarav-pranav",
        "song_id": "song-77",
        "source": "both_like",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-77",
          "title": "Move Your Lakk (from \"Noor\")",
          "artist_id": "artist-art_1",
          "album_name": "Move Your Lakk (from \"Noor\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/3b/24/8b/3b248b30-e02e-03fc-56ec-b4622fc9ea65/8903431638557_cover.jpg/400x400bb.jpg",
          "release_year": 2017,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/12/1e/f1/121ef158-ce88-5845-2277-9bbfb872514a/mzaf_11597004329580473183.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aarav-pranav-4",
        "blend_id": "blend-aarav-pranav",
        "song_id": "song-78",
        "source": "both_like",
        "score": 99,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-78",
          "title": "Luna",
          "artist_id": "artist-art_1",
          "album_name": "MoonChild Era",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/8a/89/e4/8a89e445-d2c6-f8ac-a828-27818b0c1afe/859749638209_cover.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/f1/d2/56/f1d2568e-7fc4-0627-e163-9202ef31860a/mzaf_9062284635539274158.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aarav-pranav-5",
        "blend_id": "blend-aarav-pranav",
        "song_id": "song-79",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-79",
          "title": "Koka (From \"Babe Bhangra Paunde Ne\")",
          "artist_id": "artist-art_1",
          "album_name": "Koka (From \"Babe Bhangra Paunde Ne\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/12/a3/5b/12a35bb6-5453-5b80-284b-5db8fca85207/197187016495.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6e/bc/94/6ebc948f-d45d-b2e3-59b8-1a07e546414d/mzaf_8390084225520662462.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aarav-pranav-6",
        "blend_id": "blend-aarav-pranav",
        "song_id": "song-80",
        "source": "both_like",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-80",
          "title": "Chandigarh Mein",
          "artist_id": "artist-art_1",
          "album_name": "Good Newwz (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/82/b5/23/82b523c3-4a0a-7c7d-8395-71c90b0515a1/840780180642.png/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/81/d0/63/81d063b7-c3a6-207e-e2fc-3b8f3fb6a938/mzaf_3632039416316865215.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aarav-pranav-7",
        "blend_id": "blend-aarav-pranav",
        "song_id": "song-81",
        "source": "both_like",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-81",
          "title": "Magic  Coke Studio Bharat (feat. thiarajxtt)",
          "artist_id": "artist-art_1",
          "album_name": "Magic  Coke Studio Bharat (feat. thiarajxtt) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/a0/59/f9/a059f9af-ebfe-e7eb-ea35-d97acf56496a/24UMGIM10650.rgb.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/5a/42/f9/5a42f9b3-04dd-6622-7067-2fcc6f881ade/mzaf_12216229269885212042.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aarav-pranav-8",
        "blend_id": "blend-aarav-pranav",
        "song_id": "song-82",
        "source": "both_like",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-82",
          "title": "Water",
          "artist_id": "artist-art_1",
          "album_name": "Water - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/03/fd/2f/03fd2f6a-9c07-de64-a4b3-7d27662c9ecc/199282225925_cover.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/38/e1/ec/38e1ec02-68f7-0e81-66b8-72fe2b2af516/mzaf_3336996536192856773.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aarav-pranav-9",
        "blend_id": "blend-aarav-pranav",
        "song_id": "song-83",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-83",
          "title": "Laembadgini",
          "artist_id": "artist-art_1",
          "album_name": "Laembadgini - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/35/97/12/359712a8-3f73-2bf0-ccbb-78360d8c83dc/8902633270596.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/9f/a8/74/9fa87471-8522-1a51-6467-322cbd08ce9f/mzaf_11441347407580183148.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aarav-pranav-10",
        "blend_id": "blend-aarav-pranav",
        "song_id": "song-84",
        "source": "both_like",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-84",
          "title": "Dil Na Jaaneya (feat. Lauv & Akasa)",
          "artist_id": "artist-art_1",
          "album_name": "Good Newwz (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/82/b5/23/82b523c3-4a0a-7c7d-8395-71c90b0515a1/840780180642.png/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/68/20/2f/68202fab-b3bc-46bd-bc48-1825abd6cf25/mzaf_17233420581193573639.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aarav-pranav-11",
        "blend_id": "blend-aarav-pranav",
        "song_id": "song-85",
        "source": "user_a",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-85",
          "title": "Umbrella",
          "artist_id": "artist-art_1",
          "album_name": "Umbrella - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/a6/18/cd/a618cd7d-70a6-18bc-5eb1-676c6f62f869/artwork.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/5c/22/90/5c229080-d323-40cd-8b14-b8ef8ff28f56/mzaf_6745794059681448961.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aarav-pranav-12",
        "blend_id": "blend-aarav-pranav",
        "song_id": "song-86",
        "source": "user_a",
        "score": 81,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-86",
          "title": "Kharku",
          "artist_id": "artist-art_1",
          "album_name": "Back to Basics",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/00/ff/8e/00ff8ec2-887e-eccb-0d2e-67cb705c94b7/887396640146.png/400x400bb.jpg",
          "release_year": 2009,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f3/b0/97/f3b0971c-359b-0b9d-bbd8-a9e9d383fb53/mzaf_12312661182167298917.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aarav-pranav-13",
        "blend_id": "blend-aarav-pranav",
        "song_id": "song-87",
        "source": "user_a",
        "score": 88,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-87",
          "title": "Love Ya",
          "artist_id": "artist-art_1",
          "album_name": "Love Ya - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/d1/77/52/d1775214-335a-afb6-1665-7f3700573ea7/197190765212.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e7/f8/15/e7f81520-e080-dfb9-7b64-190f19aefac1/mzaf_12755193878960388205.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aarav-pranav-14",
        "blend_id": "blend-aarav-pranav",
        "song_id": "song-88",
        "source": "user_a",
        "score": 84,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-88",
          "title": "Jatt Vailly",
          "artist_id": "artist-art_1",
          "album_name": "Ghost",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/94/80/be/9480bec1-6ca2-5bae-a7da-d0e7c45633ce/859779847831_cover.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/fd/cd/0e/fdcd0e88-c277-fb4c-f5ff-a7f47830ee64/mzaf_14264103046897812529.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aarav-pranav-15",
        "blend_id": "blend-aarav-pranav",
        "song_id": "song-89",
        "source": "user_a",
        "score": 84,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-89",
          "title": "God Bless",
          "artist_id": "artist-art_1",
          "album_name": "AURA",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b1/33/44/b133441f-6cb5-d3ba-852c-72608c316900/5026854097978.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/01/31/80/01318075-3bd0-1039-31b8-446f7a10ef54/mzaf_1235216793633511688.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_1",
            "name": "Diljit Dosanjh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/86/86/97868694-9413-a543-514a-a6374469ff97/859736427250_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aarav-pranav-16",
        "blend_id": "blend-aarav-pranav",
        "song_id": "song-90",
        "source": "user_a",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-90",
          "title": "With You",
          "artist_id": "artist-art_2",
          "album_name": "With You - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/b0/bb/ac/b0bbac05-65e6-37f2-3ca0-9a812b846022/mzaf_18364895536166474829.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aarav-pranav-17",
        "blend_id": "blend-aarav-pranav",
        "song_id": "song-91",
        "source": "user_a",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-91",
          "title": "Thodi Si Daaru",
          "artist_id": "artist-art_2",
          "album_name": "Thodi Si Daaru - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/78/99/aa/7899aaf6-391d-715b-3b50-5e0f3d2b4fb3/25UMGIM91523.rgb.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/87/d8/cf/87d8cf61-85c6-daba-e756-a26d3f94bc52/mzaf_6968223182607551222.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aarav-pranav-18",
        "blend_id": "blend-aarav-pranav",
        "song_id": "song-92",
        "source": "user_a",
        "score": 82,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-92",
          "title": "Insane",
          "artist_id": "artist-art_2",
          "album_name": "Insane - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/16/d6/94/16d6949f-6072-0b42-f88b-a61ffb129952/859747110851_cover.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview114/v4/23/7b/cd/237bcda8-0fcb-26b0-26ca-a4776084bd3d/mzaf_565158550124983353.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aarav-pranav-19",
        "blend_id": "blend-aarav-pranav",
        "song_id": "song-93",
        "source": "user_a",
        "score": 87,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-93",
          "title": "Brown Munde",
          "artist_id": "artist-art_2",
          "album_name": "Brown Munde - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/26/a3/ac/26a3ac64-69e4-95ec-80ab-1f5a477537d2/859742042973_cover.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/97/74/69/977469be-a9d5-35a7-80ad-ebe12a799ccc/mzaf_804867738726203367.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aarav-pranav-20",
        "blend_id": "blend-aarav-pranav",
        "song_id": "song-94",
        "source": "user_b",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-94",
          "title": "Excuses",
          "artist_id": "artist-art_2",
          "album_name": "Excuses - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/47/47/ac/4747ac85-1658-64ae-bc82-220a4d6213d5/859747478890_cover.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/1d/40/e3/1d40e37c-05cc-2dd5-070b-329417bbf9c3/mzaf_10303317287347489195.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aarav-pranav-21",
        "blend_id": "blend-aarav-pranav",
        "song_id": "song-95",
        "source": "user_b",
        "score": 85,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-95",
          "title": "Wo Noor",
          "artist_id": "artist-art_2",
          "album_name": "Two Hearts Never Break the Same - EP",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/67/37/31/67373108-1018-da3f-7220-4515137e5e5e/859766525070_cover.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview112/v4/15/14/99/15149961-18c3-5e5b-78f7-f096335d9d95/mzaf_14056604978383496762.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aarav-pranav-22",
        "blend_id": "blend-aarav-pranav",
        "song_id": "song-96",
        "source": "user_b",
        "score": 84,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-96",
          "title": "Thinking of You",
          "artist_id": "artist-art_2",
          "album_name": "Thinking of You - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/01/6c/0b/016c0b7d-46c3-5c63-a124-278e42e2dc30/26UMGIM14087.rgb.jpg/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/68/03/b3/6803b3dd-15cd-48b9-bdeb-08496dff8933/mzaf_12911866890123547930.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aarav-pranav-23",
        "blend_id": "blend-aarav-pranav",
        "song_id": "song-97",
        "source": "user_b",
        "score": 88,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-97",
          "title": "Summer High",
          "artist_id": "artist-art_2",
          "album_name": "Summer High - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/50/0e/72/500e728f-d6d1-ec66-c994-9a98e1acb892/859764488018_cover.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview122/v4/fe/76/31/fe76313a-9b85-0f60-ff22-825c77939c3d/mzaf_10884363473997474562.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aarav-pranav-24",
        "blend_id": "blend-aarav-pranav",
        "song_id": "song-98",
        "source": "user_b",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-98",
          "title": "Droptop",
          "artist_id": "artist-art_2",
          "album_name": "Droptop - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/c4/ae/b7/c4aeb796-1eba-8578-ef1b-d8aa114423df/195335367512_cover.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/89/ed/87/89ed87c8-fe49-b9d8-51b0-0d757444b78c/mzaf_16076251430592424003.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aarav-pranav-25",
        "blend_id": "blend-aarav-pranav",
        "song_id": "song-99",
        "source": "user_b",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-99",
          "title": "STFU",
          "artist_id": "artist-art_2",
          "album_name": "OKAY STFU - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/82/df/8882df0f-4f18-28ee-5e1a-e8abc7c5251e/25UMGIM59439.rgb.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ce/6c/a1/ce6ca101-337f-0ba8-6028-3f8f7a2728d2/mzaf_9643622254015671167.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aarav-pranav-26",
        "blend_id": "blend-aarav-pranav",
        "song_id": "song-100",
        "source": "user_b",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-100",
          "title": "Dil Nu",
          "artist_id": "artist-art_2",
          "album_name": "Two Hearts Never Break the Same - EP",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/67/37/31/67373108-1018-da3f-7220-4515137e5e5e/859766525070_cover.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview112/v4/11/a2/ad/11a2add9-444d-b9ab-57bc-5acb97f0989c/mzaf_17213799536863269149.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aarav-pranav-27",
        "blend_id": "blend-aarav-pranav",
        "song_id": "song-101",
        "source": "user_b",
        "score": 87,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-101",
          "title": "Afsos",
          "artist_id": "artist-art_2",
          "album_name": "Afsos - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/90/a8/87/90a88741-3e5c-4dd9-3d90-01cd3e602418/25UMGIM06397.rgb.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e8/4f/7f/e84f7f1b-ef80-f7d3-1991-edd018c088d1/mzaf_9818862227157686558.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aarav-pranav-28",
        "blend_id": "blend-aarav-pranav",
        "song_id": "song-102",
        "source": "user_b",
        "score": 85,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-102",
          "title": "Without Me",
          "artist_id": "artist-art_2",
          "album_name": "Without Me - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/60/d3/a6/60d3a641-0c5a-fa49-e67a-5de77e484372/25UM1IM35874.rgb.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/30/ef/4c/30ef4ce2-a3ee-3d62-5678-2b580571ebe5/mzaf_8377645908064211015.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      }
    ]
  },
  {
    "id": "blend-lakshay-arnav",
    "userA": {
      "id": "user-lakshay",
      "name": "Lakshay Jindal",
      "username": "lakshay_jindal",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Lakshay",
      "bio": "EDM festival anthems, electronic drops & party hits.",
      "genres": [
        "EDM",
        "Dance",
        "Electro-Bhangra",
        "Pop"
      ],
      "score": 94,
      "status": "Dancing to Saturday Saturday"
    },
    "userB": {
      "id": "user-arnav",
      "name": "Arnav Verma",
      "username": "arnav_v",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Arnav",
      "bio": "Late night rock, classic bollywood & lofi jams.",
      "genres": [
        "Rock",
        "Lo-Fi",
        "Bollywood",
        "EDM"
      ],
      "score": 93,
      "status": "Playing Choo Lo"
    },
    "name": "Lakshay Jindal & Arnav: EDM Party & Electro-Bhangra Fusion",
    "description": "Massive festival drops, electro-bhangra crossovers, rock solos, and late-night party energy.",
    "code": "BLEND-LA94",
    "score": 94,
    "cover": "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600",
    "tags": [
      "EDM",
      "Electro-Bhangra",
      "Rock",
      "Party"
    ],
    "songs": [
      {
        "id": "bs-blend-lakshay-arnav-1",
        "blend_id": "blend-lakshay-arnav",
        "song_id": "song-112",
        "source": "both_like",
        "score": 98,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-112",
          "title": "Bora Bora (feat. Ayra Starr)",
          "artist_id": "artist-art_2",
          "album_name": "The Brownprint",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c6/7a/63/c67a6326-d344-71ad-f08b-deef1935ac8b/24UMGIM89733.rgb.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/1b/4b/6f/1b4b6f85-beb3-1ad6-609a-de2ec565dd57/mzaf_10936412123023588533.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-lakshay-arnav-2",
        "blend_id": "blend-lakshay-arnav",
        "song_id": "song-113",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-113",
          "title": "Most Wanted",
          "artist_id": "artist-art_2",
          "album_name": "Most Wanted - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/dd/38/88/dd3888d9-e59b-ca9d-1c55-09907ab0e346/195069208747_cover.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/8e/8f/3d/8e8f3d1d-916f-acc1-cbc3-0e2f84a9f95e/mzaf_9047482193505988343.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-lakshay-arnav-3",
        "blend_id": "blend-lakshay-arnav",
        "song_id": "song-114",
        "source": "both_like",
        "score": 96,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-114",
          "title": "True Stories",
          "artist_id": "artist-art_2",
          "album_name": "True Stories - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/4f/ac/d0/4facd049-ce90-a9ff-4857-f29fa38d1d5d/197189125010.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/56/94/be/5694be3e-c5c6-e25a-e8c1-a510358e7cb1/mzaf_6481657182806409221.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-lakshay-arnav-4",
        "blend_id": "blend-lakshay-arnav",
        "song_id": "song-115",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-115",
          "title": "Arrogant",
          "artist_id": "artist-art_2",
          "album_name": "Arrogant - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/f3/02/59/f3025974-27b9-e685-aa5c-5248a13eeafb/195036549415_cover.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/2f/8f/07/2f8f07ac-cb85-6625-a2fc-eae0a283db2e/mzaf_11884786675154377951.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-lakshay-arnav-5",
        "blend_id": "blend-lakshay-arnav",
        "song_id": "song-116",
        "source": "both_like",
        "score": 99,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-116",
          "title": "Ma Belle",
          "artist_id": "artist-art_2",
          "album_name": "Ma Belle - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/4d/3a/93/4d3a9329-653b-941c-7957-ee9fac6b24e8/859748895740_cover.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/62/5b/5d/625b5dc3-818c-ae77-5605-8575b9d25c94/mzaf_8282930580472454654.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-lakshay-arnav-6",
        "blend_id": "blend-lakshay-arnav",
        "song_id": "song-117",
        "source": "both_like",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-117",
          "title": "Faraar",
          "artist_id": "artist-art_2",
          "album_name": "Faraar - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/29/5a/19/295a1917-8781-2d12-4aba-6e5c8ac13ce8/859741204860_cover.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/a1/69/48/a1694897-bb4c-c2e4-5635-d3ffe2275656/mzaf_4215299854627800345.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-lakshay-arnav-7",
        "blend_id": "blend-lakshay-arnav",
        "song_id": "song-118",
        "source": "both_like",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-118",
          "title": "Chances",
          "artist_id": "artist-art_2",
          "album_name": "Not by Chance",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/ff/f9/49/fff94931-2476-9de6-7c74-ab60b67f29a7/artwork.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/65/65/22/65652293-9d42-2fba-0447-974506c7ae5f/mzaf_2588924332634843057.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-lakshay-arnav-8",
        "blend_id": "blend-lakshay-arnav",
        "song_id": "song-119",
        "source": "both_like",
        "score": 97,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-119",
          "title": "Old Money",
          "artist_id": "artist-art_2",
          "album_name": "The Brownprint",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/11/4c/c4/114cc4d9-1642-5810-c80a-7d288fa563f9/24UMGIM89732.rgb.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/9a/c9/04/9ac9044e-454e-5e68-98f2-0629ac16523d/mzaf_6242296147314452662.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-lakshay-arnav-9",
        "blend_id": "blend-lakshay-arnav",
        "song_id": "song-120",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-120",
          "title": "Majhe Aale",
          "artist_id": "artist-art_2",
          "album_name": "Hidden Gems - EP",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/24/77/cb/2477cbbb-563f-5ef1-9b05-299a4f34e5f1/859751714458_cover.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/1b/ff/58/1bff583d-1b7e-5fdc-4481-0e264f8f2cee/mzaf_7351265013402597368.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-lakshay-arnav-10",
        "blend_id": "blend-lakshay-arnav",
        "song_id": "song-121",
        "source": "both_like",
        "score": 99,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-121",
          "title": "Summer High",
          "artist_id": "artist-art_2",
          "album_name": "Two Hearts Never Break the Same - EP",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/67/37/31/67373108-1018-da3f-7220-4515137e5e5e/859766525070_cover.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview112/v4/a7/ed/eb/a7edebb6-0610-acf0-cfd6-b0890c66b3b5/mzaf_7191291429513609026.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-lakshay-arnav-11",
        "blend_id": "blend-lakshay-arnav",
        "song_id": "song-122",
        "source": "user_a",
        "score": 81,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-122",
          "title": "War",
          "artist_id": "artist-art_2",
          "album_name": "Hidden Gems - EP",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/24/77/cb/2477cbbb-563f-5ef1-9b05-299a4f34e5f1/859751714458_cover.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/c5/0a/a1/c50aa192-c4fb-ade3-4b31-f563d263dae8/mzaf_6891685756982787759.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-lakshay-arnav-12",
        "blend_id": "blend-lakshay-arnav",
        "song_id": "song-123",
        "source": "user_a",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-123",
          "title": "Fate (feat. Shinda Kahlon)",
          "artist_id": "artist-art_2",
          "album_name": "Not by Chance",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/ff/f9/49/fff94931-2476-9de6-7c74-ab60b67f29a7/artwork.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/67/95/c8/6795c81a-507b-3815-4138-73aabc136b7e/mzaf_18026217537305949330.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-lakshay-arnav-13",
        "blend_id": "blend-lakshay-arnav",
        "song_id": "song-124",
        "source": "user_a",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-124",
          "title": "Saada Pyaar",
          "artist_id": "artist-art_2",
          "album_name": "Not by Chance",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/ff/f9/49/fff94931-2476-9de6-7c74-ab60b67f29a7/artwork.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/aa/14/3d/aa143dc5-6685-e66e-885f-6cde04ad1ae1/mzaf_16299173896609526199.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-lakshay-arnav-14",
        "blend_id": "blend-lakshay-arnav",
        "song_id": "song-125",
        "source": "user_a",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-125",
          "title": "All Night (Live)",
          "artist_id": "artist-art_2",
          "album_name": "Two Hearts Never Break the Same - EP",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/67/37/31/67373108-1018-da3f-7220-4515137e5e5e/859766525070_cover.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview122/v4/38/1b/d0/381bd013-f946-e293-ff80-8f9072083bf3/mzaf_16898036424588895334.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-lakshay-arnav-15",
        "blend_id": "blend-lakshay-arnav",
        "song_id": "song-126",
        "source": "user_a",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-126",
          "title": "Sleepless",
          "artist_id": "artist-art_2",
          "album_name": "Sleepless - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/48/15/27/4815274f-cf98-9903-4c85-8d6d332e335c/197189376375.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/36/f8/94/36f89462-3151-d10b-420c-128e1c154aa4/mzaf_3128158768862105336.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-lakshay-arnav-16",
        "blend_id": "blend-lakshay-arnav",
        "song_id": "song-127",
        "source": "user_a",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-127",
          "title": "Feels",
          "artist_id": "artist-art_2",
          "album_name": "Feels - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/76/73/be/7673be7a-330b-c2cb-d3e9-c7b23405c6e9/195069954415_cover.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/d9/63/2e/d9632ee1-936f-16ab-e394-e0c0d75a029a/mzaf_7738894754779856792.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-lakshay-arnav-17",
        "blend_id": "blend-lakshay-arnav",
        "song_id": "song-128",
        "source": "user_a",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-128",
          "title": "Deadly",
          "artist_id": "artist-art_2",
          "album_name": "Deadly - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/2c/7d/f6/2c7df6c4-1b86-27fc-5d18-a752e4cad401/195266693810_cover.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/7a/e6/78/7ae67814-1236-3e6e-fa3c-eaa0072b8757/mzaf_4425406190946837734.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-lakshay-arnav-18",
        "blend_id": "blend-lakshay-arnav",
        "song_id": "song-129",
        "source": "user_a",
        "score": 81,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-129",
          "title": "Hills",
          "artist_id": "artist-art_2",
          "album_name": "Two Hearts Never Break the Same - EP",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/67/37/31/67373108-1018-da3f-7220-4515137e5e5e/859766525070_cover.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview112/v4/b7/d9/8f/b7d98f8e-a568-1ac2-0f64-f559fb52f7d3/mzaf_11216184518605929787.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-lakshay-arnav-19",
        "blend_id": "blend-lakshay-arnav",
        "song_id": "song-130",
        "source": "user_a",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-130",
          "title": "Foreigns",
          "artist_id": "artist-art_2",
          "album_name": "Not by Chance",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/ff/f9/49/fff94931-2476-9de6-7c74-ab60b67f29a7/artwork.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/db/8b/92/db8b9298-fcee-8a7b-4b4a-3bb5b4bef517/mzaf_2084018013656946056.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-lakshay-arnav-20",
        "blend_id": "blend-lakshay-arnav",
        "song_id": "song-131",
        "source": "user_b",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-131",
          "title": "Against All Odds",
          "artist_id": "artist-art_2",
          "album_name": "Hidden Gems - EP",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/24/77/cb/2477cbbb-563f-5ef1-9b05-299a4f34e5f1/859751714458_cover.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/78/35/02/78350236-c9e7-92ff-6e58-a49dd416901d/mzaf_11953071999364124967.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-lakshay-arnav-21",
        "blend_id": "blend-lakshay-arnav",
        "song_id": "song-132",
        "source": "user_b",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-132",
          "title": "Aadat",
          "artist_id": "artist-art_2",
          "album_name": "51 GLORIOUS DAYS",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/5b/f1/47/5bf147f4-09d8-12cb-94cb-66a359e88fbb/8903431130167_cover.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/68/7f/78/687f7828-ee0b-5bbc-b453-7f9984d27a01/mzaf_1331644591004086392.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-lakshay-arnav-22",
        "blend_id": "blend-lakshay-arnav",
        "song_id": "song-133",
        "source": "user_b",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-133",
          "title": "Bora Bora (feat. Ayra Starr)",
          "artist_id": "artist-art_2",
          "album_name": "The Brownprint",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/11/4c/c4/114cc4d9-1642-5810-c80a-7d288fa563f9/24UMGIM89732.rgb.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d2/41/cd/d241cd0b-db8f-1e4e-10f5-36470db51e27/mzaf_7544275443394744488.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-lakshay-arnav-23",
        "blend_id": "blend-lakshay-arnav",
        "song_id": "song-134",
        "source": "user_b",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-134",
          "title": "Final Thoughts",
          "artist_id": "artist-art_2",
          "album_name": "Two Hearts Never Break the Same - EP",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/67/37/31/67373108-1018-da3f-7220-4515137e5e5e/859766525070_cover.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview122/v4/79/b9/3d/79b93da7-681c-a0fd-8b09-9f8ee4321d96/mzaf_15343627148564824700.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-lakshay-arnav-24",
        "blend_id": "blend-lakshay-arnav",
        "song_id": "song-135",
        "source": "user_b",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-135",
          "title": "Losing Myself (feat. Gunna)",
          "artist_id": "artist-art_2",
          "album_name": "Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Video221/v4/be/e3/2e/bee32edc-2495-bdeb-ddd2-7e1c66f4304c/24UMGIM93678.crop.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://video-ssl.itunes.apple.com/itunes-assets/Video221/v4/88/6b/2e/886b2e30-a97a-5804-626c-b05a49899e86/mzvf_4919380921513409736.1920w.h264lc.U.p.m4v",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-lakshay-arnav-25",
        "blend_id": "blend-lakshay-arnav",
        "song_id": "song-136",
        "source": "user_b",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-136",
          "title": "Bora Bora (feat. Ayra Starr)",
          "artist_id": "artist-art_2",
          "album_name": "Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Video211/v4/8c/57/33/8c5733ef-9aab-466b-1692-c4b2ffe989de/24UMGIM99040.crop.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://video-ssl.itunes.apple.com/itunes-assets/Video221/v4/60/8b/f9/608bf985-0f28-26e4-e7ce-af3801721871/mzvf_13681305604643401939.1920w.h264lc.U.p.m4v",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-lakshay-arnav-26",
        "blend_id": "blend-lakshay-arnav",
        "song_id": "song-137",
        "source": "user_b",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-137",
          "title": "Bora Bora (feat. Ayra Starr)",
          "artist_id": "artist-art_2",
          "album_name": "Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Video221/v4/05/87/6b/05876b66-b721-be65-0db4-6f1192812a9d/24UMGIM93691.crop.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://video-ssl.itunes.apple.com/itunes-assets/Video221/v4/e0/c0/73/e0c073a1-693d-b37e-498e-34a5b57b4b93/mzvf_14598286019235687581.1920w.h264lc.U.p.m4v",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-lakshay-arnav-27",
        "blend_id": "blend-lakshay-arnav",
        "song_id": "song-138",
        "source": "user_b",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-138",
          "title": "To Be Continued...",
          "artist_id": "artist-art_2",
          "album_name": "Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Video211/v4/de/a8/80/dea880de-5225-ed78-18b5-5d5ae7bf9cfe/24UM1IM35944.crop.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://video-ssl.itunes.apple.com/itunes-assets/Video221/v4/07/56/36/075636f3-aefb-e22c-8a92-9a4b633d3a03/mzvf_48576961527216104.1920w.h264lc.U.p.m4v",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-lakshay-arnav-28",
        "blend_id": "blend-lakshay-arnav",
        "song_id": "song-139",
        "source": "user_b",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-139",
          "title": "After Midnight",
          "artist_id": "artist-art_2",
          "album_name": "Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Video211/v4/be/ce/4a/bece4a47-be0d-a958-3ec7-bd483695856f/24UM1IM05876.crop.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://video-ssl.itunes.apple.com/itunes-assets/Video221/v4/9e/0e/6c/9e0e6c63-66fb-6ca9-fdfd-905cdebf4a89/mzvf_3810073084217869972.1920w.h264lc.U.p.m4v",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_2",
            "name": "AP Dhillon",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/ac/00/5aac005f-9403-70e4-bce0-cf452017476e/197189606472.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      }
    ]
  },
  {
    "id": "blend-agrim-arnav",
    "userA": {
      "id": "user-agrim",
      "name": "Agrim Gupta",
      "username": "agrim_gupta",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Agrim",
      "bio": "Indie rock guitar solos & alternative hindi sounds.",
      "genres": [
        "Rock",
        "Indie",
        "Lo-Fi",
        "Acoustic"
      ],
      "score": 92,
      "status": "Listening to Kasoor"
    },
    "userB": {
      "id": "user-arnav",
      "name": "Arnav Verma",
      "username": "arnav_v",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Arnav",
      "bio": "Late night rock, classic bollywood & lofi jams.",
      "genres": [
        "Rock",
        "Lo-Fi",
        "Bollywood",
        "EDM"
      ],
      "score": 93,
      "status": "Playing Choo Lo"
    },
    "name": "Agrim Gupta & Arnav: Late Night Rock & Lo-Fi Melodies",
    "description": "Soulful alternative rock, guitar solos, atmospheric indie grooves, and mellow midnight chords.",
    "code": "BLEND-AA92",
    "score": 92,
    "cover": "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=600",
    "tags": [
      "Rock",
      "Lo-Fi",
      "Indie",
      "Late Night"
    ],
    "songs": [
      {
        "id": "bs-blend-agrim-arnav-1",
        "blend_id": "blend-agrim-arnav",
        "song_id": "song-149",
        "source": "both_like",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-149",
          "title": "Raabta",
          "artist_id": "artist-art_3",
          "album_name": "Agent Vinod (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/dc/a5/46/dca54628-5ca4-148c-d5c3-6219abc886e1/8902894698825_cover.jpg/400x400bb.jpg",
          "release_year": 2012,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8c/0d/d5/8c0dd542-884d-423e-e7d9-f32f4fdc4219/mzaf_8521687348942687843.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_3",
            "name": "Pritam",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/c7/43/3dc74387-e7f4-2342-397c-4cf2037c69a5/8902894623223_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-agrim-arnav-2",
        "blend_id": "blend-agrim-arnav",
        "song_id": "song-150",
        "source": "both_like",
        "score": 97,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-150",
          "title": "Shayad (From \"Love Aaj Kal\")",
          "artist_id": "artist-art_3",
          "album_name": "Shayad (From \"Love Aaj Kal\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/4d/7c/9e/4d7c9e55-4ed7-ee60-83c8-49bc452227b3/886448257929.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/69/08/d6/6908d60e-563f-5d07-9bb5-737c9d90b59d/mzaf_9263362903198979589.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_3",
            "name": "Pritam",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/c7/43/3dc74387-e7f4-2342-397c-4cf2037c69a5/8902894623223_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-agrim-arnav-3",
        "blend_id": "blend-agrim-arnav",
        "song_id": "song-151",
        "source": "both_like",
        "score": 97,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-151",
          "title": "Bulleya",
          "artist_id": "artist-art_3",
          "album_name": "Ae Dil Hai Mushkil (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/bc/6e/4d/bc6e4d0c-adec-b431-7b60-16f5689f9664/886446201597.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/84/b7/21/84b721f8-9a59-8f9c-b69b-3304eb4a3f2b/mzaf_10560826042811180310.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_3",
            "name": "Pritam",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/c7/43/3dc74387-e7f4-2342-397c-4cf2037c69a5/8902894623223_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-agrim-arnav-4",
        "blend_id": "blend-agrim-arnav",
        "song_id": "song-152",
        "source": "both_like",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-152",
          "title": "Tu Jaane Na",
          "artist_id": "artist-art_3",
          "album_name": "Ajab Prem Ki Ghazab Kahani (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/43/fb/d8/43fbd870-9a3b-ccd9-8866-2a2c6dc48287/8901854003792.jpg/400x400bb.jpg",
          "release_year": 2009,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a9/06/7e/a9067efd-0925-6087-71bd-11155c2d3289/mzaf_15735148284263193215.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_3",
            "name": "Pritam",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/c7/43/3dc74387-e7f4-2342-397c-4cf2037c69a5/8902894623223_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-agrim-arnav-5",
        "blend_id": "blend-agrim-arnav",
        "song_id": "song-153",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-153",
          "title": "Pee Loon",
          "artist_id": "artist-art_3",
          "album_name": "Once Upon a Time In Mumbaai (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/f3/d9/23/f3d92398-118c-10c9-2ef8-5f28cff344c2/8902894688512_cover.jpg/400x400bb.jpg",
          "release_year": 2010,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a7/01/44/a7014423-fbed-c623-aa04-41bc84215593/mzaf_11299150908396348912.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_3",
            "name": "Pritam",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/c7/43/3dc74387-e7f4-2342-397c-4cf2037c69a5/8902894623223_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-agrim-arnav-6",
        "blend_id": "blend-agrim-arnav",
        "song_id": "song-154",
        "source": "both_like",
        "score": 97,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-154",
          "title": "Subha Hone Na De",
          "artist_id": "artist-art_3",
          "album_name": "Desi Boyz (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/d0/44/05/d04405c9-20f8-f11a-fa14-8867e988a409/8902894697743_cover.jpg/400x400bb.jpg",
          "release_year": 2011,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f7/04/b0/f704b00f-31b5-b310-2c24-0359d3049aa6/mzaf_72235167749780642.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_3",
            "name": "Pritam",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/c7/43/3dc74387-e7f4-2342-397c-4cf2037c69a5/8902894623223_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-agrim-arnav-7",
        "blend_id": "blend-agrim-arnav",
        "song_id": "song-155",
        "source": "both_like",
        "score": 98,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-155",
          "title": "Pritam",
          "artist_id": "artist-art_3",
          "album_name": "Coke Studio Sessions: Season 3",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music/95/9f/9d/mzi.mzdapvhf.jpg/400x400bb.jpg",
          "release_year": 2010,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/66/92/ef/6692eff3-4e39-3dd0-7b1f-05da712b6b35/mzaf_164918302544198152.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_3",
            "name": "Pritam",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/c7/43/3dc74387-e7f4-2342-397c-4cf2037c69a5/8902894623223_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-agrim-arnav-8",
        "blend_id": "blend-agrim-arnav",
        "song_id": "song-156",
        "source": "both_like",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-156",
          "title": "Kya Mujhe Pyaar Hai",
          "artist_id": "artist-art_3",
          "album_name": "Woh Lamhe (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/23/f2/02/23f2021c-ae86-a637-ee5a-6e9e9b1bcc26/8902894601832_cover.jpg/400x400bb.jpg",
          "release_year": 2006,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2f/34/32/2f343228-df07-a771-8bf2-05011afa282c/mzaf_2073241524310681578.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_3",
            "name": "Pritam",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/c7/43/3dc74387-e7f4-2342-397c-4cf2037c69a5/8902894623223_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-agrim-arnav-9",
        "blend_id": "blend-agrim-arnav",
        "song_id": "song-157",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-157",
          "title": "Ilahi",
          "artist_id": "artist-art_3",
          "album_name": "Yeh Jawaani Hai Deewani (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/62/d6/74/62d67432-0670-631f-db6a-d4bac3adae4b/8902894353328_cover.jpg/400x400bb.jpg",
          "release_year": 2013,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/75/27/64/75276455-6751-e9d7-1187-b863a2ffefbc/mzaf_4313837125483855343.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_3",
            "name": "Pritam",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/c7/43/3dc74387-e7f4-2342-397c-4cf2037c69a5/8902894623223_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-agrim-arnav-10",
        "blend_id": "blend-agrim-arnav",
        "song_id": "song-158",
        "source": "both_like",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-158",
          "title": "Lat Lag Gayee",
          "artist_id": "artist-art_3",
          "album_name": "Race 2 (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/07/79/f6/0779f68f-462f-e8d5-7de1-84ca6be69888/8901854022311.jpg/400x400bb.jpg",
          "release_year": 2013,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/87/38/a4/8738a401-01da-b1a6-6731-e5f3d7c426ac/mzaf_17790103610232326737.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_3",
            "name": "Pritam",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/c7/43/3dc74387-e7f4-2342-397c-4cf2037c69a5/8902894623223_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-agrim-arnav-11",
        "blend_id": "blend-agrim-arnav",
        "song_id": "song-159",
        "source": "user_a",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-159",
          "title": "Janam Janam",
          "artist_id": "artist-art_3",
          "album_name": "Dilwale (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/dd/c8/ee/ddc8ee1d-baeb-0c8b-383f-1eb21bd172c2/886445593280.jpg/400x400bb.jpg",
          "release_year": 2015,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/4b/1c/75/4b1c7599-19a8-8579-fc48-0c01408e4b98/mzaf_16429554466082850436.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_3",
            "name": "Pritam",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/c7/43/3dc74387-e7f4-2342-397c-4cf2037c69a5/8902894623223_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-agrim-arnav-12",
        "blend_id": "blend-agrim-arnav",
        "song_id": "song-160",
        "source": "user_a",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-160",
          "title": "Kabira (Encore)",
          "artist_id": "artist-art_3",
          "album_name": "Yeh Jawaani Hai Deewani (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/62/d6/74/62d67432-0670-631f-db6a-d4bac3adae4b/8902894353328_cover.jpg/400x400bb.jpg",
          "release_year": 2013,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/21/58/5a/21585ab6-e922-7ecf-c5a7-485034d15ccd/mzaf_14190128101415650266.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_3",
            "name": "Pritam",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/c7/43/3dc74387-e7f4-2342-397c-4cf2037c69a5/8902894623223_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-agrim-arnav-13",
        "blend_id": "blend-agrim-arnav",
        "song_id": "song-161",
        "source": "user_a",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-161",
          "title": "Hawayein (From \"Jab Harry Met Sejal\")",
          "artist_id": "artist-art_3",
          "album_name": "Hawayein (From \"Jab Harry Met Sejal\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b6/7b/43/b67b4367-6b74-dcce-c168-3e79865cdbf6/886446668260.jpg/400x400bb.jpg",
          "release_year": 2017,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3d/31/13/3d311382-d94e-4f98-2437-1e5ca0440f27/mzaf_12854504686630749705.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_3",
            "name": "Pritam",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/c7/43/3dc74387-e7f4-2342-397c-4cf2037c69a5/8902894623223_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-agrim-arnav-14",
        "blend_id": "blend-agrim-arnav",
        "song_id": "song-162",
        "source": "user_a",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-162",
          "title": "Ye Ishq Hai",
          "artist_id": "artist-art_3",
          "album_name": "Jab We Met (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/c7/43/3dc74387-e7f4-2342-397c-4cf2037c69a5/8902894623223_cover.jpg/400x400bb.jpg",
          "release_year": 2005,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/03/05/e5/0305e587-259a-b430-8d63-e5e43b1715e8/mzaf_1397947645979200325.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_3",
            "name": "Pritam",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/c7/43/3dc74387-e7f4-2342-397c-4cf2037c69a5/8902894623223_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-agrim-arnav-15",
        "blend_id": "blend-agrim-arnav",
        "song_id": "song-163",
        "source": "user_a",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-163",
          "title": "Ye Tune Kya Kiya",
          "artist_id": "artist-art_3",
          "album_name": "Once Upon Ay Time In Mumbai Dobaara! (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/44/b8/f6/44b8f6f0-8d71-eef7-3176-691f761dacc8/8902894353991_cover.jpg/400x400bb.jpg",
          "release_year": 2013,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/98/de/6c/98de6cab-47e0-fb64-b3e3-abb5fc952ab2/mzaf_13316336267787214781.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_3",
            "name": "Pritam",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/c7/43/3dc74387-e7f4-2342-397c-4cf2037c69a5/8902894623223_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-agrim-arnav-16",
        "blend_id": "blend-agrim-arnav",
        "song_id": "song-164",
        "source": "user_a",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-164",
          "title": "Tum Hi Ho Bandhu",
          "artist_id": "artist-art_3",
          "album_name": "Cocktail (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/3d/dd/ec/3dddec12-be24-6746-f20b-24dd599e1b52/196871082891.jpg/400x400bb.jpg",
          "release_year": 2012,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/3f/d6/6a/3fd66ae7-a98f-713f-8be3-519955617db3/mzaf_17583571402367409544.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_3",
            "name": "Pritam",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/c7/43/3dc74387-e7f4-2342-397c-4cf2037c69a5/8902894623223_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-agrim-arnav-17",
        "blend_id": "blend-agrim-arnav",
        "song_id": "song-165",
        "source": "user_a",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-165",
          "title": "Zara Sa",
          "artist_id": "artist-art_3",
          "album_name": "Jannat (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e9/a3/cf/e9a3cf5e-09c3-3d6b-3bf2-c609475b6543/888880551801.jpg/400x400bb.jpg",
          "release_year": 2008,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4d/f5/c0/4df5c07a-53ff-8e08-5bf2-a102e0444f4d/mzaf_2883771190480476336.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_3",
            "name": "Pritam",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/c7/43/3dc74387-e7f4-2342-397c-4cf2037c69a5/8902894623223_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-agrim-arnav-18",
        "blend_id": "blend-agrim-arnav",
        "song_id": "song-166",
        "source": "user_a",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-166",
          "title": "Mauja Hi Mauja",
          "artist_id": "artist-art_3",
          "album_name": "Jab We Met (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/c7/43/3dc74387-e7f4-2342-397c-4cf2037c69a5/8902894623223_cover.jpg/400x400bb.jpg",
          "release_year": 2005,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/04/1d/09/041d09d7-a360-21c2-c4e3-a5378f0db855/mzaf_12873879781101561989.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_3",
            "name": "Pritam",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/c7/43/3dc74387-e7f4-2342-397c-4cf2037c69a5/8902894623223_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-agrim-arnav-19",
        "blend_id": "blend-agrim-arnav",
        "song_id": "song-167",
        "source": "user_a",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-167",
          "title": "Ik Vaari Aa",
          "artist_id": "artist-art_3",
          "album_name": "Raabta (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/9b/83/b4/9b83b42b-0716-95cf-60f3-701ec9464ada/8902894359023_cover.jpg/400x400bb.jpg",
          "release_year": 2017,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b2/77/ef/b277efc8-9a1f-63c6-0500-5022537a32c8/mzaf_7391756308994786652.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_3",
            "name": "Pritam",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/c7/43/3dc74387-e7f4-2342-397c-4cf2037c69a5/8902894623223_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-agrim-arnav-20",
        "blend_id": "blend-agrim-arnav",
        "song_id": "song-168",
        "source": "user_b",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-168",
          "title": "Bulleya",
          "artist_id": "artist-art_3",
          "album_name": "Ae Dil Hai Mushkil (Deluxe Edition) [Original Motion Picture Soundtrack]",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/43/3c/7a/433c7a84-116b-4001-115e-c8e34d57ebd0/886446235608.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f7/fb/eb/f7fbebc2-79ac-cc39-511f-1fdf1bc223db/mzaf_16891051135732880107.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_3",
            "name": "Pritam",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/c7/43/3dc74387-e7f4-2342-397c-4cf2037c69a5/8902894623223_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-agrim-arnav-21",
        "blend_id": "blend-agrim-arnav",
        "song_id": "song-169",
        "source": "user_b",
        "score": 82,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-169",
          "title": "What Jhumka ? (From \"Rocky Aur Rani Kii Prem Kahaani\")",
          "artist_id": "artist-art_3",
          "album_name": "What Jhumka ? (From \"Rocky Aur Rani Kii Prem Kahaani\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/2d/a1/b8/2da1b888-ff70-edc8-1c2e-01d251a5ca10/197189341342.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/93/ba/25/93ba25e4-40f1-7a27-0045-382fbc9b5995/mzaf_14137462857523698264.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_3",
            "name": "Pritam",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/c7/43/3dc74387-e7f4-2342-397c-4cf2037c69a5/8902894623223_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-agrim-arnav-22",
        "blend_id": "blend-agrim-arnav",
        "song_id": "song-170",
        "source": "user_b",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-170",
          "title": "Deva Deva (From \"Brahmastra\")",
          "artist_id": "artist-art_3",
          "album_name": "Deva Deva (From \"Brahmastra\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/68/72/f9/6872f95d-9c56-beb8-2768-a5c07c304ee6/196589383044.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/24/61/2a/24612a7d-c42b-90a5-c980-07f4db2eee6f/mzaf_4575238190575326306.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_3",
            "name": "Pritam",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/c7/43/3dc74387-e7f4-2342-397c-4cf2037c69a5/8902894623223_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-agrim-arnav-23",
        "blend_id": "blend-agrim-arnav",
        "song_id": "song-171",
        "source": "user_b",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-171",
          "title": "Shayad",
          "artist_id": "artist-art_3",
          "album_name": "Love Aaj Kal (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/65/3a/63/653a634d-0193-c0f2-5d20-f3a3940ff21e/886448303862.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a8/46/e3/a846e37a-a9e9-930b-e6d7-ab95d97b5a0f/mzaf_1227303989501357152.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_3",
            "name": "Pritam",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/c7/43/3dc74387-e7f4-2342-397c-4cf2037c69a5/8902894623223_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-agrim-arnav-24",
        "blend_id": "blend-agrim-arnav",
        "song_id": "song-172",
        "source": "user_b",
        "score": 81,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-172",
          "title": "Tera Mera Rishta - New Version",
          "artist_id": "artist-art_3",
          "album_name": "Awarapan 2 (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/41/14/be/4114be84-436d-73b3-a10b-60ed9ae7c6c6/196874692820.jpg/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/24/df/55/24df558b-24b6-30e8-8575-d6518766b9cd/mzaf_9670380192117549069.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_3",
            "name": "Pritam",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/c7/43/3dc74387-e7f4-2342-397c-4cf2037c69a5/8902894623223_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-agrim-arnav-25",
        "blend_id": "blend-agrim-arnav",
        "song_id": "song-173",
        "source": "user_b",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-173",
          "title": "Subhanallah",
          "artist_id": "artist-art_3",
          "album_name": "Yeh Jawaani Hai Deewani (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/62/d6/74/62d67432-0670-631f-db6a-d4bac3adae4b/8902894353328_cover.jpg/400x400bb.jpg",
          "release_year": 2013,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/df/2d/0a/df2d0a46-8d30-7c00-b64b-b19b97dfc4ce/mzaf_7794898740509468514.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_3",
            "name": "Pritam",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/c7/43/3dc74387-e7f4-2342-397c-4cf2037c69a5/8902894623223_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-agrim-arnav-26",
        "blend_id": "blend-agrim-arnav",
        "song_id": "song-174",
        "source": "user_b",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-174",
          "title": "Channa Mereya",
          "artist_id": "artist-art_3",
          "album_name": "Ae Dil Hai Mushkil (Deluxe Edition) [Original Motion Picture Soundtrack]",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/43/3c/7a/433c7a84-116b-4001-115e-c8e34d57ebd0/886446235608.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d3/ee/34/d3ee34f7-35d6-2cb6-f3b4-fd159fdbb0f2/mzaf_14379253252942846000.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_3",
            "name": "Pritam",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/c7/43/3dc74387-e7f4-2342-397c-4cf2037c69a5/8902894623223_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-agrim-arnav-27",
        "blend_id": "blend-agrim-arnav",
        "song_id": "song-175",
        "source": "user_b",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-175",
          "title": "Kesariya",
          "artist_id": "artist-art_3",
          "album_name": "Brahmastra (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/01/ef/35/01ef35ac-c046-656c-638f-928c4af51c8d/196589554871.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/21/4e/c3/214ec337-5c13-fdbf-e7dd-2738f2f9d3e2/mzaf_5009421294700453120.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_3",
            "name": "Pritam",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/c7/43/3dc74387-e7f4-2342-397c-4cf2037c69a5/8902894623223_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-agrim-arnav-28",
        "blend_id": "blend-agrim-arnav",
        "song_id": "song-176",
        "source": "user_b",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-176",
          "title": "Hua Main",
          "artist_id": "artist-art_3",
          "album_name": "ANIMAL (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/db/ad/5e/dbad5e8b-0bee-d962-92d4-021c90e375ac/8902894362092_cover.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c5/18/4b/c5184b91-7e03-b2e0-f0e9-3465533c8130/mzaf_2284209951580353883.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_3",
            "name": "Pritam",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/c7/43/3dc74387-e7f4-2342-397c-4cf2037c69a5/8902894623223_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      }
    ]
  },
  {
    "id": "blend-prashant-hazel",
    "userA": {
      "id": "user-prashant",
      "name": "Prashant Narayan (P³H)",
      "username": "prashant_k",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Prashant",
      "bio": "Bollywood, Lo-Fi & EDM enthusiast. Music is therapy.",
      "genres": [
        "Bollywood",
        "Lo-Fi",
        "EDM",
        "Pop"
      ],
      "score": 98,
      "status": "Listening to Kesariya"
    },
    "userB": {
      "id": "user-hazel",
      "name": "Hazel Kaur",
      "username": "hazel_vibes",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Hazel",
      "bio": "Indie acoustic, romantic melodies & soulful pop.",
      "genres": [
        "Indie",
        "Acoustic",
        "Pop",
        "Bollywood"
      ],
      "score": 95,
      "status": "Listening to Baarishein"
    },
    "name": "Prashant Narayan (P³H) & Hazel: Romantic Duets & Monsoon Coffee",
    "description": "Soulful romantic tracks, acoustic ballads, and soothing rainy day melodies.",
    "code": "BLEND-PH91",
    "score": 91,
    "cover": "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=600",
    "tags": [
      "Romantic",
      "Bollywood",
      "Acoustic"
    ],
    "songs": [
      {
        "id": "bs-blend-prashant-hazel-1",
        "blend_id": "blend-prashant-hazel",
        "song_id": "song-186",
        "source": "both_like",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-186",
          "title": "Nagada Sang Dhol",
          "artist_id": "artist-art_4",
          "album_name": "Goliyon Ki Raasleela Ram-Leela (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/0a/c2/6a/0ac26af9-78c9-d0f2-9292-316925bed3d8/196871079914.jpg/400x400bb.jpg",
          "release_year": 2013,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/9d/61/f8/9d61f83f-aa69-c546-c815-3004b90164b3/mzaf_2767219084759408058.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_4",
            "name": "Shreya Ghoshal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-hazel-2",
        "blend_id": "blend-prashant-hazel",
        "song_id": "song-187",
        "source": "both_like",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-187",
          "title": "Ishq Hua",
          "artist_id": "artist-art_4",
          "album_name": "Aaja Nachle (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/0f/77/7a/0f777a59-0a16-89d5-7273-d6de038ae7c0/849486005808_cover.jpg/400x400bb.jpg",
          "release_year": 2004,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a9/73/9e/a9739ee0-8e52-a9a5-ce6a-bab23984e366/mzaf_10586314019136888132.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_4",
            "name": "Shreya Ghoshal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-hazel-3",
        "blend_id": "blend-prashant-hazel",
        "song_id": "song-188",
        "source": "both_like",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-188",
          "title": "Jeene Laga Hoon",
          "artist_id": "artist-art_4",
          "album_name": "Ramaiya Vastavaiya (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/0c/f4/ac/0cf4acd9-9510-3c12-b453-50021a4985ec/8901854027637.jpg/400x400bb.jpg",
          "release_year": 2010,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/6c/42/27/6c42274a-832c-9c1b-b955-5328aa0e91b6/mzaf_14885254077776408990.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_4",
            "name": "Shreya Ghoshal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-hazel-4",
        "blend_id": "blend-prashant-hazel",
        "song_id": "song-189",
        "source": "both_like",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-189",
          "title": "Hasi (Female Version)",
          "artist_id": "artist-art_4",
          "album_name": "Hamari Adhuri Kahani (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/28/94/26/28942687-425c-d8d0-4284-3a54e4d1170b/886445273656.jpg/400x400bb.jpg",
          "release_year": 2015,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/80/fc/bb/80fcbb3b-2926-fce3-8a94-1f3e75d405ef/mzaf_5129663069638421628.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_4",
            "name": "Shreya Ghoshal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-hazel-5",
        "blend_id": "blend-prashant-hazel",
        "song_id": "song-190",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-190",
          "title": "Chikni Chameli",
          "artist_id": "artist-art_4",
          "album_name": "Agneepath (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/ec/25/8a/ec258a58-4047-3a3e-9da4-9dcad1157c79/886443303317.jpg/400x400bb.jpg",
          "release_year": 2011,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a3/9e/d7/a39ed7ef-c701-852b-c3fe-1a272c2f628a/mzaf_6941640775895803860.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_4",
            "name": "Shreya Ghoshal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-hazel-6",
        "blend_id": "blend-prashant-hazel",
        "song_id": "song-191",
        "source": "both_like",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-191",
          "title": "Manwa Laage",
          "artist_id": "artist-art_4",
          "album_name": "Happy New Year (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/b9/70/67/b9706751-6c69-66d5-e20e-a0e58c9f3122/8902894356312_cover.jpg/400x400bb.jpg",
          "release_year": 2014,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/a6/5c/42/a65c4221-d239-c1d6-36cd-3d79f38dffa2/mzaf_16395363355344790552.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_4",
            "name": "Shreya Ghoshal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-hazel-7",
        "blend_id": "blend-prashant-hazel",
        "song_id": "song-192",
        "source": "both_like",
        "score": 97,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-192",
          "title": "Teri Meri",
          "artist_id": "artist-art_4",
          "album_name": "Bodyguard (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/33/0a/b5/330ab537-2408-e167-867c-7c4d15430fd6/8902894696722_cover.jpg/400x400bb.jpg",
          "release_year": 2011,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/81/f2/4e/81f24e28-6e30-a24f-cb8b-80b8171617c8/mzaf_15773067929360949473.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_4",
            "name": "Shreya Ghoshal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-hazel-8",
        "blend_id": "blend-prashant-hazel",
        "song_id": "song-193",
        "source": "both_like",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-193",
          "title": "Sunn Raha Hai (Female Version)",
          "artist_id": "artist-art_4",
          "album_name": "Aashiqui 2 (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/bb/23/ee/bb23eeed-0c35-4f1d-2b11-485622777ae4/8902894353007_cover.jpg/400x400bb.jpg",
          "release_year": 2013,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f7/c6/78/f7c678f7-f477-294d-b821-1aebf9e3be8a/mzaf_6992444648096213882.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_4",
            "name": "Shreya Ghoshal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-hazel-9",
        "blend_id": "blend-prashant-hazel",
        "song_id": "song-194",
        "source": "both_like",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-194",
          "title": "Ghoomar",
          "artist_id": "artist-art_4",
          "album_name": "Padmaavat (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/1b/19/26/1b192691-0179-73ab-3ed7-ae2b923ca71a/8902894360005_cover.jpg/400x400bb.jpg",
          "release_year": 2017,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d9/c9/40/d9c94030-237c-1acf-4bff-a8ea8f9abaa8/mzaf_3319838461581527542.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_4",
            "name": "Shreya Ghoshal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-hazel-10",
        "blend_id": "blend-prashant-hazel",
        "song_id": "song-195",
        "source": "both_like",
        "score": 98,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-195",
          "title": "Main Agar Kahoon",
          "artist_id": "artist-art_4",
          "album_name": "Om Shanti Om (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/4c/16/13/4c161318-5bf1-ea55-774d-2f55e2361d10/8902894623179_cover.jpg/400x400bb.jpg",
          "release_year": 2007,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/6f/c6/6d/6fc66d9a-e830-b08a-ffe1-b67ed7d991e5/mzaf_5170129302151051752.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_4",
            "name": "Shreya Ghoshal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-hazel-11",
        "blend_id": "blend-prashant-hazel",
        "song_id": "song-196",
        "source": "user_a",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-196",
          "title": "Samajavaragamana (Female Version)",
          "artist_id": "artist-art_4",
          "album_name": "Ala Vaikunthapurramuloo (Original Motion Pictures Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/46/14/df/4614df1c-3f61-6bf5-5c3e-ee304895cfca/cover.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/eb/cc/7e/ebcc7e09-f96d-a40d-670b-85bbab4bab99/mzaf_15050680266447150218.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_4",
            "name": "Shreya Ghoshal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-hazel-12",
        "blend_id": "blend-prashant-hazel",
        "song_id": "song-197",
        "source": "user_a",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-197",
          "title": "Radha",
          "artist_id": "artist-art_4",
          "album_name": "Student of the Year (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/fe/27/2f/fe272f90-3bf9-b6e3-ffba-7068e9958c9c/886443601017.jpg/400x400bb.jpg",
          "release_year": 2012,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fd/6b/5e/fd6b5ed1-1da6-f85b-7457-494ceeeaa227/mzaf_1808157577858544095.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_4",
            "name": "Shreya Ghoshal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-hazel-13",
        "blend_id": "blend-prashant-hazel",
        "song_id": "song-198",
        "source": "user_a",
        "score": 82,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-198",
          "title": "Ghar More Pardesiya",
          "artist_id": "artist-art_4",
          "album_name": "Kalank (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/4e/39/49/4e3949f3-d59d-4295-4bb2-036269f9a88f/8718857678083.png/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/74/0f/8f/740f8feb-de29-2bd2-efcf-268a88869cd0/mzaf_10316527819355936433.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_4",
            "name": "Shreya Ghoshal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-hazel-14",
        "blend_id": "blend-prashant-hazel",
        "song_id": "song-199",
        "source": "user_a",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-199",
          "title": "Khabar Nahin",
          "artist_id": "artist-art_4",
          "album_name": "Dostana (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/c6/9b/79/c69b795c-b12a-00c2-e520-7699cdc59b94/888880739896.jpg/400x400bb.jpg",
          "release_year": 2008,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b6/fa/9b/b6fa9b12-5721-f184-6f94-4eebd4ce4ed8/mzaf_12962581299496450805.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_4",
            "name": "Shreya Ghoshal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-hazel-15",
        "blend_id": "blend-prashant-hazel",
        "song_id": "song-200",
        "source": "user_a",
        "score": 88,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-200",
          "title": "Ve Kamleya (From \"Rocky Aur Rani Kii Prem Kahaani\")",
          "artist_id": "artist-art_4",
          "album_name": "Ve Kamleya (From \"Rocky Aur Rani Kii Prem Kahaani\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f0/75/ba/f075baf5-de5c-5c1b-8ad9-2eab666d1ea6/197189415388.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/30/af/79/30af790f-5576-5307-e436-29e949ae6388/mzaf_3370475763365409547.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_4",
            "name": "Shreya Ghoshal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-hazel-16",
        "blend_id": "blend-prashant-hazel",
        "song_id": "song-201",
        "source": "user_a",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-201",
          "title": "Piya O Re Piya",
          "artist_id": "artist-art_4",
          "album_name": "Tere Naal Love Ho Gaya (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/2a/b9/df/2ab9dfce-fafb-1237-cc7e-7e34fb9e7a9f/8901854017904.jpg/400x400bb.jpg",
          "release_year": 2012,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3a/16/9e/3a169e57-c4e3-87c5-d964-e284a7e225e9/mzaf_12464402485700211998.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_4",
            "name": "Shreya Ghoshal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-hazel-17",
        "blend_id": "blend-prashant-hazel",
        "song_id": "song-202",
        "source": "user_a",
        "score": 81,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-202",
          "title": "Dil Dooba",
          "artist_id": "artist-art_4",
          "album_name": "Khakee (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/78/ae/f7/78aef78b-9372-5f6f-7c74-9de4c49c8c66/8902894116817_cover.jpg/400x400bb.jpg",
          "release_year": 2003,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/a7/76/54/a776545b-9f90-cc7a-492b-371357a974db/mzaf_1280967401337204402.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_4",
            "name": "Shreya Ghoshal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-hazel-18",
        "blend_id": "blend-prashant-hazel",
        "song_id": "song-203",
        "source": "user_a",
        "score": 81,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-203",
          "title": "Guli Mata (feat. Rajat Nagpal)",
          "artist_id": "artist-art_4",
          "album_name": "Guli Mata (feat. Rajat Nagpal) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/31/58/7e/31587e97-e360-39ec-0bb0-e8480b1f4735/196922516696_Cover.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/d3/51/f0/d351f0ab-e3f7-4b47-b4f9-883cbeed041d/mzaf_18259929962749104322.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_4",
            "name": "Shreya Ghoshal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-hazel-19",
        "blend_id": "blend-prashant-hazel",
        "song_id": "song-204",
        "source": "user_a",
        "score": 84,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-204",
          "title": "Bahara",
          "artist_id": "artist-art_4",
          "album_name": "I Hate Luv Storys (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a7/92/20/a7922048-2338-074c-17f4-5318e9097577/884977629200.jpg/400x400bb.jpg",
          "release_year": 2010,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/91/79/e6/9179e6e2-57d7-1d48-499f-87ed4f7b17b0/mzaf_1038007058879769956.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_4",
            "name": "Shreya Ghoshal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-hazel-20",
        "blend_id": "blend-prashant-hazel",
        "song_id": "song-205",
        "source": "user_b",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-205",
          "title": "Barso Re",
          "artist_id": "artist-art_4",
          "album_name": "Guru (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/8d/8c/69/8d8c697e-f108-9e69-0cb1-475b45ab26a8/886970389020.jpg/400x400bb.jpg",
          "release_year": 2006,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/64/c9/32/64c932f0-4109-6760-2002-130797769cff/mzaf_3510266217199157761.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_4",
            "name": "Shreya Ghoshal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-hazel-21",
        "blend_id": "blend-prashant-hazel",
        "song_id": "song-206",
        "source": "user_b",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-206",
          "title": "Shukran Allah",
          "artist_id": "artist-art_4",
          "album_name": "Kurbaan (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/2f/46/a8/2f46a861-e694-80e9-8a31-027977af95c7/884977367751.jpg/400x400bb.jpg",
          "release_year": 2009,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c3/95/bf/c395bfb4-81ec-8b11-0e13-0d908a39f36e/mzaf_8472382234280554134.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_4",
            "name": "Shreya Ghoshal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-hazel-22",
        "blend_id": "blend-prashant-hazel",
        "song_id": "song-207",
        "source": "user_b",
        "score": 88,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-207",
          "title": "Deewangi Deewangi",
          "artist_id": "artist-art_4",
          "album_name": "Om Shanti Om (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/4c/16/13/4c161318-5bf1-ea55-774d-2f55e2361d10/8902894623179_cover.jpg/400x400bb.jpg",
          "release_year": 2005,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f4/5b/bb/f45bbb00-f83b-b5ef-cad0-3b3b38ffbc93/mzaf_7548587024638479035.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_4",
            "name": "Shreya Ghoshal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-hazel-23",
        "blend_id": "blend-prashant-hazel",
        "song_id": "song-208",
        "source": "user_b",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-208",
          "title": "Slow Motion",
          "artist_id": "artist-art_4",
          "album_name": "Bharat (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/32/39/e2/3239e2fd-5cc1-404c-525c-c1d80be47b7b/8902894360784_cover.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/b9/2f/57/b92f5717-7b37-5a87-2b78-281d23637e14/mzaf_14666144876660835747.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_4",
            "name": "Shreya Ghoshal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-hazel-24",
        "blend_id": "blend-prashant-hazel",
        "song_id": "song-209",
        "source": "user_b",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-209",
          "title": "Yeh Aaina",
          "artist_id": "artist-art_4",
          "album_name": "Kabir Singh (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/f6/70/84/f6708434-0123-ff36-0ac3-7401e8cf0f94/8902894360807_cover.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/bb/9c/f8/bb9cf8c0-3fd0-c608-72ec-309b70a68aaf/mzaf_14163626377741303613.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_4",
            "name": "Shreya Ghoshal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-hazel-25",
        "blend_id": "blend-prashant-hazel",
        "song_id": "song-210",
        "source": "user_b",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-210",
          "title": "Yimmy Yimmy (feat. Jacqueline Fernandez)",
          "artist_id": "artist-art_4",
          "album_name": "Yimmy Yimmy (feat. Jacqueline Fernandez) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c2/8b/22/c28b22f1-453b-4599-22c1-c07b80e1d584/196922860300_Cover.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview122/v4/9e/e7/eb/9ee7eb9a-6f4a-a4f4-027f-54de39d5212c/mzaf_2142266433084167780.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_4",
            "name": "Shreya Ghoshal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-hazel-26",
        "blend_id": "blend-prashant-hazel",
        "song_id": "song-211",
        "source": "user_b",
        "score": 81,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-211",
          "title": "Kaise Mujhe",
          "artist_id": "artist-art_4",
          "album_name": "Ghajini (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/b1/2a/54/b12a5476-65db-75b9-be67-611bede2596e/8902894628464_cover.jpg/400x400bb.jpg",
          "release_year": 2008,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/79/06/f9/7906f941-9418-84fe-cee3-c127d60ad017/mzaf_5871060890045161576.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_4",
            "name": "Shreya Ghoshal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-hazel-27",
        "blend_id": "blend-prashant-hazel",
        "song_id": "song-212",
        "source": "user_b",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-212",
          "title": "Main Hoon Na",
          "artist_id": "artist-art_4",
          "album_name": "Main Hoon Na (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/da/e5/1c/dae51cac-d526-1dc3-5bcc-3d1418fa5fc5/8902894117388_cover.jpg/400x400bb.jpg",
          "release_year": 2004,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/82/9b/af/829baff1-3b06-0668-3d68-5d5857eeefbb/mzaf_14251817376458981190.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_4",
            "name": "Shreya Ghoshal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-prashant-hazel-28",
        "blend_id": "blend-prashant-hazel",
        "song_id": "song-213",
        "source": "user_b",
        "score": 84,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-213",
          "title": "Raat Bhar",
          "artist_id": "artist-art_4",
          "album_name": "Heropanti (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3f/e1/dd/3fe1dd34-e0bb-3285-38c5-f58dba4db008/8902894355759_cover.jpg/400x400bb.jpg",
          "release_year": 2014,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/ab/ce/13/abce13de-6da9-a8f7-2c8d-ef34aced68c9/mzaf_17137067069161220090.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_4",
            "name": "Shreya Ghoshal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/e8/d9/34e8d9f5-c68b-9e26-95e8-d9dd74ad9957/8909024120652.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      }
    ]
  },
  {
    "id": "blend-rohan-ananya",
    "userA": {
      "id": "user-rohan",
      "name": "Rohan Sharma",
      "username": "rohan_s",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Rohan",
      "bio": "90s kid with 2020s streaming playlists.",
      "genres": [
        "Bollywood",
        "Pop",
        "Acoustic"
      ],
      "score": 89,
      "status": "Playing Tum Hi Ho"
    },
    "userB": {
      "id": "user-ananya",
      "name": "Ananya Verma",
      "username": "ananya_v",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Ananya",
      "bio": "Curating soundtracks for every mood.",
      "genres": [
        "Pop",
        "Bollywood",
        "Indie"
      ],
      "score": 89,
      "status": "Listening to Chaleya"
    },
    "name": "Rohan & Ananya: Modern Bollywood Pop & Chartbusters",
    "description": "Top trending Bollywood hits, radio pop favorites, and high-energy singalongs.",
    "code": "BLEND-RA89",
    "score": 89,
    "cover": "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600",
    "tags": [
      "Bollywood",
      "Pop",
      "Chartbusters"
    ],
    "songs": [
      {
        "id": "bs-blend-rohan-ananya-1",
        "blend_id": "blend-rohan-ananya",
        "song_id": "song-223",
        "source": "both_like",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-223",
          "title": "Yeh Jo Des Hai Tera",
          "artist_id": "artist-art_5",
          "album_name": "Swades (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/4d/29/cc/4d29ccc6-7ced-c6d2-89c8-9af1b808fc63/8902894118262_cover.jpg/400x400bb.jpg",
          "release_year": 2004,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/b4/1d/e2/b41de2f6-cc8c-8231-5a90-4f5efbaca2fe/mzaf_8843962521914646648.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_5",
            "name": "A. R. Rahman",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a8/92/ca/a892ca65-89ae-7ce3-ce08-e5aef83cfd11/00602527009230.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-rohan-ananya-2",
        "blend_id": "blend-rohan-ananya",
        "song_id": "song-224",
        "source": "both_like",
        "score": 98,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-224",
          "title": "Nadaan Parinde",
          "artist_id": "artist-art_5",
          "album_name": "Rockstar (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/56/ac/41/56ac41f7-99f3-3eae-3b07-443167292c4e/8902894697408_cover.jpg/400x400bb.jpg",
          "release_year": 2011,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/57/52/53/57525390-c18f-7001-8d07-3f0acd0336da/mzaf_16914964021963184197.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_5",
            "name": "A. R. Rahman",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a8/92/ca/a892ca65-89ae-7ce3-ce08-e5aef83cfd11/00602527009230.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-rohan-ananya-3",
        "blend_id": "blend-rohan-ananya",
        "song_id": "song-225",
        "source": "both_like",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-225",
          "title": "Rang De Basanti",
          "artist_id": "artist-art_5",
          "album_name": "Rang De Basanti (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/91/2c/6c/912c6c29-bbec-e560-0088-0cdd4201359a/888880944825.jpg/400x400bb.jpg",
          "release_year": 2005,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c9/52/23/c952239c-4daa-bf7f-44d1-4300e7abb66a/mzaf_7622546876988267295.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_5",
            "name": "A. R. Rahman",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a8/92/ca/a892ca65-89ae-7ce3-ce08-e5aef83cfd11/00602527009230.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-rohan-ananya-4",
        "blend_id": "blend-rohan-ananya",
        "song_id": "song-226",
        "source": "both_like",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-226",
          "title": "Raanjhanaa",
          "artist_id": "artist-art_5",
          "album_name": "Raanjhanaa (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/9e/72/a0/9e72a0e7-eb6f-e576-47b1-2ae26a007dac/886444018869.jpg/400x400bb.jpg",
          "release_year": 2013,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c3/98/81/c3988147-cb96-151b-8255-c3270ddc2aed/mzaf_15194214680626905718.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_5",
            "name": "A. R. Rahman",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a8/92/ca/a892ca65-89ae-7ce3-ce08-e5aef83cfd11/00602527009230.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-rohan-ananya-5",
        "blend_id": "blend-rohan-ananya",
        "song_id": "song-227",
        "source": "both_like",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-227",
          "title": "The Humma Song",
          "artist_id": "artist-art_5",
          "album_name": "OK Jaanu (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b0/f7/81/b0f78164-e057-e185-da9d-ea90f7251345/886446309835.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/70/0b/40/700b40b3-5738-fd92-d23b-de20559f0f13/mzaf_15442463782285770616.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_5",
            "name": "A. R. Rahman",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a8/92/ca/a892ca65-89ae-7ce3-ce08-e5aef83cfd11/00602527009230.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-rohan-ananya-6",
        "blend_id": "blend-rohan-ananya",
        "song_id": "song-228",
        "source": "both_like",
        "score": 97,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-228",
          "title": "Nenjukkule",
          "artist_id": "artist-art_5",
          "album_name": "Kadal (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/40/94/2e/40942ea9-62d8-7c4b-7e1e-0d2c7f382fd3/886443785922.jpg/400x400bb.jpg",
          "release_year": 2012,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/5b/73/a3/5b73a3ee-2ed9-9943-2186-995843f623e3/mzaf_12205277662092980932.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_5",
            "name": "A. R. Rahman",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a8/92/ca/a892ca65-89ae-7ce3-ce08-e5aef83cfd11/00602527009230.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-rohan-ananya-7",
        "blend_id": "blend-rohan-ananya",
        "song_id": "song-229",
        "source": "both_like",
        "score": 98,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-229",
          "title": "Jai Ho! (You Are My Destiny) [feat. Nicole Scherzinger]",
          "artist_id": "artist-art_5",
          "album_name": "Doll Domination - The Mini Collection - EP",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/90/f1/f5/90f1f50d-b431-d962-9eb4-cfcc99fc2462/09UMGIM05272.rgb.jpg/400x400bb.jpg",
          "release_year": 2009,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3d/45/9a/3d459aba-e7d5-e84d-1de8-1e620a28d6be/mzaf_2207201747278984286.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_5",
            "name": "A. R. Rahman",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a8/92/ca/a892ca65-89ae-7ce3-ce08-e5aef83cfd11/00602527009230.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-rohan-ananya-8",
        "blend_id": "blend-rohan-ananya",
        "song_id": "song-230",
        "source": "both_like",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-230",
          "title": "Roobaroo",
          "artist_id": "artist-art_5",
          "album_name": "Rang De Basanti (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/91/2c/6c/912c6c29-bbec-e560-0088-0cdd4201359a/888880944825.jpg/400x400bb.jpg",
          "release_year": 2005,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8b/85/4d/8b854d26-a52a-0f83-4553-28be3647abec/mzaf_9536950054419619173.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_5",
            "name": "A. R. Rahman",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a8/92/ca/a892ca65-89ae-7ce3-ce08-e5aef83cfd11/00602527009230.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-rohan-ananya-9",
        "blend_id": "blend-rohan-ananya",
        "song_id": "song-231",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-231",
          "title": "Jashn-E-Bahaaraa",
          "artist_id": "artist-art_5",
          "album_name": "Jodhaa Akbar (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/25/ad/89/25ad8924-f933-e7fd-a0aa-17305e14eb2d/886448872016.jpg/400x400bb.jpg",
          "release_year": 2001,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/00/e9/75/00e975c7-13dd-9a94-d524-7d6332571359/mzaf_1322653884825135522.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_5",
            "name": "A. R. Rahman",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a8/92/ca/a892ca65-89ae-7ce3-ce08-e5aef83cfd11/00602527009230.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-rohan-ananya-10",
        "blend_id": "blend-rohan-ananya",
        "song_id": "song-232",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-232",
          "title": "Chikiri Chikiri (From \"Peddi\") [TELUGU]",
          "artist_id": "artist-art_5",
          "album_name": "Chikiri Chikiri (From \"Peddi\") [TELUGU] - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/8e/b8/61/8eb86197-d301-56f8-5f64-554863036a35/8903431148735_cover.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/64/ac/d9/64acd930-caef-3851-12b9-869fb0f73c45/mzaf_3377576364396287437.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_5",
            "name": "A. R. Rahman",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a8/92/ca/a892ca65-89ae-7ce3-ce08-e5aef83cfd11/00602527009230.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-rohan-ananya-11",
        "blend_id": "blend-rohan-ananya",
        "song_id": "song-233",
        "source": "user_a",
        "score": 88,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-233",
          "title": "Radha Kaise Na Jale",
          "artist_id": "artist-art_5",
          "album_name": "Lagaan (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/41/5b/88/415b88d2-00fc-2f74-fe21-f2d4b6f6ec5a/888880946072.jpg/400x400bb.jpg",
          "release_year": 2001,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7e/9d/e7/7e9de780-6a14-599e-9628-985e81071de9/mzaf_5821156944310728285.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_5",
            "name": "A. R. Rahman",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a8/92/ca/a892ca65-89ae-7ce3-ce08-e5aef83cfd11/00602527009230.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-rohan-ananya-12",
        "blend_id": "blend-rohan-ananya",
        "song_id": "song-234",
        "source": "user_a",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-234",
          "title": "Ishq Bina",
          "artist_id": "artist-art_5",
          "album_name": "Taal (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/e4/6d/a1/e46da195-d6c9-8a99-cb2d-1b20cbc6ce04/8901854004515.jpg/400x400bb.jpg",
          "release_year": 1999,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/52/66/9f/52669f9d-d401-8a4c-9993-d6cfe01df2bb/mzaf_888573462831177056.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_5",
            "name": "A. R. Rahman",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a8/92/ca/a892ca65-89ae-7ce3-ce08-e5aef83cfd11/00602527009230.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-rohan-ananya-13",
        "blend_id": "blend-rohan-ananya",
        "song_id": "song-235",
        "source": "user_a",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-235",
          "title": "Ee Hridayam",
          "artist_id": "artist-art_5",
          "album_name": "Yemaaya Chesave (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/73/e1/a1/73e1a17c-336b-b085-8382-f95bc41da42d/884977490596.jpg/400x400bb.jpg",
          "release_year": 2010,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/df/dd/34/dfdd3400-f7ff-56ee-fada-7967d902ec10/mzaf_9423516061277073454.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_5",
            "name": "A. R. Rahman",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a8/92/ca/a892ca65-89ae-7ce3-ce08-e5aef83cfd11/00602527009230.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-rohan-ananya-14",
        "blend_id": "blend-rohan-ananya",
        "song_id": "song-236",
        "source": "user_a",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-236",
          "title": "Mitwa",
          "artist_id": "artist-art_5",
          "album_name": "Lagaan (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/41/5b/88/415b88d2-00fc-2f74-fe21-f2d4b6f6ec5a/888880946072.jpg/400x400bb.jpg",
          "release_year": 2001,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c1/6c/73/c16c734b-2562-a84e-04c8-c272373a3987/mzaf_6176301176993035814.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_5",
            "name": "A. R. Rahman",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a8/92/ca/a892ca65-89ae-7ce3-ce08-e5aef83cfd11/00602527009230.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-rohan-ananya-15",
        "blend_id": "blend-rohan-ananya",
        "song_id": "song-237",
        "source": "user_a",
        "score": 82,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-237",
          "title": "Jai Ho (feat. Sukhwinder Singh, Tanvi Shah & Mahalakshmi Iyer)",
          "artist_id": "artist-art_5",
          "album_name": "Slumdog Millionaire (Music From the Motion Picture)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/b0/28/2a/b0282a15-2f2c-e6f4-0be2-47d322dca5fd/00602537548699.rgb.jpg/400x400bb.jpg",
          "release_year": 2008,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/c1/c7/8d/c1c78de1-aa35-2257-ac5f-958f3bc33235/mzaf_18006147976813345196.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_5",
            "name": "A. R. Rahman",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a8/92/ca/a892ca65-89ae-7ce3-ce08-e5aef83cfd11/00602527009230.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-rohan-ananya-16",
        "blend_id": "blend-rohan-ananya",
        "song_id": "song-238",
        "source": "user_a",
        "score": 85,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-238",
          "title": "Fanaa",
          "artist_id": "artist-art_5",
          "album_name": "Yuva (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/09/09/a7/0909a7cc-0c52-5ecf-877c-5ce2c0784d94/cover.jpg/400x400bb.jpg",
          "release_year": 2004,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/b6/36/5e/b6365ebf-589e-3fcb-3279-9d4648bd2e81/mzaf_15749066690509651383.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_5",
            "name": "A. R. Rahman",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a8/92/ca/a892ca65-89ae-7ce3-ce08-e5aef83cfd11/00602527009230.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-rohan-ananya-17",
        "blend_id": "blend-rohan-ananya",
        "song_id": "song-239",
        "source": "user_a",
        "score": 85,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-239",
          "title": "The Humma Song (From \"OK Jaanu\")",
          "artist_id": "artist-art_5",
          "album_name": "The Humma Song (From \"OK Jaanu\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c6/42/62/c6426243-da88-eb4f-4299-ebea24782c9f/886446296906.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d5/f2/44/d5f2443f-eca1-356b-5244-d9182fc9e334/mzaf_810842976090595839.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_5",
            "name": "A. R. Rahman",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a8/92/ca/a892ca65-89ae-7ce3-ce08-e5aef83cfd11/00602527009230.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-rohan-ananya-18",
        "blend_id": "blend-rohan-ananya",
        "song_id": "song-240",
        "source": "user_a",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-240",
          "title": "Tum Tak",
          "artist_id": "artist-art_5",
          "album_name": "Raanjhanaa (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/9e/72/a0/9e72a0e7-eb6f-e576-47b1-2ae26a007dac/886444018869.jpg/400x400bb.jpg",
          "release_year": 2013,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/56/2b/a1/562ba128-4d2c-84be-7db6-ec57487da270/mzaf_8582131290578401037.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_5",
            "name": "A. R. Rahman",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a8/92/ca/a892ca65-89ae-7ce3-ce08-e5aef83cfd11/00602527009230.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-rohan-ananya-19",
        "blend_id": "blend-rohan-ananya",
        "song_id": "song-241",
        "source": "user_a",
        "score": 88,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-241",
          "title": "Luka Chuppi",
          "artist_id": "artist-art_5",
          "album_name": "Rang De Basanti (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/91/2c/6c/912c6c29-bbec-e560-0088-0cdd4201359a/888880944825.jpg/400x400bb.jpg",
          "release_year": 2005,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/6a/89/2d/6a892db0-b8b1-2293-606f-faf3cf7f21f0/mzaf_8802185035076999916.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_5",
            "name": "A. R. Rahman",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a8/92/ca/a892ca65-89ae-7ce3-ce08-e5aef83cfd11/00602527009230.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-rohan-ananya-20",
        "blend_id": "blend-rohan-ananya",
        "song_id": "song-242",
        "source": "user_b",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-242",
          "title": "Khulke Jeene Ka",
          "artist_id": "artist-art_5",
          "album_name": "Dil Bechara (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/0e/21/78/0e217886-b262-3ed2-ae72-c2c9fbf35e85/886448629870.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/66/85/3d/66853dd1-cce5-1390-b947-e280b6369cb9/mzaf_7716619262455556558.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_5",
            "name": "A. R. Rahman",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a8/92/ca/a892ca65-89ae-7ce3-ce08-e5aef83cfd11/00602527009230.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-rohan-ananya-21",
        "blend_id": "blend-rohan-ananya",
        "song_id": "song-243",
        "source": "user_b",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-243",
          "title": "Chaka Chak (From \"Atrangi Re\")",
          "artist_id": "artist-art_5",
          "album_name": "Chaka Chak (From \"Atrangi Re\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/84/ab/55/84ab5579-8dde-c2d3-2b57-1861eadbbbd7/8903431857231_cover.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/ee/2f/a4/ee2fa4ef-f371-0b02-1759-83144a7da4a6/mzaf_8077429289684912175.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_5",
            "name": "A. R. Rahman",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a8/92/ca/a892ca65-89ae-7ce3-ce08-e5aef83cfd11/00602527009230.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-rohan-ananya-22",
        "blend_id": "blend-rohan-ananya",
        "song_id": "song-244",
        "source": "user_b",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-244",
          "title": "Mental Manadhil",
          "artist_id": "artist-art_5",
          "album_name": "O Kadhal Kanmani (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/d5/01/c2/d501c21b-266f-2db3-2abf-ca5d928e5649/886445180336.jpg/400x400bb.jpg",
          "release_year": 2015,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/40/6f/2c/406f2c68-c8c5-79a5-256c-c6022c0cce23/mzaf_15947302669419018055.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_5",
            "name": "A. R. Rahman",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a8/92/ca/a892ca65-89ae-7ce3-ce08-e5aef83cfd11/00602527009230.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-rohan-ananya-23",
        "blend_id": "blend-rohan-ananya",
        "song_id": "song-245",
        "source": "user_b",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-245",
          "title": "Rehna Tu",
          "artist_id": "artist-art_5",
          "album_name": "Delhi-6 (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/e2/fe/21/e2fe21b6-50e6-7b4b-285a-d40394baba4e/8902894628990_cover.jpg/400x400bb.jpg",
          "release_year": 2009,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/fe/c9/e5/fec9e5f3-966b-2bef-39cf-6c28d6d1705e/mzaf_12429913351652844289.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_5",
            "name": "A. R. Rahman",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a8/92/ca/a892ca65-89ae-7ce3-ce08-e5aef83cfd11/00602527009230.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-rohan-ananya-24",
        "blend_id": "blend-rohan-ananya",
        "song_id": "song-246",
        "source": "user_b",
        "score": 88,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-246",
          "title": "Dil Bechara",
          "artist_id": "artist-art_5",
          "album_name": "Dil Bechara (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/0e/21/78/0e217886-b262-3ed2-ae72-c2c9fbf35e85/886448629870.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/dc/29/73/dc297334-32f9-276c-8ae5-c6693ef9cd6d/mzaf_14872813319128549391.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_5",
            "name": "A. R. Rahman",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a8/92/ca/a892ca65-89ae-7ce3-ce08-e5aef83cfd11/00602527009230.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-rohan-ananya-25",
        "blend_id": "blend-rohan-ananya",
        "song_id": "song-247",
        "source": "user_b",
        "score": 81,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-247",
          "title": "New York Nagarama",
          "artist_id": "artist-art_5",
          "album_name": "Nuvvu Nenu Prema (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music1/v4/7b/12/b0/7b12b00a-02ab-abf9-9162-4066256e81c5/cover.jpg/400x400bb.jpg",
          "release_year": 2001,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0d/75/d0/0d75d095-dd43-ca6f-5233-1492c68541e7/mzaf_6643151959860577152.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_5",
            "name": "A. R. Rahman",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a8/92/ca/a892ca65-89ae-7ce3-ce08-e5aef83cfd11/00602527009230.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-rohan-ananya-26",
        "blend_id": "blend-rohan-ananya",
        "song_id": "song-248",
        "source": "user_b",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-248",
          "title": "Ik Onkar",
          "artist_id": "artist-art_5",
          "album_name": "Rang De Basanti (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/91/2c/6c/912c6c29-bbec-e560-0088-0cdd4201359a/888880944825.jpg/400x400bb.jpg",
          "release_year": 2005,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/43/57/80/43578046-51bb-cc2d-3171-e173e0b35c17/mzaf_1889300321741661083.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_5",
            "name": "A. R. Rahman",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a8/92/ca/a892ca65-89ae-7ce3-ce08-e5aef83cfd11/00602527009230.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-rohan-ananya-27",
        "blend_id": "blend-rohan-ananya",
        "song_id": "song-249",
        "source": "user_b",
        "score": 85,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-249",
          "title": "Deewaana Deewaana",
          "artist_id": "artist-art_5",
          "album_name": "Tere Ishk Mein (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c5/e3/a8/c5e3a8e2-f166-23b8-2159-ee04b8511897/8902894362733_cover.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ff/8d/02/ff8d025b-e0ca-25ce-7c54-0486ebaf8a2b/mzaf_14123564970448602306.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_5",
            "name": "A. R. Rahman",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a8/92/ca/a892ca65-89ae-7ce3-ce08-e5aef83cfd11/00602527009230.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-rohan-ananya-28",
        "blend_id": "blend-rohan-ananya",
        "song_id": "song-250",
        "source": "user_b",
        "score": 85,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-250",
          "title": "Ghanan Ghanan",
          "artist_id": "artist-art_5",
          "album_name": "Lagaan (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/41/5b/88/415b88d2-00fc-2f74-fe21-f2d4b6f6ec5a/888880946072.jpg/400x400bb.jpg",
          "release_year": 2001,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/05/a8/98/05a898bd-87bc-1d43-add2-cacbf7edda1a/mzaf_10420028877554902509.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_5",
            "name": "A. R. Rahman",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a8/92/ca/a892ca65-89ae-7ce3-ce08-e5aef83cfd11/00602527009230.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      }
    ]
  },
  {
    "id": "blend-kabir-ishaan",
    "userA": {
      "id": "user-kabir",
      "name": "Kabir Mehta",
      "username": "kabir_m",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Kabir",
      "bio": "Underground DHH & hard-hitting bars.",
      "genres": [
        "Hip-Hop",
        "Rap",
        "Punjabi"
      ],
      "score": 93,
      "status": "Vibing to Kohinoor"
    },
    "userB": {
      "id": "user-ishaan",
      "name": "Ishaan Roy",
      "username": "ishaan_r",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Ishaan",
      "bio": "Bass-heavy tracks & lyrical masterpieces.",
      "genres": [
        "Hip-Hop",
        "Trap",
        "Lo-Fi"
      ],
      "score": 93,
      "status": "Playing Mirchi"
    },
    "name": "Kabir & Ishaan: Underground DHH & Heavy Bass Cypher",
    "description": "Raw lyrical hip-hop, underground Delhi-Mumbai rap, 808s, and heavy boom-bap.",
    "code": "BLEND-KI93",
    "score": 93,
    "cover": "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600",
    "tags": [
      "Hip-Hop",
      "DHH",
      "Rap",
      "Bass"
    ],
    "songs": [
      {
        "id": "bs-blend-kabir-ishaan-1",
        "blend_id": "blend-kabir-ishaan",
        "song_id": "song-260",
        "source": "both_like",
        "score": 96,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-260",
          "title": "So High",
          "artist_id": "artist-art_6",
          "album_name": "So High - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/1b/6e/74/1b6e74cd-b93a-5dd9-e7a2-c7623df73d10/cover.jpg/400x400bb.jpg",
          "release_year": 2017,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/cf/6f/b6/cf6fb600-051d-66f2-4acb-df0259000b60/mzaf_13129631117141800671.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kabir-ishaan-2",
        "blend_id": "blend-kabir-ishaan",
        "song_id": "song-261",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-261",
          "title": "Eyes on Me",
          "artist_id": "artist-art_6",
          "album_name": "Eyes on Me - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/4a/aa/11/4aaa112c-0264-4e79-361b-1aec3b9bea3f/5063960816505_cover.jpg/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/27/23/4b/27234b9b-a460-7375-fde5-095218d567b6/mzaf_1029815409180685138.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kabir-ishaan-3",
        "blend_id": "blend-kabir-ishaan",
        "song_id": "song-262",
        "source": "both_like",
        "score": 96,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-262",
          "title": "The Last Ride",
          "artist_id": "artist-art_6",
          "album_name": "The Last Ride - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/db/2c/84/db2c84f2-f42f-af93-2709-6158995f9f72/810105712582_cover.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f9/db/be/f9dbbefa-0600-ad3f-6a71-32d17c9e7040/mzaf_5987343399381681108.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kabir-ishaan-4",
        "blend_id": "blend-kabir-ishaan",
        "song_id": "song-263",
        "source": "both_like",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-263",
          "title": "Barota",
          "artist_id": "artist-art_6",
          "album_name": "Barota - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d0/91/7f/d0917fb7-3816-d8dc-2456-442983a53cb0/5063858512625_cover.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/af/c8/0c/afc80c89-8651-dba1-36b8-a5a36d2af289/mzaf_12958948224195820623.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kabir-ishaan-5",
        "blend_id": "blend-kabir-ishaan",
        "song_id": "song-264",
        "source": "both_like",
        "score": 99,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-264",
          "title": "Same Beef",
          "artist_id": "artist-art_6",
          "album_name": "Same Beef - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/fe/c6/13/fec61345-4a34-8056-aff4-77d7ee71fabf/SameBeef_Inlay-_Itunes.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/aa/1f/f2/aa1ff2c4-3056-18bd-bc1f-51d28bb42063/mzaf_145250469761525745.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kabir-ishaan-6",
        "blend_id": "blend-kabir-ishaan",
        "song_id": "song-265",
        "source": "both_like",
        "score": 97,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-265",
          "title": "0 To 100",
          "artist_id": "artist-art_6",
          "album_name": "No Name - EP",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/cc/d2/00/ccd20040-d9d8-7c56-8deb-5b3b2e3662c7/mzaf_8318391531308955047.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kabir-ishaan-7",
        "blend_id": "blend-kabir-ishaan",
        "song_id": "song-266",
        "source": "both_like",
        "score": 98,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-266",
          "title": "Levels",
          "artist_id": "artist-art_6",
          "album_name": "Levels - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/46/cf/b4/46cfb402-6d5c-1e4a-9efd-5759553ec8b8/810105713220_cover.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/bb/3f/95/bb3f95e3-e8c3-8e0a-5cf1-6a746eaed0b9/mzaf_14515648029493480786.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kabir-ishaan-8",
        "blend_id": "blend-kabir-ishaan",
        "song_id": "song-267",
        "source": "both_like",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-267",
          "title": "US (feat. Raja Kumari)",
          "artist_id": "artist-art_6",
          "album_name": "Moosetape",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/97/69/58/976958ae-725e-bd41-6755-f0921c697840/810063889609_cover.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/66/63/d0/6663d033-876e-664f-56c7-6459f6b023c4/mzaf_7421841544834905936.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kabir-ishaan-9",
        "blend_id": "blend-kabir-ishaan",
        "song_id": "song-268",
        "source": "both_like",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-268",
          "title": "Forget About It (feat. Sunny Malton)",
          "artist_id": "artist-art_6",
          "album_name": "Forget About It (feat. Sunny Malton) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/63/05/03/630503e2-f7f5-039e-f21a-fe5b0a9c96b3/190296337895.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/e8/d8/bd/e8d8bddd-fc2a-5e0d-341c-8d8420a3548b/mzaf_1954952789176045261.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kabir-ishaan-10",
        "blend_id": "blend-kabir-ishaan",
        "song_id": "song-269",
        "source": "both_like",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-269",
          "title": "B-Town (feat. Sunny Malton)",
          "artist_id": "artist-art_6",
          "album_name": "B-Town (feat. Sunny Malton) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/17/90/e9/1790e9d6-4ca5-6b86-33aa-a8394cf4ff86/886448047612.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/79/91/d9/7991d917-b871-3374-f3c3-d5e4c46ecfb4/mzaf_3193355086341368607.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kabir-ishaan-11",
        "blend_id": "blend-kabir-ishaan",
        "song_id": "song-270",
        "source": "user_a",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-270",
          "title": "Sohne Lagde",
          "artist_id": "artist-art_6",
          "album_name": "Sohne Lagde - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/79/ff/8d/79ff8d42-c279-9814-f272-700a4fe53000/810059349803_cover.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/65/56/94/655694f2-c58e-00f6-4ef9-e5e130a90440/mzaf_1189930010027731457.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kabir-ishaan-12",
        "blend_id": "blend-kabir-ishaan",
        "song_id": "song-271",
        "source": "user_a",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-271",
          "title": "Celebrity Killer (feat. Tion Wayne)",
          "artist_id": "artist-art_6",
          "album_name": "Moosetape",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/97/69/58/976958ae-725e-bd41-6755-f0921c697840/810063889609_cover.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8b/e2/6d/8be26df0-dda9-0f52-e466-72236b0b7b6b/mzaf_6366668529718034129.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kabir-ishaan-13",
        "blend_id": "blend-kabir-ishaan",
        "song_id": "song-272",
        "source": "user_a",
        "score": 84,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-272",
          "title": "G Wagon (feat. Deep Jandu)",
          "artist_id": "artist-art_6",
          "album_name": "G Wagon (feat. Deep Jandu) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/b4/5b/7a/b45b7a8a-fc61-a5fc-952e-0ea840df5b43/859721826358_cover.jpg/400x400bb.jpg",
          "release_year": 2017,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/73/5c/11/735c1154-70c4-2e84-0830-87adf5ba3768/mzaf_12129116849651600410.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kabir-ishaan-14",
        "blend_id": "blend-kabir-ishaan",
        "song_id": "song-273",
        "source": "user_a",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-273",
          "title": "Tochan",
          "artist_id": "artist-art_6",
          "album_name": "Tochan - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/3b/0a/44/3b0a4463-5390-44a5-1efa-c45d3d71d85d/cover.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview122/v4/0b/72/0c/0b720c64-2de2-0cf0-2e80-11889131ddff/mzaf_18241111511893827435.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kabir-ishaan-15",
        "blend_id": "blend-kabir-ishaan",
        "song_id": "song-274",
        "source": "user_a",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-274",
          "title": "295",
          "artist_id": "artist-art_6",
          "album_name": "Moosetape",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/97/69/58/976958ae-725e-bd41-6755-f0921c697840/810063889609_cover.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7f/f3/6d/7ff36d63-b933-3993-cd2f-f3fd770c3763/mzaf_12675758250838366519.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kabir-ishaan-16",
        "blend_id": "blend-kabir-ishaan",
        "song_id": "song-275",
        "source": "user_a",
        "score": 82,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-275",
          "title": "Badfella",
          "artist_id": "artist-art_6",
          "album_name": "Pbx 1",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/0c/a2/53/0ca25374-100d-1362-9a8c-d3f253423982/8903431696588_cover.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/17/dd/77/17dd77f6-89f8-87a8-1968-584ec2fd3ef5/mzaf_8603927932984351843.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kabir-ishaan-17",
        "blend_id": "blend-kabir-ishaan",
        "song_id": "song-276",
        "source": "user_a",
        "score": 88,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-276",
          "title": "East Side Flow",
          "artist_id": "artist-art_6",
          "album_name": "East Side Flow - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/68/0e/8b/680e8bf5-29cd-55b0-7620-936b381814c1/cover.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/66/68/79/66687969-7313-cd54-ef38-9aafc70291f1/mzaf_6084125319629311003.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kabir-ishaan-18",
        "blend_id": "blend-kabir-ishaan",
        "song_id": "song-277",
        "source": "user_a",
        "score": 84,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-277",
          "title": "Mafia Style",
          "artist_id": "artist-art_6",
          "album_name": "Mafia Style - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/80/d6/b6/80d6b642-4a27-6a5c-42f4-5dd069b0f665/810059349926_cover.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d5/83/34/d583346b-92c8-d118-8136-4fa83debe900/mzaf_4544059527955712231.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kabir-ishaan-19",
        "blend_id": "blend-kabir-ishaan",
        "song_id": "song-278",
        "source": "user_a",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-278",
          "title": "Jatt Da Muqabala",
          "artist_id": "artist-art_6",
          "album_name": "Pbx 1",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/0c/a2/53/0ca25374-100d-1362-9a8c-d3f253423982/8903431696588_cover.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/69/75/f2/6975f271-0109-ce08-2578-863a40ff0fa9/mzaf_17434096247309872935.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kabir-ishaan-20",
        "blend_id": "blend-kabir-ishaan",
        "song_id": "song-279",
        "source": "user_b",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-279",
          "title": "GAME",
          "artist_id": "artist-art_6",
          "album_name": "GAME - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/30/91/dc/3091dc80-61c2-549b-78c3-abb66eb57d13/810059349438_cover.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/dc/6f/42/dc6f427c-30a7-226c-75e2-695821ca0441/mzaf_4066293366322444301.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kabir-ishaan-21",
        "blend_id": "blend-kabir-ishaan",
        "song_id": "song-280",
        "source": "user_b",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-280",
          "title": "These Days (feat. Bohemia)",
          "artist_id": "artist-art_6",
          "album_name": "Moosetape",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/97/69/58/976958ae-725e-bd41-6755-f0921c697840/810063889609_cover.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b1/f8/9d/b1f89db9-df04-eca4-6f39-a27ecdf44ddf/mzaf_9939269907281896174.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kabir-ishaan-22",
        "blend_id": "blend-kabir-ishaan",
        "song_id": "song-281",
        "source": "user_b",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-281",
          "title": "Trend",
          "artist_id": "artist-art_6",
          "album_name": "Pbx 1",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/0c/a2/53/0ca25374-100d-1362-9a8c-d3f253423982/8903431696588_cover.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b4/5f/d7/b45fd78a-e8cf-faad-86a7-53eceece5c9f/mzaf_8531054901988193944.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kabir-ishaan-23",
        "blend_id": "blend-kabir-ishaan",
        "song_id": "song-282",
        "source": "user_b",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-282",
          "title": "Issa Jatt",
          "artist_id": "artist-art_6",
          "album_name": "Issa Jatt - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/cb/81/f6/cb81f6d3-0eb0-f9b2-c793-0aab9c0445e0/cover.jpg/400x400bb.jpg",
          "release_year": 2017,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview112/v4/29/e0/d5/29e0d5eb-5e6e-275f-5b11-1b56e59f5ba6/mzaf_1369252382936294743.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kabir-ishaan-24",
        "blend_id": "blend-kabir-ishaan",
        "song_id": "song-283",
        "source": "user_b",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-283",
          "title": "Old Skool",
          "artist_id": "artist-art_6",
          "album_name": "Old Skool - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/c2/f2/88c2f2d9-5def-9dc5-2e09-c01e748fa0ff/810059345621_cover.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/db/04/28/db0428e1-4788-6188-71d6-421f52ddf4bf/mzaf_8756680166019208874.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kabir-ishaan-25",
        "blend_id": "blend-kabir-ishaan",
        "song_id": "song-284",
        "source": "user_b",
        "score": 82,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-284",
          "title": "Dollar (From \"Dakuaan Da Munda\")",
          "artist_id": "artist-art_6",
          "album_name": "Dollar (From \"Dakuaan Da Munda\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/be/82/96/be829613-fbae-0bef-75d9-3445f020a63a/cover.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/54/58/a1/5458a12d-c023-d562-bc7e-8621fe3201b1/mzaf_6493431133548186281.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kabir-ishaan-26",
        "blend_id": "blend-kabir-ishaan",
        "song_id": "song-285",
        "source": "user_b",
        "score": 82,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-285",
          "title": "Selfmade",
          "artist_id": "artist-art_6",
          "album_name": "Pbx 1",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/0c/a2/53/0ca25374-100d-1362-9a8c-d3f253423982/8903431696588_cover.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c1/cb/5f/c1cb5f6c-309f-0851-0e45-fe6eba0a2bde/mzaf_14218950277926398820.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kabir-ishaan-27",
        "blend_id": "blend-kabir-ishaan",
        "song_id": "song-286",
        "source": "user_b",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-286",
          "title": "Legend",
          "artist_id": "artist-art_6",
          "album_name": "Legend - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/29/3f/0e/293f0e85-9d9b-f61a-6d41-bf96b26d8774/810059349759_cover.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/53/10/0f/53100fdb-b96a-f999-13a5-d6ec31b61aa2/mzaf_5220676456427505829.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kabir-ishaan-28",
        "blend_id": "blend-kabir-ishaan",
        "song_id": "song-287",
        "source": "user_b",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-287",
          "title": "Burberry",
          "artist_id": "artist-art_6",
          "album_name": "Moosetape",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/97/69/58/976958ae-725e-bd41-6755-f0921c697840/810063889609_cover.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3f/c6/be/3fc6be5e-3413-b81a-e0e1-1f43ceb7138c/mzaf_13012406286624541196.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      }
    ]
  },
  {
    "id": "blend-diya-riya",
    "userA": {
      "id": "user-diya",
      "name": "Diya Patel",
      "username": "diya_p",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Diya",
      "bio": "2000s Bollywood nostalgist & melody lover.",
      "genres": [
        "Bollywood",
        "Romantic",
        "Dance"
      ],
      "score": 97,
      "status": "Listening to Aankhon Mein Teri"
    },
    "userB": {
      "id": "user-riya",
      "name": "Riya Sen",
      "username": "riya_s",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Riya",
      "bio": "Bollywood dance routines & upbeat energy.",
      "genres": [
        "Bollywood",
        "Dance",
        "Pop"
      ],
      "score": 97,
      "status": "Playing Mauja Hi Mauja"
    },
    "name": "Diya & Riya: 2000s Bollywood Nostalgia & Dance Hits",
    "description": "Timeless Bollywood romantic anthems, nostalgic 2000s club dance, and wedding bangers.",
    "code": "BLEND-DR97",
    "score": 97,
    "cover": "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600",
    "tags": [
      "Nostalgia",
      "Bollywood",
      "Dance",
      "2000s"
    ],
    "songs": [
      {
        "id": "bs-blend-diya-riya-1",
        "blend_id": "blend-diya-riya",
        "song_id": "song-297",
        "source": "both_like",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-297",
          "title": "Bambiha Bole (feat. Sidhu Moose Wala)",
          "artist_id": "artist-art_6",
          "album_name": "Bambiha Bole (feat. Sidhu Moose Wala) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/0a/3e/3d/0a3e3de6-e691-3636-7545-fd373f705345/810059349650_cover.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a8/a5/ff/a8a5ffdc-fecd-7517-c190-4d8d0511d11d/mzaf_9604887160553287817.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-diya-riya-2",
        "blend_id": "blend-diya-riya",
        "song_id": "song-298",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-298",
          "title": "Dawood",
          "artist_id": "artist-art_6",
          "album_name": "Pbx 1",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/0c/a2/53/0ca25374-100d-1362-9a8c-d3f253423982/8903431696588_cover.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/54/5b/d3/545bd39d-f535-bbae-cdb9-bf13133ad858/mzaf_10022005192636294662.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-diya-riya-3",
        "blend_id": "blend-diya-riya",
        "song_id": "song-299",
        "source": "both_like",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-299",
          "title": "Brown Shortie (feat. Sonam Bajwa)",
          "artist_id": "artist-art_6",
          "album_name": "Moosetape",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/97/69/58/976958ae-725e-bd41-6755-f0921c697840/810063889609_cover.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d8/42/8c/d8428cd8-5afc-4df9-c6f1-ce6aedaafe60/mzaf_10065131197087425213.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-diya-riya-4",
        "blend_id": "blend-diya-riya",
        "song_id": "song-300",
        "source": "both_like",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-300",
          "title": "Love Sick",
          "artist_id": "artist-art_6",
          "album_name": "No Name - EP",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c2/af/dd/c2afdd84-4643-7f97-146e-d854ba9773ae/mzaf_14540270556439217896.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-diya-riya-5",
        "blend_id": "blend-diya-riya",
        "song_id": "song-301",
        "source": "both_like",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-301",
          "title": "Devil",
          "artist_id": "artist-art_6",
          "album_name": "Pbx 1",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/0c/a2/53/0ca25374-100d-1362-9a8c-d3f253423982/8903431696588_cover.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/66/08/27/66082739-b804-8c87-1a03-a31195e297bc/mzaf_1089469008114285099.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-diya-riya-6",
        "blend_id": "blend-diya-riya",
        "song_id": "song-302",
        "source": "both_like",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-302",
          "title": "Lock",
          "artist_id": "artist-art_6",
          "album_name": "Lock - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e0/70/1d/e0701d08-9867-649e-8ea5-9dedfe4ce47f/5063654395101_cover.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/54/1a/da/541adaf5-e0c9-d676-4ee4-b5774deb2f9d/mzaf_14963190365466352167.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_6",
            "name": "Sidhu Moose Wala",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/57/9d/f1579d5f-4e4f-1235-e97c-fa725602c839/810105711448_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-diya-riya-7",
        "blend_id": "blend-diya-riya",
        "song_id": "song-303",
        "source": "both_like",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-303",
          "title": "For A Reason",
          "artist_id": "artist-art_7",
          "album_name": "P-POP CULTURE",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/88/c6/5b/88c65b26-c766-69d3-2603-4857e66903d4/mzaf_7154011662261729475.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_7",
            "name": "Karan Aujla",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-diya-riya-8",
        "blend_id": "blend-diya-riya",
        "song_id": "song-304",
        "source": "both_like",
        "score": 98,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-304",
          "title": "Wavy",
          "artist_id": "artist-art_7",
          "album_name": "Wavy - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/cd/df/5a/cddf5a8c-464e-3958-cf4a-7fac9e490aa5/5063616597178_cover.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6e/d7/12/6ed71252-5ea1-e750-c32f-b022e6847471/mzaf_15658604173507661184.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_7",
            "name": "Karan Aujla",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-diya-riya-9",
        "blend_id": "blend-diya-riya",
        "song_id": "song-305",
        "source": "both_like",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-305",
          "title": "Boyfriend",
          "artist_id": "artist-art_7",
          "album_name": "P-POP CULTURE",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/64/5b/2b/645b2b11-1249-3ff3-e3af-c02189159868/mzaf_17613725717610713218.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_7",
            "name": "Karan Aujla",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-diya-riya-10",
        "blend_id": "blend-diya-riya",
        "song_id": "song-306",
        "source": "both_like",
        "score": 97,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-306",
          "title": "5-7",
          "artist_id": "artist-art_7",
          "album_name": "5-7 - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/d0/8e/79/d08e797b-06b0-83bb-77a7-d836caf28d9f/5063904877791_cover.jpg/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/71/ed/af/71edaf73-b96f-2899-1d04-c9b7c8332ec9/mzaf_9430620776151378041.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_7",
            "name": "Karan Aujla",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-diya-riya-11",
        "blend_id": "blend-diya-riya",
        "song_id": "song-307",
        "source": "user_a",
        "score": 85,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-307",
          "title": "Low Fade",
          "artist_id": "artist-art_7",
          "album_name": "Low Fade - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/57/c5/90/57c590ec-7991-aab9-f3a9-59ae74e8ed96/5064020420892_cover.jpg/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e7/d5/65/e7d56521-7bc5-ebfd-2077-b1dce8f86e77/mzaf_9775375529226454017.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_7",
            "name": "Karan Aujla",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-diya-riya-12",
        "blend_id": "blend-diya-riya",
        "song_id": "song-308",
        "source": "user_a",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-308",
          "title": "Winning Speech",
          "artist_id": "artist-art_7",
          "album_name": "Winning Speech - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/48/7c/36/487c3668-f7a4-4b1a-e09e-c74dae124dd9/5063483578089_cover.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e3/ae/b6/e3aeb64f-cadd-5830-c39f-6af51cd91670/mzaf_6001527501800958065.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_7",
            "name": "Karan Aujla",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-diya-riya-13",
        "blend_id": "blend-diya-riya",
        "song_id": "song-309",
        "source": "user_a",
        "score": 88,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-309",
          "title": "Courtside",
          "artist_id": "artist-art_7",
          "album_name": "Courtside - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/28/03/fe/2803feb5-cfa7-2c16-0ccb-2232d1613103/5021732792907.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2f/0e/97/2f0e97ea-b598-ba94-e9cd-01a8415da350/mzaf_14090366633246550544.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_7",
            "name": "Karan Aujla",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-diya-riya-14",
        "blend_id": "blend-diya-riya",
        "song_id": "song-310",
        "source": "user_a",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-310",
          "title": "At Peace",
          "artist_id": "artist-art_7",
          "album_name": "At Peace - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/4f/d6/06/4fd60662-385f-cfc4-e73c-2832ebd58d2d/5021732829061.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/06/7f/76/067f768d-39c7-3841-0f88-572f9d53815b/mzaf_3414908719621496104.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_7",
            "name": "Karan Aujla",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-diya-riya-15",
        "blend_id": "blend-diya-riya",
        "song_id": "song-311",
        "source": "user_a",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-311",
          "title": "Tauba Tauba (From \"Bad Newz\")",
          "artist_id": "artist-art_7",
          "album_name": "Tauba Tauba (From \"Bad Newz\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/79/d2/01/79d201d2-e54d-5604-81fb-313f30db7219/198588533581.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/34/8d/63/348d6342-2c35-bf31-8131-2c8b3cfe3c09/mzaf_15374551219149804677.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_7",
            "name": "Karan Aujla",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-diya-riya-16",
        "blend_id": "blend-diya-riya",
        "song_id": "song-312",
        "source": "user_a",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-312",
          "title": "Softly",
          "artist_id": "artist-art_7",
          "album_name": "Making Memories",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/d3/08/bc/d308bc6a-20e1-6532-d933-35d1b429210e/5054197755538.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5f/6f/01/5f6f0130-6567-22d4-bc1a-5ccb359c3fac/mzaf_5497113703334703756.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_7",
            "name": "Karan Aujla",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-diya-riya-17",
        "blend_id": "blend-diya-riya",
        "song_id": "song-313",
        "source": "user_a",
        "score": 88,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-313",
          "title": "I Really Do...",
          "artist_id": "artist-art_7",
          "album_name": "P-POP CULTURE",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d0/7d/37/d07d3767-640b-8ef5-bb09-3158add717d2/mzaf_5291182584280425882.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_7",
            "name": "Karan Aujla",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-diya-riya-18",
        "blend_id": "blend-diya-riya",
        "song_id": "song-314",
        "source": "user_a",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-314",
          "title": "Antidote",
          "artist_id": "artist-art_7",
          "album_name": "Four Me (Apple Music Edition) - EP",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c2/ce/a0/c2cea088-dbde-43db-346f-e536058fdcfb/5063483978438_cover.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/83/fd/0a/83fd0a07-7fc9-e07e-520f-ce8ca4327acc/mzaf_14841514026491120213.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_7",
            "name": "Karan Aujla",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-diya-riya-19",
        "blend_id": "blend-diya-riya",
        "song_id": "song-315",
        "source": "user_a",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-315",
          "title": "Bachke Bachke (feat. Yarah)",
          "artist_id": "artist-art_7",
          "album_name": "Making Memories",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/d3/08/bc/d308bc6a-20e1-6532-d933-35d1b429210e/5054197755538.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/61/34/3f/61343f6c-487e-8a9f-0e2c-c8aec1bb12c0/mzaf_12326892186502603878.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_7",
            "name": "Karan Aujla",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-diya-riya-20",
        "blend_id": "blend-diya-riya",
        "song_id": "song-316",
        "source": "user_b",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-316",
          "title": "Daytona",
          "artist_id": "artist-art_7",
          "album_name": "P-POP CULTURE",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/93/42/c6/9342c6d2-2246-e77c-6154-db9f09ee10ad/mzaf_9021329454267433629.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_7",
            "name": "Karan Aujla",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-diya-riya-21",
        "blend_id": "blend-diya-riya",
        "song_id": "song-317",
        "source": "user_b",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-317",
          "title": "White Brown Black",
          "artist_id": "artist-art_7",
          "album_name": "White Brown Black - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/0b/c2/e6/0bc2e611-ef63-b23c-fbad-1d0523463da2/22UM1IM39836.rgb.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/41/3c/da/413cdaa8-f400-2ac5-793a-cd3ed4ca3318/mzaf_4237428111391278182.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_7",
            "name": "Karan Aujla",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-diya-riya-22",
        "blend_id": "blend-diya-riya",
        "song_id": "song-318",
        "source": "user_b",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-318",
          "title": "On Top",
          "artist_id": "artist-art_7",
          "album_name": "On Top - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ca/87/d4/ca87d416-2021-0eb1-f36a-fe01998c738d/5059950896060_cover.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0d/c2/d4/0dc2d4fc-dfc0-4e1d-bde3-545aec2ddd18/mzaf_756818998861602368.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_7",
            "name": "Karan Aujla",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-diya-riya-23",
        "blend_id": "blend-diya-riya",
        "song_id": "song-319",
        "source": "user_b",
        "score": 87,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-319",
          "title": "Jee Ni Lagda",
          "artist_id": "artist-art_7",
          "album_name": "Making Memories",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/d3/08/bc/d308bc6a-20e1-6532-d933-35d1b429210e/5054197755538.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/2c/5b/cc/2c5bccd1-fefa-cec7-c3bd-f63692fa0a29/mzaf_8819850076957864344.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_7",
            "name": "Karan Aujla",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-diya-riya-24",
        "blend_id": "blend-diya-riya",
        "song_id": "song-320",
        "source": "user_b",
        "score": 85,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-320",
          "title": "Tell Me",
          "artist_id": "artist-art_7",
          "album_name": "Tell Me - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/0d/32/4d/0d324d1b-e705-c27a-5ddd-24630402bb85/5021732607164.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/14/25/82/14258236-3667-bd59-1eaa-3cdcfadb83e2/mzaf_14706692046116557893.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_7",
            "name": "Karan Aujla",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-diya-riya-25",
        "blend_id": "blend-diya-riya",
        "song_id": "song-321",
        "source": "user_b",
        "score": 88,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-321",
          "title": "Chitta Kurta (feat. Gurlej Akhtar)",
          "artist_id": "artist-art_7",
          "album_name": "Chitta Kurta (feat. Gurlej Akhtar) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/a1/60/fa/a160fa99-45f5-a7b3-cef4-d70ca6adf0cb/8905285019711_cover.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d6/1d/21/d61d2133-f529-53dd-6ac6-25e5cf33d3f5/mzaf_16140370948149595124.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_7",
            "name": "Karan Aujla",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-diya-riya-26",
        "blend_id": "blend-diya-riya",
        "song_id": "song-322",
        "source": "user_b",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-322",
          "title": "Aaye Haaye",
          "artist_id": "artist-art_7",
          "album_name": "Aaye Haaye - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a5/ef/79/a5ef7987-2a3a-5aa0-1dee-691bba007e04/8903431032973_cover.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/27/56/fd/2756fd7f-c5e1-39e7-7ff3-71ce2847741f/mzaf_14589346308310867281.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_7",
            "name": "Karan Aujla",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-diya-riya-27",
        "blend_id": "blend-diya-riya",
        "song_id": "song-323",
        "source": "user_b",
        "score": 82,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-323",
          "title": "Top Fella",
          "artist_id": "artist-art_7",
          "album_name": "Top Fella - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/5e/a0/99/5ea09980-2f57-46e8-9c66-a4c6986615aa/5063960832499_cover.jpg/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/5c/cc/8e/5ccc8e5b-3288-4ecf-7c2f-fb5008c9ac1d/mzaf_16518877626898174925.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_7",
            "name": "Karan Aujla",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-diya-riya-28",
        "blend_id": "blend-diya-riya",
        "song_id": "song-324",
        "source": "user_b",
        "score": 81,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-324",
          "title": "HIM.",
          "artist_id": "artist-art_7",
          "album_name": "P-POP CULTURE",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/78/5f/0c/785f0cd6-9447-6400-226c-759f1ce26937/mzaf_8334105940591511376.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_7",
            "name": "Karan Aujla",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      }
    ]
  },
  {
    "id": "blend-aditya-tanvi",
    "userA": {
      "id": "user-aditya",
      "name": "Aditya Rao",
      "username": "aditya_r",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Aditya",
      "bio": "Sufi, semi-classical, and acoustic warmth.",
      "genres": [
        "Sufi",
        "Acoustic",
        "Bollywood"
      ],
      "score": 88,
      "status": "Listening to Kun Faya Kun"
    },
    "userB": {
      "id": "user-tanvi",
      "name": "Tanvi Joshi",
      "username": "tanvi_j",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Tanvi",
      "bio": "Evening chai playlists and unplugged sessions.",
      "genres": [
        "Acoustic",
        "Indie",
        "Sufi"
      ],
      "score": 88,
      "status": "Playing Khairiyat"
    },
    "name": "Aditya & Tanvi: Sufi Soul & Acoustic Evenings",
    "description": "Trance-inducing sufi compositions, unplugged vocals, and evening acoustic bliss.",
    "code": "BLEND-AT88",
    "score": 88,
    "cover": "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600",
    "tags": [
      "Sufi",
      "Acoustic",
      "Soul"
    ],
    "songs": [
      {
        "id": "bs-blend-aditya-tanvi-1",
        "blend_id": "blend-aditya-tanvi",
        "song_id": "song-334",
        "source": "both_like",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-334",
          "title": "52 Bars",
          "artist_id": "artist-art_7",
          "album_name": "Four You - EP",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/fc/bc/64/fcbc6417-8a88-7b5e-4490-8f53e537ffb0/859770181552_cover.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/52/c9/1c/52c91c69-352d-cb4e-3706-265dc01067d0/mzaf_17387125942915601585.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_7",
            "name": "Karan Aujla",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aditya-tanvi-2",
        "blend_id": "blend-aditya-tanvi",
        "song_id": "song-335",
        "source": "both_like",
        "score": 97,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-335",
          "title": "Symmetry (feat. Karan Aujla) [Remix]",
          "artist_id": "artist-art_7",
          "album_name": "Play (The Remixes) - EP",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/d0/b7/81/d0b7813b-4a5a-0218-ddfa-9599859953b6/5026854072494.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Punjabi",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7e/50/f2/7e50f2cd-8b28-f4ee-7815-50711b706ed6/mzaf_4472766538006870128.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_7",
            "name": "Karan Aujla",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aditya-tanvi-3",
        "blend_id": "blend-aditya-tanvi",
        "song_id": "song-336",
        "source": "both_like",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-336",
          "title": "God Damn",
          "artist_id": "artist-art_7",
          "album_name": "Ek Tha Raja",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/a9/c7/32/a9c732cc-d880-1ee4-ff22-d01593ac6341/24UMGIM22464.rgb.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview122/v4/cd/48/95/cd489551-cd37-23d1-a380-5d37245640ee/mzaf_11073265556373407068.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_7",
            "name": "Karan Aujla",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aditya-tanvi-4",
        "blend_id": "blend-aditya-tanvi",
        "song_id": "song-337",
        "source": "both_like",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-337",
          "title": "Adhiya",
          "artist_id": "artist-art_7",
          "album_name": "Adhiya - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/dc/d5/e5/dcd5e52e-4440-f35a-932c-0f3ff063a59f/8904438649805.png/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/80/78/55/8078554c-3f16-f70a-8397-a2c30d26837f/mzaf_15155958875997674465.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_7",
            "name": "Karan Aujla",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aditya-tanvi-5",
        "blend_id": "blend-aditya-tanvi",
        "song_id": "song-338",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-338",
          "title": "Few Days",
          "artist_id": "artist-art_7",
          "album_name": "Few Days - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ef/2e/9c/ef2e9c28-0a5f-544c-f048-ea5652ec7999/8905285023022_cover.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a4/61/ad/a461ad66-db84-f0b7-699d-54d9c08c1013/mzaf_9243767872242579192.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_7",
            "name": "Karan Aujla",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aditya-tanvi-6",
        "blend_id": "blend-aditya-tanvi",
        "song_id": "song-339",
        "source": "both_like",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.297Z",
        "song": {
          "id": "song-339",
          "title": "Mexico",
          "artist_id": "artist-art_7",
          "album_name": "Mexico - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/f8/a9/26/f8a926d7-aae8-46a2-739d-5d1795f2fdf5/8905285022148.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/61/22/91/6122915a-6f73-6577-ad05-3e4512f8c176/mzaf_1005715759694004595.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_7",
            "name": "Karan Aujla",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aditya-tanvi-7",
        "blend_id": "blend-aditya-tanvi",
        "song_id": "song-340",
        "source": "both_like",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-340",
          "title": "Mexico (Slowed + Reverb)",
          "artist_id": "artist-art_7",
          "album_name": "Mexico (Slowed + Reverb) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/10/82/21/10822172-8503-ec3f-d3e4-2256f561d8e8/8905285102314.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/53/38/d7/5338d74e-bb25-4bbf-68b7-93888493e2ca/mzaf_3836956800531945735.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_7",
            "name": "Karan Aujla",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aditya-tanvi-8",
        "blend_id": "blend-aditya-tanvi",
        "song_id": "song-341",
        "source": "both_like",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-341",
          "title": "Game Over",
          "artist_id": "artist-art_7",
          "album_name": "Way Ahead - EP",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/c3/8c/79/c38c794e-bc01-431d-90ba-022cc130a3c6/859761929279_cover.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/00/42/fe/0042feb6-2b1e-e9a2-aa5d-15c6e1718e1c/mzaf_11962580436928517867.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_7",
            "name": "Karan Aujla",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/bd/e1/06bde161-335b-87fa-650a-f0d04bd9f55d/5021732889621.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aditya-tanvi-9",
        "blend_id": "blend-aditya-tanvi",
        "song_id": "song-342",
        "source": "both_like",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-342",
          "title": "Blue Eyes",
          "artist_id": "artist-art_8",
          "album_name": "Blue Eyes - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/400x400bb.jpg",
          "release_year": 2013,
          "genre": "Pop",
          "mood": "Happy",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/1a/44/fb/1a44fbe0-5172-ddad-8e53-5510ad7dcff9/mzaf_11119624523547880630.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aditya-tanvi-10",
        "blend_id": "blend-aditya-tanvi",
        "song_id": "song-343",
        "source": "both_like",
        "score": 98,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-343",
          "title": "Desi Kalakaar",
          "artist_id": "artist-art_8",
          "album_name": "Desi Kalakaar",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/b3/b5/d9/b3b5d986-7f6d-a860-b8aa-769e1eef1a92/8902894356299_cover.jpg/400x400bb.jpg",
          "release_year": 2014,
          "genre": "Pop",
          "mood": "Happy",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/41/ca/70/41ca70be-2f8b-a239-4b5a-38b0432384c2/mzaf_15409144540645881266.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aditya-tanvi-11",
        "blend_id": "blend-aditya-tanvi",
        "song_id": "song-344",
        "source": "user_a",
        "score": 87,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-344",
          "title": "Chaar Botal Vodka",
          "artist_id": "artist-art_8",
          "album_name": "Ragini MMS 2 (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/b3/99/d6/b399d6ae-1fc0-c897-2595-317a7c835de9/8902894355520_cover.jpg/400x400bb.jpg",
          "release_year": 2014,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/eb/7b/19/eb7b198c-044d-3224-240a-9746fcf9f490/mzaf_12033202597740866861.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aditya-tanvi-12",
        "blend_id": "blend-aditya-tanvi",
        "song_id": "song-345",
        "source": "user_a",
        "score": 88,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-345",
          "title": "Laal Pari (From \"Housefull 5\")",
          "artist_id": "artist-art_8",
          "album_name": "Laal Pari (From \"Housefull 5\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/47/6f/95/476f9531-0978-f832-befb-d5b51cadf746/8903431063830_cover.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f9/7a/dc/f97adc7c-6b3f-4cbe-5044-0b3b7907066e/mzaf_13960025782290458019.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aditya-tanvi-13",
        "blend_id": "blend-aditya-tanvi",
        "song_id": "song-346",
        "source": "user_a",
        "score": 88,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-346",
          "title": "Party All Night",
          "artist_id": "artist-art_8",
          "album_name": "Boss (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/05/30/ac/0530acbc-7d94-e810-1dcc-8f01eb269e3d/8902894354431_cover.jpg/400x400bb.jpg",
          "release_year": 2013,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b1/99/2d/b1992d36-69f9-ea3a-8e68-9902188d4d2d/mzaf_10555862624820278739.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aditya-tanvi-14",
        "blend_id": "blend-aditya-tanvi",
        "song_id": "song-347",
        "source": "user_a",
        "score": 84,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-347",
          "title": "Love Dose",
          "artist_id": "artist-art_8",
          "album_name": "Desi Kalakaar",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/b3/b5/d9/b3b5d986-7f6d-a860-b8aa-769e1eef1a92/8902894356299_cover.jpg/400x400bb.jpg",
          "release_year": 2014,
          "genre": "Pop",
          "mood": "Happy",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/d8/c6/1c/d8c61c54-c72c-1758-cc34-2cc5b6a26542/mzaf_5575090820681510443.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aditya-tanvi-15",
        "blend_id": "blend-aditya-tanvi",
        "song_id": "song-348",
        "source": "user_a",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-348",
          "title": "Party On My Mind",
          "artist_id": "artist-art_8",
          "album_name": "Race 2 (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/07/79/f6/0779f68f-462f-e8d5-7de1-84ca6be69888/8901854022311.jpg/400x400bb.jpg",
          "release_year": 2013,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c8/6a/f1/c86af1ba-d9ef-eb8e-fded-2151811dabf5/mzaf_14475075248705205501.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aditya-tanvi-16",
        "blend_id": "blend-aditya-tanvi",
        "song_id": "song-349",
        "source": "user_a",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-349",
          "title": "Dil Chori",
          "artist_id": "artist-art_8",
          "album_name": "Sonu Ke Titu Ki Sweety (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/81/a5/b0/81a5b084-89f7-7ed8-372e-aefd67504922/8902894360074_cover.jpg/400x400bb.jpg",
          "release_year": 2017,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/4c/a3/86/4ca38658-3bb6-e81e-5da1-241eb1e4f4d7/mzaf_7991506045824959497.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aditya-tanvi-17",
        "blend_id": "blend-aditya-tanvi",
        "song_id": "song-350",
        "source": "user_a",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-350",
          "title": "Mast Kalander",
          "artist_id": "artist-art_8",
          "album_name": "Mast Kalander - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music3/v4/83/0c/cf/830ccf6c-0a62-a7e2-d842-6e3c9d02a807/dj.sbbyqtox.jpg/400x400bb.jpg",
          "release_year": 2014,
          "genre": "Pop",
          "mood": "Happy",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/18/86/36/188636fc-b9b0-de3b-0e0b-c3ac43a9a636/mzaf_17805114991316902784.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aditya-tanvi-18",
        "blend_id": "blend-aditya-tanvi",
        "song_id": "song-351",
        "source": "user_a",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-351",
          "title": "High Heels (feat. Yo Yo Honey Singh)",
          "artist_id": "artist-art_8",
          "album_name": "High Heels (feat. Yo Yo Honey Singh) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/6e/10/aa/6e10aaff-ef9b-b231-580d-2b34ae04f2f7/cover.jpg/400x400bb.jpg",
          "release_year": 2012,
          "genre": "Pop",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/b6/bd/e8/b6bde860-e402-1a61-dae6-1261be23a517/mzaf_4658524580176322211.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aditya-tanvi-19",
        "blend_id": "blend-aditya-tanvi",
        "song_id": "song-352",
        "source": "user_a",
        "score": 85,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-352",
          "title": "Makhna",
          "artist_id": "artist-art_8",
          "album_name": "Makhna - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a8/be/4e/a8be4ebf-4110-3e1e-07eb-b1544754ace3/8903431706164_cover.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Pop",
          "mood": "Happy",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/80/0d/09/800d09f7-3387-e5ac-c5d7-bc15f0a4c62a/mzaf_3530057249237800440.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aditya-tanvi-20",
        "blend_id": "blend-aditya-tanvi",
        "song_id": "song-353",
        "source": "user_b",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-353",
          "title": "Birthday Bash",
          "artist_id": "artist-art_8",
          "album_name": "Dilliwaali Zaalim Girlfriend (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/64/c4/f5/64c4f569-72ed-7263-5e1f-cd8c911dd0cb/8902894356923_cover.jpg/400x400bb.jpg",
          "release_year": 2015,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/1b/ad/75/1bad75b4-c90e-6e90-4805-def4a81c38ca/mzaf_7931252853174734636.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aditya-tanvi-21",
        "blend_id": "blend-aditya-tanvi",
        "song_id": "song-354",
        "source": "user_b",
        "score": 81,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-354",
          "title": "Yaar Naa Miley",
          "artist_id": "artist-art_8",
          "album_name": "Kick (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music20/v4/ed/c6/66/edc6667a-0fea-5b7f-955a-dea22fecb074/8902894356015_cover.jpg/400x400bb.jpg",
          "release_year": 2014,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/18/1e/86/181e8655-5e3c-092a-440e-6f7a15d3a3bd/mzaf_17276480651530657477.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aditya-tanvi-22",
        "blend_id": "blend-aditya-tanvi",
        "song_id": "song-355",
        "source": "user_b",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-355",
          "title": "High Heels Te Nachche",
          "artist_id": "artist-art_8",
          "album_name": "Ki & Ka (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/32/46/a7/3246a708-c0cf-6226-8535-e27956bf7512/8902894357876_cover.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/94/56/ac/9456acaa-12bc-a0ad-05ba-3c92dc3d0cdb/mzaf_16577563702318022616.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aditya-tanvi-23",
        "blend_id": "blend-aditya-tanvi",
        "song_id": "song-356",
        "source": "user_b",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-356",
          "title": "Sunny Sunny",
          "artist_id": "artist-art_8",
          "album_name": "Yaariyan (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/b1/df/5a/b1df5a4f-64cc-a1f7-fb12-dad245a097c0/8902894354998_cover.jpg/400x400bb.jpg",
          "release_year": 2013,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/23/98/e9/2398e9d9-6819-dba1-4059-f7bc12abb750/mzaf_211750905149945877.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aditya-tanvi-24",
        "blend_id": "blend-aditya-tanvi",
        "song_id": "song-357",
        "source": "user_b",
        "score": 87,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-357",
          "title": "Chhote Chhote Peg",
          "artist_id": "artist-art_8",
          "album_name": "Sonu Ke Titu Ki Sweety (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/81/a5/b0/81a5b084-89f7-7ed8-372e-aefd67504922/8902894360074_cover.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/25/2f/7f/252f7f68-8460-3078-52ac-a8efc7219198/mzaf_15362483736375727590.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aditya-tanvi-25",
        "blend_id": "blend-aditya-tanvi",
        "song_id": "song-358",
        "source": "user_b",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-358",
          "title": "Payal",
          "artist_id": "artist-art_8",
          "album_name": "GLORY",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/11/e3/9c/11e39c6d-0ac9-8728-cb9e-94197f645bfd/8903431012173_cover.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Pop",
          "mood": "Happy",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/50/05/80/500580d4-0b20-5e47-eac6-305ec40ea627/mzaf_8720017387600129921.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aditya-tanvi-26",
        "blend_id": "blend-aditya-tanvi",
        "song_id": "song-359",
        "source": "user_b",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-359",
          "title": "Manali Trance",
          "artist_id": "artist-art_8",
          "album_name": "The Shaukeens (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/20/4e/6d/204e6dee-b958-ac17-eebf-45fbc6007289/840780181267.png/400x400bb.jpg",
          "release_year": 2014,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/dc/a5/3c/dca53c4b-705d-8ab7-aafc-ed4c4c8ac021/mzaf_13762091324897525276.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aditya-tanvi-27",
        "blend_id": "blend-aditya-tanvi",
        "song_id": "song-360",
        "source": "user_b",
        "score": 87,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-360",
          "title": "Dheere Dheere",
          "artist_id": "artist-art_8",
          "album_name": "Dheere Dheere - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a8/2b/38/a82b38ac-432f-32b7-0587-864b733855ef/8903431608901_cover.jpg/400x400bb.jpg",
          "release_year": 2015,
          "genre": "Pop",
          "mood": "Happy",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/b2/a9/5c/b2a95c7c-45d9-5402-097c-8914231cfc0b/mzaf_11470489494488922036.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aditya-tanvi-28",
        "blend_id": "blend-aditya-tanvi",
        "song_id": "song-361",
        "source": "user_b",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-361",
          "title": "Care Ni Karda (From \"Chhalaang\")",
          "artist_id": "artist-art_8",
          "album_name": "Care Ni Karda (From \"Chhalaang\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/46/21/98/46219813-934b-b7fb-690f-270c4a9cea40/8903431791245_cover.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/87/92/a9/8792a951-9542-307e-abd1-5cfa7ffe58cf/mzaf_15688200189571716834.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      }
    ]
  },
  {
    "id": "blend-vivaan-meera",
    "userA": {
      "id": "user-vivaan",
      "name": "Vivaan Kapoor",
      "username": "vivaan_k",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Vivaan",
      "bio": "Coke Studio collector and Pakistani pop listener.",
      "genres": [
        "Indie",
        "Folk",
        "Fusion"
      ],
      "score": 90,
      "status": "Listening to Pasoori"
    },
    "userB": {
      "id": "user-meera",
      "name": "Meera Nair",
      "username": "meera_n",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Meera",
      "bio": "Exploring cross-genre indie sounds & live jams.",
      "genres": [
        "Indie",
        "Pop",
        "Acoustic"
      ],
      "score": 90,
      "status": "Listening to Cold/mess"
    },
    "name": "Vivaan & Meera: Coke Studio & Indie Discoveries",
    "description": "Sublime fusion melodies, cross-border Coke Studio masterpieces, and fresh indie talent.",
    "code": "BLEND-VM90",
    "score": 90,
    "cover": "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=600",
    "tags": [
      "Coke Studio",
      "Indie",
      "Fusion"
    ],
    "songs": [
      {
        "id": "bs-blend-vivaan-meera-1",
        "blend_id": "blend-vivaan-meera",
        "song_id": "song-371",
        "source": "both_like",
        "score": 98,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-371",
          "title": "Sunny Sunny (From \"Yaariyan\")",
          "artist_id": "artist-art_8",
          "album_name": "Yo Yo Honey Singh Is Back",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music62/v4/4e/9a/d0/4e9ad076-f106-c2be-f9e5-79729c418682/8903431671110_cover.jpg/400x400bb.jpg",
          "release_year": 2013,
          "genre": "Pop",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/4e/16/fa/4e16fa02-d748-664c-99fa-d4a0511ffef6/mzaf_7277160829008655417.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-vivaan-meera-2",
        "blend_id": "blend-vivaan-meera",
        "song_id": "song-372",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-372",
          "title": "Ethir Neechal",
          "artist_id": "artist-art_8",
          "album_name": "Ethir Neechal (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/08/4d/ea/084dea2a-4eb9-595f-8995-dec75a921358/886443807259.jpg/400x400bb.jpg",
          "release_year": 2012,
          "genre": "Pop",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/fb/5c/00/fb5c00b0-5307-dad1-9a06-d8886ea38b39/mzaf_10457165838461122586.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-vivaan-meera-3",
        "blend_id": "blend-vivaan-meera",
        "song_id": "song-373",
        "source": "both_like",
        "score": 96,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-373",
          "title": "Loca",
          "artist_id": "artist-art_8",
          "album_name": "Loca - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/fe/ed/98/feed982a-9074-fbf5-ddc5-c47fda4a8538/8903431770882_cover.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Pop",
          "mood": "Happy",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/72/b6/72/72b672af-95bd-beb2-bbe6-ff738ef6a4b1/mzaf_16168498344147326184.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-vivaan-meera-4",
        "blend_id": "blend-vivaan-meera",
        "song_id": "song-374",
        "source": "both_like",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-374",
          "title": "Designer (Feat. Divya Khosla Kumar)",
          "artist_id": "artist-art_8",
          "album_name": "Designer (Feat. Divya Khosla Kumar) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/e9/2b/da/e92bdabb-fa80-6263-cff3-ab7d02240c52/8903431879424_cover.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Pop",
          "mood": "Happy",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/9b/a6/14/9ba61436-0800-d7d7-4e10-913be6b04fb5/mzaf_4253354387776488089.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-vivaan-meera-5",
        "blend_id": "blend-vivaan-meera",
        "song_id": "song-375",
        "source": "both_like",
        "score": 98,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-375",
          "title": "One Bottle Down",
          "artist_id": "artist-art_8",
          "album_name": "One Bottle Down - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/94/2f/d9/942fd9f8-cc37-d90c-530e-3b6367005db6/8903431606457_cover.jpg/400x400bb.jpg",
          "release_year": 2015,
          "genre": "Pop",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/38/ff/f2/38fff2ad-85ac-5a70-8ed7-1837d4006233/mzaf_2957445922900360092.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-vivaan-meera-6",
        "blend_id": "blend-vivaan-meera",
        "song_id": "song-376",
        "source": "both_like",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-376",
          "title": "Chhote Chhote Peg (From \"Sonu Ke Titu Ki Sweety\")",
          "artist_id": "artist-art_8",
          "album_name": "Party Songs Neha Kakkar",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/fa/da/f1/fadaf1cf-6de5-1ea8-3486-afe440d88189/8903431734693_cover.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/6a/0a/09/6a0a0973-6215-4882-331c-98ab36cf288d/mzaf_280118276318717685.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-vivaan-meera-7",
        "blend_id": "blend-vivaan-meera",
        "song_id": "song-377",
        "source": "both_like",
        "score": 96,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-377",
          "title": "Jingle Bell (feat. Yo Yo Honey Singh)",
          "artist_id": "artist-art_8",
          "album_name": "Jingle Bell (feat. Yo Yo Honey Singh) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/0c/bf/f1/0cbff16d-d6da-d799-f5ec-a8a8bf723333/5059435857920_Cover.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Pop",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/a5/74/77/a5747740-7af4-f7d8-15e2-48d5eeb9683e/mzaf_5919428706759645916.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-vivaan-meera-8",
        "blend_id": "blend-vivaan-meera",
        "song_id": "song-378",
        "source": "both_like",
        "score": 96,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-378",
          "title": "Raat Jashan Di",
          "artist_id": "artist-art_8",
          "album_name": "Zorawar (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/05/de/6f/05de6f2d-b642-561b-32bf-95d6aadf6915/8902894357951_cover.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/e8/69/cd/e869cd94-eab5-58cf-c924-5c9bf3a1fe91/mzaf_5732607523231322872.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-vivaan-meera-9",
        "blend_id": "blend-vivaan-meera",
        "song_id": "song-379",
        "source": "both_like",
        "score": 99,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-379",
          "title": "ABCD",
          "artist_id": "artist-art_8",
          "album_name": "Yaariyan (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/b1/df/5a/b1df5a4f-64cc-a1f7-fb12-dad245a097c0/8902894354998_cover.jpg/400x400bb.jpg",
          "release_year": 2013,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f6/86/bc/f686bc8f-a550-3478-54f2-1bf0589891fc/mzaf_18322544587749938105.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-vivaan-meera-10",
        "blend_id": "blend-vivaan-meera",
        "song_id": "song-380",
        "source": "both_like",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-380",
          "title": "Glassy",
          "artist_id": "artist-art_8",
          "album_name": "Glassy - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ff/6f/48/ff6f48b9-4b4d-5c81-bdc0-f99d98aa4fff/8718857709367.png/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/48/c5/3b/48c53b27-8355-a2f2-2093-e5306a8b8a7a/mzaf_10600040817799695536.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-vivaan-meera-11",
        "blend_id": "blend-vivaan-meera",
        "song_id": "song-381",
        "source": "user_a",
        "score": 87,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-381",
          "title": "Issey Kehte Hain Hip Hop (feat. Lil Golu)",
          "artist_id": "artist-art_8",
          "album_name": "Issey Kehte Hain Hip Hop (feat. Lil Golu) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music111/v4/15/52/3a/15523a03-33d3-899b-3185-7bb52a3a032b/8902894355995_cover.jpg/400x400bb.jpg",
          "release_year": 2014,
          "genre": "Pop",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/cb/6d/b4/cb6db49f-6861-9950-c437-72acd417b045/mzaf_9281238542424180789.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-vivaan-meera-12",
        "blend_id": "blend-vivaan-meera",
        "song_id": "song-382",
        "source": "user_a",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-382",
          "title": "Aankhon Aankhon",
          "artist_id": "artist-art_8",
          "album_name": "Bhaag Johnny (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/8f/d1/19/8fd119bf-6414-cb06-d88c-b6363fc63f0e/8902894357319_cover.jpg/400x400bb.jpg",
          "release_year": 2015,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/52/e9/29/52e92977-0813-e7b1-5d94-695d8d399700/mzaf_13154591964111955756.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-vivaan-meera-13",
        "blend_id": "blend-vivaan-meera",
        "song_id": "song-383",
        "source": "user_a",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-383",
          "title": "Aata Majhi Satakli",
          "artist_id": "artist-art_8",
          "album_name": "Singham Returns (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music60/v4/81/89/15/818915bb-1d11-28b6-5e74-cf62a73faf48/8902894356107_cover.jpg/400x400bb.jpg",
          "release_year": 2014,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/a7/9b/e5/a79be592-2cd0-efd1-f00c-037d2a02e65b/mzaf_13731811658629490877.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-vivaan-meera-14",
        "blend_id": "blend-vivaan-meera",
        "song_id": "song-384",
        "source": "user_a",
        "score": 82,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-384",
          "title": "One Thousand Miles",
          "artist_id": "artist-art_8",
          "album_name": "Desi Kalakaar",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/b3/b5/d9/b3b5d986-7f6d-a860-b8aa-769e1eef1a92/8902894356299_cover.jpg/400x400bb.jpg",
          "release_year": 2014,
          "genre": "Pop",
          "mood": "Happy",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/68/d5/26/68d526f4-0c5a-37a1-baaa-6d595d7b0271/mzaf_14737006488536938810.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-vivaan-meera-15",
        "blend_id": "blend-vivaan-meera",
        "song_id": "song-385",
        "source": "user_a",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-385",
          "title": "Lungi Dance (From \"Lungi Dance\")",
          "artist_id": "artist-art_8",
          "album_name": "Yo Yo Honey Singh Is Back",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music62/v4/4e/9a/d0/4e9ad076-f106-c2be-f9e5-79729c418682/8903431671110_cover.jpg/400x400bb.jpg",
          "release_year": 2013,
          "genre": "Pop",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/a8/0e/ab/a80eab33-505c-5c20-43f1-f53b3843cc79/mzaf_6695957638650715662.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_8",
            "name": "Yo Yo Honey Singh",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/81/0b/a4/810ba47e-952c-8818-ad3c-9899b4928cd4/8902894354943_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-vivaan-meera-16",
        "blend_id": "blend-vivaan-meera",
        "song_id": "song-386",
        "source": "user_a",
        "score": 87,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-386",
          "title": "Kala Chashma",
          "artist_id": "artist-art_9",
          "album_name": "Bollywood Through the Years",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c9/1d/ac/c91dacd2-bb45-3ac2-3e90-56c99ba3cb69/mzaf_3124396366657563253.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_9",
            "name": "Badshah",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-vivaan-meera-17",
        "blend_id": "blend-vivaan-meera",
        "song_id": "song-387",
        "source": "user_a",
        "score": 81,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-387",
          "title": "She Move It Like",
          "artist_id": "artist-art_9",
          "album_name": "ONE (Original Never Ends)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/22/d2/a0/22d2a059-7a78-baaf-9f8b-5c515aebe086/886447271155.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Pop",
          "mood": "Happy",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/87/2d/40/872d403e-a68e-0f7d-97ac-271315cebd97/mzaf_6481861710929110727.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_9",
            "name": "Badshah",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-vivaan-meera-18",
        "blend_id": "blend-vivaan-meera",
        "song_id": "song-388",
        "source": "user_a",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-388",
          "title": "Kala Chashma",
          "artist_id": "artist-art_9",
          "album_name": "Baar Baar Dekho (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/14/b8/58/14b85883-40a4-0a2e-de65-130f55726ee6/840780180390.png/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/74/7b/68/747b68fa-55b4-1142-b961-cb2802e23836/mzaf_11714421354438245991.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_9",
            "name": "Badshah",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-vivaan-meera-19",
        "blend_id": "blend-vivaan-meera",
        "song_id": "song-389",
        "source": "user_a",
        "score": 87,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-389",
          "title": "Jugnu (feat. Nikhita Gandhi)",
          "artist_id": "artist-art_9",
          "album_name": "Jugnu (feat. Nikhita Gandhi) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/26/45/c0/2645c0f9-5e3f-99c3-70f4-a77d026d09df/21UM1IM28612.rgb.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Pop",
          "mood": "Happy",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c8/14/00/c81400a9-6a82-a041-0803-e8dbb3beec3c/mzaf_15524743408622132129.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_9",
            "name": "Badshah",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-vivaan-meera-20",
        "blend_id": "blend-vivaan-meera",
        "song_id": "song-390",
        "source": "user_b",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-390",
          "title": "Genda Phool (feat. Payal Dev)",
          "artist_id": "artist-art_9",
          "album_name": "Genda Phool (feat. Payal Dev) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/88/88/14/8888149b-06f3-d61e-fc46-5da101bb0d0a/886448368991.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Pop",
          "mood": "Happy",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e8/07/f6/e807f695-524d-fe64-8214-0377dde7a952/mzaf_12171306243399456334.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_9",
            "name": "Badshah",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-vivaan-meera-21",
        "blend_id": "blend-vivaan-meera",
        "song_id": "song-391",
        "source": "user_b",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-391",
          "title": "Wakhra Swag (feat. Badshah)",
          "artist_id": "artist-art_9",
          "album_name": "Wakhra Swag (feat. Badshah) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music18/v4/41/bb/26/41bb2675-d254-9e74-5de5-76eeeff151d8/mzm.mpjnqoxk.jpg/400x400bb.jpg",
          "release_year": 2015,
          "genre": "Pop",
          "mood": "Happy",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/16/ad/fc/16adfc56-4754-1a82-3aaa-7ee618a792cf/mzaf_10239667457317450764.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_9",
            "name": "Badshah",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-vivaan-meera-22",
        "blend_id": "blend-vivaan-meera",
        "song_id": "song-392",
        "source": "user_b",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-392",
          "title": "Tareefan",
          "artist_id": "artist-art_9",
          "album_name": "Full Volume Bollywood",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ac/85/59/ac8559a5-b3bf-c0f8-b13b-da7ac972094a/8909024120218.png/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e4/39/47/e43947d8-bcea-2215-a85f-1a18c03a8ca2/mzaf_7184638584885087510.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_9",
            "name": "Badshah",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-vivaan-meera-23",
        "blend_id": "blend-vivaan-meera",
        "song_id": "song-393",
        "source": "user_b",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-393",
          "title": "Abhi Toh Party Shuru Hui Hai",
          "artist_id": "artist-art_9",
          "album_name": "Khoobsurat (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/a9/0a/42/a90a42be-f307-77aa-56ff-fcaefcfb1f08/8902894356282_cover.jpg/400x400bb.jpg",
          "release_year": 2014,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/cd/b9/90/cdb990a5-155d-41ef-78d1-72f404da8438/mzaf_9064427207501693721.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_9",
            "name": "Badshah",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-vivaan-meera-24",
        "blend_id": "blend-vivaan-meera",
        "song_id": "song-394",
        "source": "user_b",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-394",
          "title": "Dj Waley Babu (feat. Aastha Gill)",
          "artist_id": "artist-art_9",
          "album_name": "Dj Waley Babu (feat. Aastha Gill) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/d6/2b/f6/d62bf62b-7637-6522-7b55-1a0ca4f104f7/886445294347.jpg/400x400bb.jpg",
          "release_year": 2015,
          "genre": "Pop",
          "mood": "Happy",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/04/c1/0f/04c10fdd-2e81-d110-7bd5-146105ffb813/mzaf_15993280989453436481.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_9",
            "name": "Badshah",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-vivaan-meera-25",
        "blend_id": "blend-vivaan-meera",
        "song_id": "song-395",
        "source": "user_b",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-395",
          "title": "Tareefan",
          "artist_id": "artist-art_9",
          "album_name": "Veere Di Wedding (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/8a/3d/fd/8a3dfd29-1226-10a9-31bf-bf8cdf64c894/840780181311.png/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/cf/73/8c/cf738cd2-526d-e469-e152-770fc6f1953a/mzaf_4562583036479889437.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_9",
            "name": "Badshah",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-vivaan-meera-26",
        "blend_id": "blend-vivaan-meera",
        "song_id": "song-396",
        "source": "user_b",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-396",
          "title": "Kala Chashma",
          "artist_id": "artist-art_9",
          "album_name": "Full Volume Bollywood",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ac/85/59/ac8559a5-b3bf-c0f8-b13b-da7ac972094a/8909024120218.png/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/9e/52/a5/9e52a53f-331c-7213-11d8-ea4787ee85e7/mzaf_8302024757071733243.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_9",
            "name": "Badshah",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-vivaan-meera-27",
        "blend_id": "blend-vivaan-meera",
        "song_id": "song-397",
        "source": "user_b",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-397",
          "title": "Garmi (From \"Street Dancer 3D\") (feat. Varun Dhawan)",
          "artist_id": "artist-art_9",
          "album_name": "Garmi (From \"Street Dancer 3D\") (feat. Varun Dhawan) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/43/78/ad/4378ad8f-939a-2034-3bdc-9355e8cbf9ad/8903431762962_cover.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2d/02/3c/2d023c8e-482b-2035-6431-9d4cb0884277/mzaf_4548149122421813644.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_9",
            "name": "Badshah",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-vivaan-meera-28",
        "blend_id": "blend-vivaan-meera",
        "song_id": "song-398",
        "source": "user_b",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-398",
          "title": "Badshah",
          "artist_id": "artist-art_9",
          "album_name": "Badshah - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/93/ef/b9/93efb9e2-2135-63a9-72ad-0056efd40d2f/8903431877437_cover.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview122/v4/9e/e7/47/9ee747c7-545e-f817-e995-bcb787b28915/mzaf_8352081040588460381.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_9",
            "name": "Badshah",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      }
    ]
  },
  {
    "id": "blend-shreyas-devika",
    "userA": {
      "id": "user-shreyas",
      "name": "Shreyas Iyer",
      "username": "shreyas_i",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Shreyas",
      "bio": "Rock, fusion instruments, and high bpm beats.",
      "genres": [
        "Rock",
        "Fusion",
        "Electronic"
      ],
      "score": 87,
      "status": "Playing Dil Chahta Hai"
    },
    "userB": {
      "id": "user-devika",
      "name": "Devika Menon",
      "username": "devika_m",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Devika",
      "bio": "Melodies from Kerala to Mumbai.",
      "genres": [
        "Fusion",
        "Indie",
        "Bollywood"
      ],
      "score": 87,
      "status": "Listening to Jiya Jale"
    },
    "name": "Shreyas & Devika: Progressive Fusion & Indian Rock",
    "description": "Electric riffs meeting classical rhythms, energetic rock anthems, and vibrant tunes.",
    "code": "BLEND-SD87",
    "score": 87,
    "cover": "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600",
    "tags": [
      "Rock",
      "Fusion",
      "Electric"
    ],
    "songs": [
      {
        "id": "bs-blend-shreyas-devika-1",
        "blend_id": "blend-shreyas-devika",
        "song_id": "song-408",
        "source": "both_like",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-408",
          "title": "Mercy",
          "artist_id": "artist-art_9",
          "album_name": "Mercy - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/30/1c/f4/301cf45f-2f7a-c97e-d024-72969b225c28/886446441559.jpg/400x400bb.jpg",
          "release_year": 2017,
          "genre": "Pop",
          "mood": "Happy",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/80/8b/4b/808b4bbe-5467-e8cd-19e1-b0ccab081e6e/mzaf_11188697243357293187.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_9",
            "name": "Badshah",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-shreyas-devika-2",
        "blend_id": "blend-shreyas-devika",
        "song_id": "song-409",
        "source": "both_like",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-409",
          "title": "Saturday Saturday",
          "artist_id": "artist-art_9",
          "album_name": "Humpty Sharma Ki Dulhania (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/24/a5/a4/24a5a4bf-5854-abf3-a834-845c0fef65c6/886444676540.jpg/400x400bb.jpg",
          "release_year": 2014,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/3f/36/ec/3f36ec8a-06b8-f14d-c715-b80e1526d4a2/mzaf_1485983431588059130.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_9",
            "name": "Badshah",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-shreyas-devika-3",
        "blend_id": "blend-shreyas-devika",
        "song_id": "song-410",
        "source": "both_like",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-410",
          "title": "Sawan Mein Lag Gayi Aag",
          "artist_id": "artist-art_9",
          "album_name": "Ginny Weds Sunny (Original Motion Picture Soundtrack) - EP",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/06/2f/fd/062ffde0-7f50-0952-8974-54e05ebf9238/886448792802.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/f9/f6/39/f9f63994-337c-5f29-044f-df14c85be190/mzaf_2902710391912692075.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_9",
            "name": "Badshah",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-shreyas-devika-4",
        "blend_id": "blend-shreyas-devika",
        "song_id": "song-411",
        "source": "both_like",
        "score": 98,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-411",
          "title": "Badshah",
          "artist_id": "artist-art_9",
          "album_name": "Badshah - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/c1/a2/31/c1a23110-df7e-919a-5b1f-e834d7799f44/8905992503329.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Pop",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/0c/b2/9a/0cb29a99-cfc0-4426-cf7f-1aee17e7a30b/mzaf_9176093180621319018.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_9",
            "name": "Badshah",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-shreyas-devika-5",
        "blend_id": "blend-shreyas-devika",
        "song_id": "song-412",
        "source": "both_like",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-412",
          "title": "The Breakup Song",
          "artist_id": "artist-art_9",
          "album_name": "Ae Dil Hai Mushkil (Deluxe Edition) [Original Motion Picture Soundtrack]",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/43/3c/7a/433c7a84-116b-4001-115e-c8e34d57ebd0/886446235608.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/28/85/b7/2885b785-f94c-d8f6-c788-d5264690a209/mzaf_11909936502749911456.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_9",
            "name": "Badshah",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-shreyas-devika-6",
        "blend_id": "blend-shreyas-devika",
        "song_id": "song-413",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-413",
          "title": "Koka",
          "artist_id": "artist-art_9",
          "album_name": "Khandaani Shafakhana (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/99/e3/6b/99e36bb3-862a-33dc-8e1b-0138e8444003/8902894360876_cover.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6b/f9/70/6bf97005-2764-75a2-25bc-3524e3897e5c/mzaf_14392421166290052269.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_9",
            "name": "Badshah",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-shreyas-devika-7",
        "blend_id": "blend-shreyas-devika",
        "song_id": "song-414",
        "source": "both_like",
        "score": 98,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-414",
          "title": "Tauba (feat. Badshah)",
          "artist_id": "artist-art_9",
          "album_name": "Tauba (feat. Badshah) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/48/93/96/489396d3-f81c-c701-91a8-d0307a9802c5/5054197195105.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Pop",
          "mood": "Happy",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview112/v4/62/ca/36/62ca36b3-a850-f067-d555-6ce99accf769/mzaf_2731528932524791962.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_9",
            "name": "Badshah",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-shreyas-devika-8",
        "blend_id": "blend-shreyas-devika",
        "song_id": "song-415",
        "source": "both_like",
        "score": 97,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-415",
          "title": "Gori Hai Kalaiyan (From \"Mere Husband Ki Biwi\")",
          "artist_id": "artist-art_9",
          "album_name": "Gori Hai Kalaiyan (From \"Mere Husband Ki Biwi\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/76/84/85/768485fe-5ca5-27ce-6e8a-b734e107a82c/cover.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/70/e9/c9/70e9c9fc-2433-39e4-ac14-e3339a914fa4/mzaf_10835642865353987914.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_9",
            "name": "Badshah",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-shreyas-devika-9",
        "blend_id": "blend-shreyas-devika",
        "song_id": "song-416",
        "source": "both_like",
        "score": 97,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-416",
          "title": "Baaki Baatein Peene Baad (Shots) [feat. Badshah]",
          "artist_id": "artist-art_9",
          "album_name": "Baaki Baatein Peene Baad (Shots) [feat. Badshah] - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/48/23/7b/48237b3e-cbfd-b443-6621-2e0ce96c0572/886445516999.jpg/400x400bb.jpg",
          "release_year": 2015,
          "genre": "Pop",
          "mood": "Happy",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0c/df/8d/0cdf8ddf-c1a5-bc2a-992f-cb67365dd29b/mzaf_16700094291405962238.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_9",
            "name": "Badshah",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-shreyas-devika-10",
        "blend_id": "blend-shreyas-devika",
        "song_id": "song-417",
        "source": "both_like",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-417",
          "title": "Sheher Ki Ladki",
          "artist_id": "artist-art_9",
          "album_name": "Khandaani Shafakhana (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/99/e3/6b/99e36bb3-862a-33dc-8e1b-0138e8444003/8902894360876_cover.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/4c/09/08/4c090822-1ca3-47ee-d3b3-fb1d421e9305/mzaf_9654146337674904112.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_9",
            "name": "Badshah",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-shreyas-devika-11",
        "blend_id": "blend-shreyas-devika",
        "song_id": "song-418",
        "source": "user_a",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-418",
          "title": "Badshah",
          "artist_id": "artist-art_9",
          "album_name": "Big On Big - EP",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/16/45/13/164513f4-9056-089a-8ad2-44bacc592b96/5059552763968.jpg/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Pop",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a8/b0/f8/a8b0f88c-eb9a-5849-8511-e5569c040f91/mzaf_15953210713785772978.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_9",
            "name": "Badshah",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-shreyas-devika-12",
        "blend_id": "blend-shreyas-devika",
        "song_id": "song-419",
        "source": "user_a",
        "score": 84,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-419",
          "title": "Garmi (feat. Varun Dhawan)",
          "artist_id": "artist-art_9",
          "album_name": "Street Dancer 3D (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/91/ac/d1/91acd111-678b-05bb-469f-c15e9cb23baf/8902894361088_cover.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/9b/e3/b6/9be3b648-6af8-bb56-4eab-37e7b29ebd45/mzaf_10310336857088131434.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_9",
            "name": "Badshah",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-shreyas-devika-13",
        "blend_id": "blend-shreyas-devika",
        "song_id": "song-420",
        "source": "user_a",
        "score": 88,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-420",
          "title": "Bad Boy",
          "artist_id": "artist-art_9",
          "album_name": "Saaho (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/e7/11/85/e711852e-ca3f-b6b4-8182-4c53a1fe04e0/8903431739186_cover.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Pop",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/e0/8c/82/e08c82bb-2cb2-8ed5-4a5a-0bcb615c0b8d/mzaf_13953440925500167646.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_9",
            "name": "Badshah",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-shreyas-devika-14",
        "blend_id": "blend-shreyas-devika",
        "song_id": "song-421",
        "source": "user_a",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-421",
          "title": "The Humma Song (From \"OK Jaanu\")",
          "artist_id": "artist-art_9",
          "album_name": "Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Video51/v4/e3/81/67/e38167ba-24d6-61fe-5b5e-8d47b287b58a/8864462969130101VIC.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://video-ssl.itunes.apple.com/itunes-assets/Video115/v4/83/58/aa/8358aacf-792f-3305-dec7-2bb433f93402/mzvf_6155291393037439806.1920w.h264lc.U.p.m4v",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_9",
            "name": "Badshah",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-shreyas-devika-15",
        "blend_id": "blend-shreyas-devika",
        "song_id": "song-422",
        "source": "user_a",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-422",
          "title": "Jugnu (feat. Nikhita Gandhi)",
          "artist_id": "artist-art_9",
          "album_name": "Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Video126/v4/9d/a7/08/9da70826-dc3c-92e4-6960-e1917c5f632a/21UM1IM29061.crop.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Pop",
          "mood": "Happy",
          "external_url": "https://video-ssl.itunes.apple.com/itunes-assets/Video126/v4/9c/3c/fd/9c3cfd5c-1c5f-302b-af22-f8189d00703a/mzvf_12339005605031192049.1920w.h264lc.U.p.m4v",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_9",
            "name": "Badshah",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-shreyas-devika-16",
        "blend_id": "blend-shreyas-devika",
        "song_id": "song-423",
        "source": "user_a",
        "score": 88,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-423",
          "title": "Kya Yahi Pyar Hai (From \"Rocky\")",
          "artist_id": "artist-art_10",
          "album_name": "Rocky (Original Motion Picture Soundtrack / Remastered)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/2e/54/54/2e545469-9a09-74f0-38e1-d4d07ef47307/mzaf_11255045249735321360.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-shreyas-devika-17",
        "blend_id": "blend-shreyas-devika",
        "song_id": "song-424",
        "source": "user_a",
        "score": 85,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-424",
          "title": "Hum Tumse Mile (From \"Rocky\")",
          "artist_id": "artist-art_10",
          "album_name": "Rocky (Original Motion Picture Soundtrack / Remastered)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0a/37/44/0a374405-18c5-6b6b-f16f-1695a03bf937/mzaf_6984227634155726595.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-shreyas-devika-18",
        "blend_id": "blend-shreyas-devika",
        "song_id": "song-425",
        "source": "user_a",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-425",
          "title": "Tujhe Dekha To",
          "artist_id": "artist-art_10",
          "album_name": "Dilwale Dulhania Le Jayenge (Original Motion Picture Soundtrack) [Dialogues Version]",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music62/v4/46/58/97/465897ed-fe10-e218-4cac-02c69ca36ad0/191773207717.jpg/400x400bb.jpg",
          "release_year": 2003,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/df/53/2d/df532db9-42a5-1657-dc66-252a0fc951cf/mzaf_11264658299886102641.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-shreyas-devika-19",
        "blend_id": "blend-shreyas-devika",
        "song_id": "song-426",
        "source": "user_a",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-426",
          "title": "Aap Ki Nazron Ne Samjha",
          "artist_id": "artist-art_10",
          "album_name": "Anpadh (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3e/2b/92/3e2b926c-1189-e2f9-abf4-787f26e48482/191773208899.jpg/400x400bb.jpg",
          "release_year": 1949,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/5f/0f/f9/5f0ff9e9-a2ac-9440-1d51-574156851617/mzaf_13360931264354736072.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-shreyas-devika-20",
        "blend_id": "blend-shreyas-devika",
        "song_id": "song-427",
        "source": "user_b",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-427",
          "title": "Tere Bina Zindagi Se",
          "artist_id": "artist-art_10",
          "album_name": "Aandhi (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/e8/38/d6/e838d6b2-73ea-c36e-4b17-ad21de48c1c6/191773199487.jpg/400x400bb.jpg",
          "release_year": 1975,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/22/b0/a1/22b0a12b-e5f6-a0db-237d-b348b2571187/mzaf_8187641348057442453.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-shreyas-devika-21",
        "blend_id": "blend-shreyas-devika",
        "song_id": "song-428",
        "source": "user_b",
        "score": 87,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-428",
          "title": "Tere Liye",
          "artist_id": "artist-art_10",
          "album_name": "Veer-Zaara (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/54/bf/16/54bf16a4-e56b-64aa-4afa-f5a122d1e283/849486008182_cover.jpg/400x400bb.jpg",
          "release_year": 2004,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5d/7c/62/5d7c6266-dfb1-e097-15e4-91291cbb71d9/mzaf_7716574973238227353.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-shreyas-devika-22",
        "blend_id": "blend-shreyas-devika",
        "song_id": "song-429",
        "source": "user_b",
        "score": 82,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-429",
          "title": "Kabhi Kabhi Mere",
          "artist_id": "artist-art_10",
          "album_name": "Kabhi Kabhie (Original Motion Picture Soundtrack) [Dialogues Version]",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/81/5c/64/815c64aa-110e-082d-dfaf-a4ef1e9f1092/191773203092.jpg/400x400bb.jpg",
          "release_year": 1976,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/f0/3f/8a/f03f8ac3-eb38-944a-8c4c-07e63da57c78/mzaf_5317507552684011236.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-shreyas-devika-23",
        "blend_id": "blend-shreyas-devika",
        "song_id": "song-430",
        "source": "user_b",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-430",
          "title": "Jiya Jale",
          "artist_id": "artist-art_10",
          "album_name": "Dil Se (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/8e/f8/85/8ef88544-a6c7-018b-0a75-dc3b6b024fa0/cover.jpg/400x400bb.jpg",
          "release_year": 1998,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/83/f9/e4/83f9e448-8081-1c7f-a0a0-62ada304593d/mzaf_6118127148134562254.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-shreyas-devika-24",
        "blend_id": "blend-shreyas-devika",
        "song_id": "song-431",
        "source": "user_b",
        "score": 88,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-431",
          "title": "Dil To Pagal Hai",
          "artist_id": "artist-art_10",
          "album_name": "Dil To Pagal Hai (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/bd/76/33/bd76333b-c994-6bb7-f83e-201c1392f8c3/849486005907_cover.jpg/400x400bb.jpg",
          "release_year": 1997,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/73/88/b6/7388b690-f530-b639-6b10-757e27bacb90/mzaf_18169717483241928989.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-shreyas-devika-25",
        "blend_id": "blend-shreyas-devika",
        "song_id": "song-432",
        "source": "user_b",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-432",
          "title": "Kabhi Khushi Kabhie Gham",
          "artist_id": "artist-art_10",
          "album_name": "Kabhi Khushi Kabhie Gham (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/86/d3/96/86d396fd-9230-aab9-115b-bada9149d8de/888880945778.jpg/400x400bb.jpg",
          "release_year": 2001,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a4/a1/5f/a4a15f4e-b60f-3d8a-8b0e-881036f3e8d5/mzaf_9877276270979838768.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-shreyas-devika-26",
        "blend_id": "blend-shreyas-devika",
        "song_id": "song-433",
        "source": "user_b",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-433",
          "title": "Yeh Hum Aa Gaye Hain Kahaan",
          "artist_id": "artist-art_10",
          "album_name": "Veer-Zaara (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/54/bf/16/54bf16a4-e56b-64aa-4afa-f5a122d1e283/849486008182_cover.jpg/400x400bb.jpg",
          "release_year": 2004,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e5/9e/20/e59e207e-0b6d-d07f-d097-9f11239394e2/mzaf_1338570310783970957.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-shreyas-devika-27",
        "blend_id": "blend-shreyas-devika",
        "song_id": "song-434",
        "source": "user_b",
        "score": 87,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-434",
          "title": "Mere Khwabon Mein",
          "artist_id": "artist-art_10",
          "album_name": "Dilwale Dulhania Le Jayenge (Original Motion Picture Soundtrack) [Dialogues Version]",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music62/v4/46/58/97/465897ed-fe10-e218-4cac-02c69ca36ad0/191773207717.jpg/400x400bb.jpg",
          "release_year": 2005,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e5/ff/f5/e5fff5d7-333d-ba67-f277-2e546fe9706d/mzaf_11398210796556477444.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-shreyas-devika-28",
        "blend_id": "blend-shreyas-devika",
        "song_id": "song-435",
        "source": "user_b",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-435",
          "title": "Lag Ja Gale Se Phir (From \"Woh Kaun Thi\")",
          "artist_id": "artist-art_10",
          "album_name": "Lag Ja Gale - Best of Lata Mangeshkar and Madan Mohan",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/9f/9d/b0/9f9db035-656e-b0c5-d3d1-b933e0fef037/192562250242.jpg/400x400bb.jpg",
          "release_year": 1949,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/da/23/a4/da23a41e-2b16-3256-4d84-95f91bc4c6dd/mzaf_866682565809534623.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      }
    ]
  },
  {
    "id": "blend-aryan-neha",
    "userA": {
      "id": "user-aryan",
      "name": "Aryan Khanna",
      "username": "aryan_k",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Aryan",
      "bio": "Weekend party DJ and house music connoisseur.",
      "genres": [
        "Dance",
        "EDM",
        "Punjabi"
      ],
      "score": 95,
      "status": "Playing Kala Chashma"
    },
    "userB": {
      "id": "user-neha",
      "name": "Neha Gupta",
      "username": "neha_g",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Neha",
      "bio": "Bollywood bangers and cardio motivation tracks.",
      "genres": [
        "Bollywood",
        "Dance",
        "Pop"
      ],
      "score": 95,
      "status": "Playing London Thumakda"
    },
    "name": "Aryan & Neha: Club Bangers & Punjabi Dancefloor",
    "description": "Floor-shaking club mixes, Punjabi party tracks, and non-stop weekend energy.",
    "code": "BLEND-AN95",
    "score": 95,
    "cover": "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600",
    "tags": [
      "Club",
      "Punjabi",
      "Dance"
    ],
    "songs": [
      {
        "id": "bs-blend-aryan-neha-1",
        "blend_id": "blend-aryan-neha",
        "song_id": "song-445",
        "source": "both_like",
        "score": 98,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-445",
          "title": "Ek Pyar Ka Naghma Hai",
          "artist_id": "artist-art_10",
          "album_name": "Shor (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/aa/01/cb/aa01cbfe-b07f-cfb3-0eca-9fbf952ccdd5/191773226947.jpg/400x400bb.jpg",
          "release_year": 1972,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/b4/42/c6/b442c6b8-781e-36c5-c522-d9910bdff23e/mzaf_12005349197730409919.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aryan-neha-2",
        "blend_id": "blend-aryan-neha",
        "song_id": "song-446",
        "source": "both_like",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-446",
          "title": "Ye Dil Tum Bin Lagta Nahin",
          "artist_id": "artist-art_10",
          "album_name": "Izzat (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/4e/08/8a/4e088aa6-785c-a9a5-5a19-0dbfd6a32428/191773210878.jpg/400x400bb.jpg",
          "release_year": 1968,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/f1/81/14/f181140a-1db0-d036-7753-f9382c298eb4/mzaf_5940693020972871480.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aryan-neha-3",
        "blend_id": "blend-aryan-neha",
        "song_id": "song-447",
        "source": "both_like",
        "score": 96,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-447",
          "title": "Dholna",
          "artist_id": "artist-art_10",
          "album_name": "Dil To Pagal Hai (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/bd/76/33/bd76333b-c994-6bb7-f83e-201c1392f8c3/849486005907_cover.jpg/400x400bb.jpg",
          "release_year": 1997,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/3a/1a/e0/3a1ae049-eb0e-e984-96b0-2568f80324f5/mzaf_575775366593346348.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aryan-neha-4",
        "blend_id": "blend-aryan-neha",
        "song_id": "song-448",
        "source": "both_like",
        "score": 99,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-448",
          "title": "Saun Di Jhadi",
          "artist_id": "artist-art_10",
          "album_name": "Saun Di Jhadi - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/98/c8/cd/98c8cd63-f3ba-bfaa-573e-6532f63e5fcf/198588226216.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ac/9d/f6/ac9df6aa-a8d0-e0e5-a9d3-320003b3d532/mzaf_10287936804380755858.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aryan-neha-5",
        "blend_id": "blend-aryan-neha",
        "song_id": "song-449",
        "source": "both_like",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-449",
          "title": "Koi Ladki Hai",
          "artist_id": "artist-art_10",
          "album_name": "Dil To Pagal Hai (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/bd/76/33/bd76333b-c994-6bb7-f83e-201c1392f8c3/849486005907_cover.jpg/400x400bb.jpg",
          "release_year": 1997,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f5/7d/ab/f57dab2a-7a52-a5a0-a0ba-4556702ced66/mzaf_1464016266790657041.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aryan-neha-6",
        "blend_id": "blend-aryan-neha",
        "song_id": "song-450",
        "source": "both_like",
        "score": 97,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-450",
          "title": "Aap Ki Ankhon Mein Kuch",
          "artist_id": "artist-art_10",
          "album_name": "Ghar (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/df/0e/52/df0e52a6-cc06-ff73-3d79-a7cd90db170e/191773224431.jpg/400x400bb.jpg",
          "release_year": 1978,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/01/76/2a/01762a10-e40a-73f7-018a-f78088b0b90b/mzaf_10231671545112036858.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aryan-neha-7",
        "blend_id": "blend-aryan-neha",
        "song_id": "song-451",
        "source": "both_like",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-451",
          "title": "Zinda Rehti Hain Mohabbatein",
          "artist_id": "artist-art_10",
          "album_name": "Mohabbatein (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/4f/24/ae/4f24ae5f-928e-5f34-4c98-a4b6abfa26e2/849486008014_cover.jpg/400x400bb.jpg",
          "release_year": 2000,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/11/fc/c6/11fcc696-29c5-b4d8-e123-3b9bb1a40337/mzaf_15111651832450613377.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aryan-neha-8",
        "blend_id": "blend-aryan-neha",
        "song_id": "song-452",
        "source": "both_like",
        "score": 96,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-452",
          "title": "Aisa Des Hai Mera",
          "artist_id": "artist-art_10",
          "album_name": "Veer-Zaara (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/54/bf/16/54bf16a4-e56b-64aa-4afa-f5a122d1e283/849486008182_cover.jpg/400x400bb.jpg",
          "release_year": 2004,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/5a/59/cc/5a59cc08-82db-7d93-3f91-d525f4d95831/mzaf_12892482523178484894.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aryan-neha-9",
        "blend_id": "blend-aryan-neha",
        "song_id": "song-453",
        "source": "both_like",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-453",
          "title": "Saagar Kinare",
          "artist_id": "artist-art_10",
          "album_name": "Saagar (Original Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/be/28/b4/be28b4a5-5b0e-231a-b3ed-0c172fb0bb7b/00044006423326.rgb.jpg/400x400bb.jpg",
          "release_year": 1985,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/53/2a/d5/532ad5a1-a109-2698-3037-392dcd952f19/mzaf_7341347536653357008.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aryan-neha-10",
        "blend_id": "blend-aryan-neha",
        "song_id": "song-454",
        "source": "both_like",
        "score": 97,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-454",
          "title": "Rimjhim Gire Sawan (Duet)",
          "artist_id": "artist-art_10",
          "album_name": "Manzil (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/45/9d/7c/459d7c5f-0fd7-f2f0-383e-037f263de760/191773225506.jpg/400x400bb.jpg",
          "release_year": 1977,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/1b/28/8a/1b288ae1-af88-e95c-3b2a-db2ae9790f27/mzaf_13442548986443197082.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aryan-neha-11",
        "blend_id": "blend-aryan-neha",
        "song_id": "song-455",
        "source": "user_a",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-455",
          "title": "Pyar Kar",
          "artist_id": "artist-art_10",
          "album_name": "Dil To Pagal Hai (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/bd/76/33/bd76333b-c994-6bb7-f83e-201c1392f8c3/849486005907_cover.jpg/400x400bb.jpg",
          "release_year": 1997,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0d/05/2e/0d052ead-dfff-a63d-3886-350c94afd85b/mzaf_12821247916924043173.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aryan-neha-12",
        "blend_id": "blend-aryan-neha",
        "song_id": "song-456",
        "source": "user_a",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-456",
          "title": "Hanuman Chalisa",
          "artist_id": "artist-art_10",
          "album_name": "Shree Hanuman Chalisa",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/38/91/ae/3891ae3a-1843-3d37-a2c7-71737d89390a/8902894684460_cover.jpg/400x400bb.jpg",
          "release_year": 2009,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/10/55/78/1055783d-694f-142f-462b-6f18de208ea5/mzaf_4121515982683726307.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aryan-neha-13",
        "blend_id": "blend-aryan-neha",
        "song_id": "song-457",
        "source": "user_a",
        "score": 82,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-457",
          "title": "Kya Yahi Pyar Hai (From \"Rocky\")",
          "artist_id": "artist-art_10",
          "album_name": "Chalte Chalte... Kishore Da’s Greatest Hits",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/a7/dc/0b/a7dc0bf3-aeeb-f56d-710e-bd874bcbb160/12UMGIM44705.rgb.jpg/400x400bb.jpg",
          "release_year": 1981,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d7/fd/36/d7fd3699-5542-dd3c-c64d-73e0f9fa0289/mzaf_830240966925690672.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aryan-neha-14",
        "blend_id": "blend-aryan-neha",
        "song_id": "song-458",
        "source": "user_a",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-458",
          "title": "Agar Tum Na Hote (Female Version)",
          "artist_id": "artist-art_10",
          "album_name": "Agar Tum Na Hote (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/5b/d2/f2/5bd2f219-48a7-79c4-b6ca-f518ba7ea265/dj.pzoyvtby.jpg/400x400bb.jpg",
          "release_year": 1983,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0c/5b/5e/0c5b5e93-a423-2b8c-af29-883384006f5c/mzaf_9543259695669773236.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aryan-neha-15",
        "blend_id": "blend-aryan-neha",
        "song_id": "song-459",
        "source": "user_a",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-459",
          "title": "Bahon Mein Chale Aao",
          "artist_id": "artist-art_10",
          "album_name": "Anamika (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/10/68/d4/1068d4fe-424e-7c47-a89e-6751fecc9a06/191773203948.jpg/400x400bb.jpg",
          "release_year": 1973,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/85/69/4a/85694ade-3327-5050-ed15-c7a2ac4dbe02/mzaf_9753948649370132622.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aryan-neha-16",
        "blend_id": "blend-aryan-neha",
        "song_id": "song-460",
        "source": "user_a",
        "score": 85,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-460",
          "title": "Tum Aa Gaye Ho Noor Aa Gaya",
          "artist_id": "artist-art_10",
          "album_name": "Aandhi (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/e8/38/d6/e838d6b2-73ea-c36e-4b17-ad21de48c1c6/191773199487.jpg/400x400bb.jpg",
          "release_year": 1975,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c9/84/27/c9842719-7dbf-ff28-0eaf-04b9818128e9/mzaf_885360980373775027.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aryan-neha-17",
        "blend_id": "blend-aryan-neha",
        "song_id": "song-461",
        "source": "user_a",
        "score": 81,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-461",
          "title": "Andekhi Anjaani",
          "artist_id": "artist-art_10",
          "album_name": "Mujhse Dosti Karoge (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/b5/27/34/b52734e9-1d22-6105-caeb-32c5fdb5b949/849486008021_cover.jpg/400x400bb.jpg",
          "release_year": 2002,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/19/da/a4/19daa4ce-e292-ac5c-a04d-c796dc91b561/mzaf_14783205223813406915.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aryan-neha-18",
        "blend_id": "blend-aryan-neha",
        "song_id": "song-462",
        "source": "user_a",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-462",
          "title": "Salame Ishq Meri Jaan",
          "artist_id": "artist-art_10",
          "album_name": "Muqaddar Ka Sikandar (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/94/49/3d/94493d91-5402-46e5-63f2-45750f588680/191773204129.jpg/400x400bb.jpg",
          "release_year": 1978,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/07/92/b1/0792b108-31da-f5da-d25d-d74b6bf2a0a8/mzaf_6409687347674089992.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aryan-neha-19",
        "blend_id": "blend-aryan-neha",
        "song_id": "song-463",
        "source": "user_a",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-463",
          "title": "Tujhse Naraz Nahin Zindagi (Female Vocals)",
          "artist_id": "artist-art_10",
          "album_name": "Masoom (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/f6/3c/27/f63c2797-1cf1-eaba-0d22-040b7aa998ad/191773225513.jpg/400x400bb.jpg",
          "release_year": 1983,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/42/e1/74/42e174fb-293f-cb17-5edf-bbbd465c5d51/mzaf_9786165281091750531.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aryan-neha-20",
        "blend_id": "blend-aryan-neha",
        "song_id": "song-464",
        "source": "user_b",
        "score": 81,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-464",
          "title": "Kya Yahi Pyar Hai",
          "artist_id": "artist-art_10",
          "album_name": "Rocky (Original Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/e5/88/fb/e588fbdc-d51c-3566-19b9-5b326d9ba0b2/00602498246665.rgb.jpg/400x400bb.jpg",
          "release_year": 1981,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2a/28/ff/2a28ffe6-34a2-2043-5cf5-9df288dbd04f/mzaf_10493173558649972589.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aryan-neha-21",
        "blend_id": "blend-aryan-neha",
        "song_id": "song-465",
        "source": "user_b",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-465",
          "title": "Jaane Dil Mein",
          "artist_id": "artist-art_10",
          "album_name": "Mujhse Dosti Karoge (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/b5/27/34/b52734e9-1d22-6105-caeb-32c5fdb5b949/849486008021_cover.jpg/400x400bb.jpg",
          "release_year": 2002,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/51/97/80/519780c6-bc85-b9f4-3a17-4c5b3468a7a7/mzaf_17935593270275465548.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aryan-neha-22",
        "blend_id": "blend-aryan-neha",
        "song_id": "song-466",
        "source": "user_b",
        "score": 82,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-466",
          "title": "Aankhein Khuli (From \"Mohabbatein\")",
          "artist_id": "artist-art_10",
          "album_name": "Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Video5/v4/bb/7f/1b/bb7f1bf9-f6eb-b10f-9df6-0c2c064ba615/cover.jpg/400x400bb.jpg",
          "release_year": 2000,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://video-ssl.itunes.apple.com/itunes-assets/Video115/v4/a8/1c/f8/a81cf831-fbba-3762-aa08-fc4537135eca/mzvf_4756538943286979019.640x274.h264lc.U.p.m4v",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aryan-neha-23",
        "blend_id": "blend-aryan-neha",
        "song_id": "song-467",
        "source": "user_b",
        "score": 85,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-467",
          "title": "Do Pal (From \"Veer-Zaara\")",
          "artist_id": "artist-art_10",
          "album_name": "Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Video3/v4/2d/82/19/2d8219cd-ba7e-d2ab-2046-cce70a63099b/cover.jpg/400x400bb.jpg",
          "release_year": 2004,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://video-ssl.itunes.apple.com/itunes-assets/Video115/v4/1b/f8/74/1bf87439-2b8d-7a8f-43cb-35dfb6643bb0/mzvf_2017407245487224950.640x274.h264lc.U.p.m4v",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aryan-neha-24",
        "blend_id": "blend-aryan-neha",
        "song_id": "song-468",
        "source": "user_b",
        "score": 88,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-468",
          "title": "Dholna (From \"Dil To Pagal Hai\")",
          "artist_id": "artist-art_10",
          "album_name": "Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Video3/v4/50/7b/bb/507bbbdd-bd03-e9ce-b7cf-86e87191ae82/cover.jpg/400x400bb.jpg",
          "release_year": 1997,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://video-ssl.itunes.apple.com/itunes-assets/Video115/v4/4e/fc/99/4efc99cc-4a13-a5cb-149a-650210e0af5e/mzvf_3209417393514056733.640x274.h264lc.U.p.m4v",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_10",
            "name": "Lata Mangeshkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aryan-neha-25",
        "blend_id": "blend-aryan-neha",
        "song_id": "song-469",
        "source": "user_b",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-469",
          "title": "Qurbani Qurbani (From \"Qurbani\")",
          "artist_id": "artist-art_11",
          "album_name": "Qurbani (Original Motion Picture Soundtrack / Remastered)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/99/b2/44/99b244ee-708e-84df-1121-e812129f3ddd/mzaf_18395950542390741147.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_11",
            "name": "Kishore Kumar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aryan-neha-26",
        "blend_id": "blend-aryan-neha",
        "song_id": "song-470",
        "source": "user_b",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-470",
          "title": "Doston Ko Salaam (From \"Rocky\")",
          "artist_id": "artist-art_11",
          "album_name": "Rocky (Original Motion Picture Soundtrack / Remastered)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a1/5a/b6/a15ab601-d8f7-80ec-2a11-50a6b8e9cbed/mzaf_17183638221667394180.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_11",
            "name": "Kishore Kumar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aryan-neha-27",
        "blend_id": "blend-aryan-neha",
        "song_id": "song-471",
        "source": "user_b",
        "score": 85,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-471",
          "title": "Aao Mere Yaro Aao (From \"Rocky\")",
          "artist_id": "artist-art_11",
          "album_name": "Rocky (Original Motion Picture Soundtrack / Remastered)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3f/dd/dd/3fdddd36-a44e-99cb-758b-1e775b66be10/mzaf_7736249008538737346.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_11",
            "name": "Kishore Kumar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-aryan-neha-28",
        "blend_id": "blend-aryan-neha",
        "song_id": "song-472",
        "source": "user_b",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-472",
          "title": "Aa Dekhen Zara (From \"Rocky\")",
          "artist_id": "artist-art_11",
          "album_name": "Rocky (Original Motion Picture Soundtrack / Remastered)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/68/4c/f4/684cf460-d5fe-2e9e-bdc6-7743ccffd280/26UM1IM07305.rgb.jpg/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a3/98/87/a39887b1-32a0-67ae-7c2e-4840b74dbfb1/mzaf_3931326874413905695.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_11",
            "name": "Kishore Kumar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      }
    ]
  },
  {
    "id": "blend-siddharth-sneha",
    "userA": {
      "id": "user-siddharth",
      "name": "Siddharth Malhotra",
      "username": "sid_m",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=SidM",
      "bio": "Road trip soundtracks & breezy acoustic pop.",
      "genres": [
        "Pop",
        "Bollywood",
        "Lo-Fi"
      ],
      "score": 92,
      "status": "Playing Raataan Lambiyan"
    },
    "userB": {
      "id": "user-sneha",
      "name": "Sneha Reddy",
      "username": "sneha_r",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Sneha",
      "bio": "Sunset drives & dreamy lo-fi acoustics.",
      "genres": [
        "Lo-Fi",
        "Pop",
        "Indie"
      ],
      "score": 92,
      "status": "Listening to Ranjha"
    },
    "name": "Siddharth & Sneha: Sunset Long Drives & Melodic Chill",
    "description": "Highway sunsets, breezy melodies, romantic pop, and soulful acoustics.",
    "code": "BLEND-SS92",
    "score": 92,
    "cover": "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=600",
    "tags": [
      "Long Drive",
      "Sunset",
      "Pop",
      "Chill"
    ],
    "songs": [
      {
        "id": "bs-blend-siddharth-sneha-1",
        "blend_id": "blend-siddharth-sneha",
        "song_id": "song-482",
        "source": "both_like",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-482",
          "title": "Aami Chini Go Chini",
          "artist_id": "artist-art_11",
          "album_name": "Rabindrasangeet Kishore Kumarer Konthe",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/58/6a/54/586a5417-7bd1-229b-d4c0-9bddeec56229/8909633866606.jpg/400x400bb.jpg",
          "release_year": 1980,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/35/50/f4/3550f459-d2ae-17c6-91c2-9798dc6e4b65/mzaf_10212634631526303523.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_11",
            "name": "Kishore Kumar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-siddharth-sneha-2",
        "blend_id": "blend-siddharth-sneha",
        "song_id": "song-483",
        "source": "both_like",
        "score": 98,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-483",
          "title": "Ektuku Chhonya Lage",
          "artist_id": "artist-art_11",
          "album_name": "Rabindrasangeet Kishore Kumarer Konthe",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/58/6a/54/586a5417-7bd1-229b-d4c0-9bddeec56229/8909633866606.jpg/400x400bb.jpg",
          "release_year": 1980,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/9c/3f/1c/9c3f1c9d-d53f-d5c3-bf71-8248b02c4579/mzaf_4461074419605489160.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_11",
            "name": "Kishore Kumar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-siddharth-sneha-3",
        "blend_id": "blend-siddharth-sneha",
        "song_id": "song-484",
        "source": "both_like",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-484",
          "title": "Aamar Raat Pohalo",
          "artist_id": "artist-art_11",
          "album_name": "Rabindrasangeet Kishore Kumarer Konthe",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/58/6a/54/586a5417-7bd1-229b-d4c0-9bddeec56229/8909633866606.jpg/400x400bb.jpg",
          "release_year": 1980,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b9/9b/6e/b99b6ea2-162e-1072-eeda-3392f095b8b6/mzaf_13002613665064842122.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_11",
            "name": "Kishore Kumar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-siddharth-sneha-4",
        "blend_id": "blend-siddharth-sneha",
        "song_id": "song-485",
        "source": "both_like",
        "score": 97,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-485",
          "title": "Ei Kathati Mone Rekho",
          "artist_id": "artist-art_11",
          "album_name": "Rabindrasangeet Kishore Kumarer Konthe",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/58/6a/54/586a5417-7bd1-229b-d4c0-9bddeec56229/8909633866606.jpg/400x400bb.jpg",
          "release_year": 1980,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/bf/5f/f3/bf5ff3fe-1ef7-60f0-c85b-decf28b72981/mzaf_2445106895353175136.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_11",
            "name": "Kishore Kumar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-siddharth-sneha-5",
        "blend_id": "blend-siddharth-sneha",
        "song_id": "song-486",
        "source": "both_like",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-486",
          "title": "Aamar Bela Je Jay",
          "artist_id": "artist-art_11",
          "album_name": "Rabindrasangeet Kishore Kumarer Konthe",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/58/6a/54/586a5417-7bd1-229b-d4c0-9bddeec56229/8909633866606.jpg/400x400bb.jpg",
          "release_year": 1980,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/91/33/94/913394fe-b0b9-8858-23a5-b9d72823425b/mzaf_10912268054724884897.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_11",
            "name": "Kishore Kumar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-siddharth-sneha-6",
        "blend_id": "blend-siddharth-sneha",
        "song_id": "song-487",
        "source": "both_like",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-487",
          "title": "Chokher Aaloy",
          "artist_id": "artist-art_11",
          "album_name": "Rabindrasangeet Kishore Kumarer Konthe",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/58/6a/54/586a5417-7bd1-229b-d4c0-9bddeec56229/8909633866606.jpg/400x400bb.jpg",
          "release_year": 1980,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3e/fb/18/3efb18d6-21a2-5787-23e7-14321e6bbfd1/mzaf_6482792780029222975.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_11",
            "name": "Kishore Kumar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-siddharth-sneha-7",
        "blend_id": "blend-siddharth-sneha",
        "song_id": "song-488",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-488",
          "title": "Apni To Jaise Taise",
          "artist_id": "artist-art_11",
          "album_name": "Laawaris (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/0d/4a/b4/0d4ab4f6-99f1-c600-ed84-a9f5f47580a6/191773202606.jpg/400x400bb.jpg",
          "release_year": 1981,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/b7/09/32/b709328b-2069-5d5f-c0b6-a56d5cf95097/mzaf_13146535095762061078.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_11",
            "name": "Kishore Kumar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-siddharth-sneha-8",
        "blend_id": "blend-siddharth-sneha",
        "song_id": "song-489",
        "source": "both_like",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-489",
          "title": "My Name Is Anthony Gonsalves",
          "artist_id": "artist-art_11",
          "album_name": "Amar Akbar Anthony (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/c2/5f/38/c25f38b5-99fd-a53f-94a5-3758118571fe/00044006422725.rgb.jpg/400x400bb.jpg",
          "release_year": 1977,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/88/96/80/8896802f-7973-6128-342b-a9af95ce9ea2/mzaf_5626379894147900031.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_11",
            "name": "Kishore Kumar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-siddharth-sneha-9",
        "blend_id": "blend-siddharth-sneha",
        "song_id": "song-490",
        "source": "both_like",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-490",
          "title": "Mere Sapnon Ki Rani",
          "artist_id": "artist-art_11",
          "album_name": "Aradhana (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/69/14/b6/6914b6a2-6b5e-7efa-9a77-088273def2a6/191773202507.jpg/400x400bb.jpg",
          "release_year": 1969,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/2b/e6/55/2be65573-5b87-4526-65aa-6ccef28a940c/mzaf_13326629798671030495.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_11",
            "name": "Kishore Kumar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-siddharth-sneha-10",
        "blend_id": "blend-siddharth-sneha",
        "song_id": "song-491",
        "source": "both_like",
        "score": 99,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-491",
          "title": "Yeh Dosti Hum Nahin (Happy Version)",
          "artist_id": "artist-art_11",
          "album_name": "Sholay (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/ab/d9/7a/abd97a69-3c36-0763-0389-57ae8a8dac81/00044006490120.rgb.jpg/400x400bb.jpg",
          "release_year": 1975,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/da/84/ea/da84eaa2-d801-8e6e-c116-538eaafbcc3b/mzaf_14924807977817778317.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_11",
            "name": "Kishore Kumar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-siddharth-sneha-11",
        "blend_id": "blend-siddharth-sneha",
        "song_id": "song-492",
        "source": "user_a",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-492",
          "title": "Kehdoon Tumhen",
          "artist_id": "artist-art_11",
          "album_name": "Deewaar (Original Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/d2/8f/45/d28f4586-e204-e12d-9e6c-1d18d5b6fd57/00044001857027.rgb.jpg/400x400bb.jpg",
          "release_year": 1975,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/37/8e/70/378e7060-fd06-ab38-d40e-270cc3553bc4/mzaf_17962318003331049037.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_11",
            "name": "Kishore Kumar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-siddharth-sneha-12",
        "blend_id": "blend-siddharth-sneha",
        "song_id": "song-493",
        "source": "user_a",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-493",
          "title": "Ek Ajnabee Haseena Se",
          "artist_id": "artist-art_11",
          "album_name": "Ajanabee (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/a2/ae/67/a2ae6722-4fde-c1c6-ebb9-5db5f0c529f0/191773222642.jpg/400x400bb.jpg",
          "release_year": 1974,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/24/d9/6f/24d96fb8-922a-d40f-5fea-4fef570a6631/mzaf_16299238714375542333.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_11",
            "name": "Kishore Kumar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-siddharth-sneha-13",
        "blend_id": "blend-siddharth-sneha",
        "song_id": "song-494",
        "source": "user_a",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-494",
          "title": "Pal Pal Dil Ke Paas (From \"Blackmail\")",
          "artist_id": "artist-art_11",
          "album_name": "Chalte Chalte... Kishore Da’s Greatest Hits",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/a7/dc/0b/a7dc0bf3-aeeb-f56d-710e-bd874bcbb160/12UMGIM44705.rgb.jpg/400x400bb.jpg",
          "release_year": 1973,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/3c/de/22/3cde22a8-f31f-7878-17d9-18c070e00ba6/mzaf_4811469236113445013.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.916Z",
          "artists": {
            "id": "artist-art_11",
            "name": "Kishore Kumar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-siddharth-sneha-14",
        "blend_id": "blend-siddharth-sneha",
        "song_id": "song-495",
        "source": "user_a",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-495",
          "title": "Chhu Kar Mere Man Ko (From \"Yaarana\")",
          "artist_id": "artist-art_11",
          "album_name": "Chalte Chalte... Kishore Da’s Greatest Hits",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/a7/dc/0b/a7dc0bf3-aeeb-f56d-710e-bd874bcbb160/12UMGIM44705.rgb.jpg/400x400bb.jpg",
          "release_year": 1981,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/00/a4/04/00a4044c-4d85-76b9-daeb-aa2310cc451c/mzaf_18328988111290775340.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_11",
            "name": "Kishore Kumar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-siddharth-sneha-15",
        "blend_id": "blend-siddharth-sneha",
        "song_id": "song-496",
        "source": "user_a",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-496",
          "title": "Pyar Diwana Hota Hai",
          "artist_id": "artist-art_11",
          "album_name": "Kati Patang (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/98/7e/19/987e1981-1570-2997-fdd7-d68e9d3d9547/191773211578.jpg/400x400bb.jpg",
          "release_year": 1971,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/d2/c7/80/d2c78043-7a4d-a7ce-9da8-61d0e0ef60f6/mzaf_13262419246866107807.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_11",
            "name": "Kishore Kumar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-siddharth-sneha-16",
        "blend_id": "blend-siddharth-sneha",
        "song_id": "song-497",
        "source": "user_a",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-497",
          "title": "The Jawaani Song",
          "artist_id": "artist-art_11",
          "album_name": "Student of the Year 2 (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/b2/9f/45/b29f4582-a1a2-ec02-ee7d-21bef3346547/8718857677529.png/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/90/e2/6a/90e26a8a-3104-3075-2bba-fa51fd2d9834/mzaf_111991203328977936.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_11",
            "name": "Kishore Kumar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-siddharth-sneha-17",
        "blend_id": "blend-siddharth-sneha",
        "song_id": "song-498",
        "source": "user_a",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-498",
          "title": "Intaha Ho Gai Intezar Ki",
          "artist_id": "artist-art_11",
          "album_name": "Sharaabi (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/4f/dc/a3/4fdca3c5-5b81-1cda-0d11-d4114b86868c/191773204556.jpg/400x400bb.jpg",
          "release_year": 1984,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/a3/d9/2b/a3d92b9b-9fae-b1a8-408a-a92861caba05/mzaf_768058067149513304.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_11",
            "name": "Kishore Kumar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-siddharth-sneha-18",
        "blend_id": "blend-siddharth-sneha",
        "song_id": "song-499",
        "source": "user_a",
        "score": 84,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-499",
          "title": "Aanewala Pal Janewala Hai",
          "artist_id": "artist-art_11",
          "album_name": "Golmaal (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/de/c8/c2/dec8c2bb-e640-a959-2850-d60a1ad551a4/191773217839.jpg/400x400bb.jpg",
          "release_year": 1979,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/04/06/fc/0406fc78-4f7b-da7c-8efa-e2d9e5775cd4/mzaf_9867099559161947052.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_11",
            "name": "Kishore Kumar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-siddharth-sneha-19",
        "blend_id": "blend-siddharth-sneha",
        "song_id": "song-500",
        "source": "user_a",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-500",
          "title": "Panna Ki Tamanna Hai",
          "artist_id": "artist-art_11",
          "album_name": "Heera Panna (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/71/87/03/71870330-c462-207d-6fb5-3bcc8174f0b1/191773203962.jpg/400x400bb.jpg",
          "release_year": 1973,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/23/e0/31/23e03152-d9a6-0f71-786c-0271d5144f7e/mzaf_18221021081711724001.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_11",
            "name": "Kishore Kumar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-siddharth-sneha-20",
        "blend_id": "blend-siddharth-sneha",
        "song_id": "song-501",
        "source": "user_b",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-501",
          "title": "Aise Na Mujhe",
          "artist_id": "artist-art_11",
          "album_name": "Darling Darling (Original Soundtrack) - EP",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/67/c0/6c/67c06c66-1531-7a34-697b-accda236decf/00602498247600.rgb.jpg/400x400bb.jpg",
          "release_year": 1977,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/52/e3/17/52e31723-bec8-dd06-5455-d50aa2ca684b/mzaf_8993218058780122333.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_11",
            "name": "Kishore Kumar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-siddharth-sneha-21",
        "blend_id": "blend-siddharth-sneha",
        "song_id": "song-502",
        "source": "user_b",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-502",
          "title": "Chala Jata Hoon",
          "artist_id": "artist-art_11",
          "album_name": "Mere Jeevan Saathi (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/b4/62/03/b46203d4-ffce-982f-ba72-410240feb42c/191773212155.jpg/400x400bb.jpg",
          "release_year": 1973,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/d7/f2/cc/d7f2cc20-3d43-edd3-fb3b-65c49391823c/mzaf_10688795824559648304.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_11",
            "name": "Kishore Kumar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-siddharth-sneha-22",
        "blend_id": "blend-siddharth-sneha",
        "song_id": "song-503",
        "source": "user_b",
        "score": 88,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-503",
          "title": "Amar Akbar Anthony",
          "artist_id": "artist-art_11",
          "album_name": "Amar Akbar Anthony (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/c2/5f/38/c25f38b5-99fd-a53f-94a5-3758118571fe/00044006422725.rgb.jpg/400x400bb.jpg",
          "release_year": 1977,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/86/b1/b4/86b1b48f-654f-8ef3-973b-2a15fbe92152/mzaf_5841377177029114345.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_11",
            "name": "Kishore Kumar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-siddharth-sneha-23",
        "blend_id": "blend-siddharth-sneha",
        "song_id": "song-504",
        "source": "user_b",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-504",
          "title": "Yathe Yathe",
          "artist_id": "artist-art_11",
          "album_name": "Aadukalam (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/50/27/0b/50270b4c-5ef2-2ab8-78af-9ad9c86145f6/884977799682.jpg/400x400bb.jpg",
          "release_year": 2010,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7d/a0/db/7da0db30-993f-ede6-4934-31a23c95e1a8/mzaf_5468995795665239553.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_11",
            "name": "Kishore Kumar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-siddharth-sneha-24",
        "blend_id": "blend-siddharth-sneha",
        "song_id": "song-505",
        "source": "user_b",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-505",
          "title": "O Saathi Re (Male Vocals)",
          "artist_id": "artist-art_11",
          "album_name": "Muqaddar Ka Sikandar (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/94/49/3d/94493d91-5402-46e5-63f2-45750f588680/191773204129.jpg/400x400bb.jpg",
          "release_year": 1978,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/70/12/1a/70121a37-64f4-1a48-ee91-00e608310c51/mzaf_17520841251909823204.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_11",
            "name": "Kishore Kumar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-siddharth-sneha-25",
        "blend_id": "blend-siddharth-sneha",
        "song_id": "song-506",
        "source": "user_b",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-506",
          "title": "Aa Chal Ke Tujhe",
          "artist_id": "artist-art_11",
          "album_name": "Door Gagan Ki Chhaon Mein (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/e5/1d/48/e51d48ea-3c0b-9401-4dd5-2168b2e9b5a0/191773209681.jpg/400x400bb.jpg",
          "release_year": 1964,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/a5/01/f1/a501f1d8-7d73-b4eb-967c-09239b7fae27/mzaf_6099589497980687535.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_11",
            "name": "Kishore Kumar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-siddharth-sneha-26",
        "blend_id": "blend-siddharth-sneha",
        "song_id": "song-507",
        "source": "user_b",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-507",
          "title": "Chingari Koi Bhadke",
          "artist_id": "artist-art_11",
          "album_name": "Amar Prem (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/b0/03/19/b003191a-e93a-654b-0610-daa17a409ee3/191773204761.jpg/400x400bb.jpg",
          "release_year": 1971,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/91/6c/02/916c0268-f6e5-49a9-83ee-36ef6404a4c6/mzaf_17480305171694120752.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_11",
            "name": "Kishore Kumar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-siddharth-sneha-27",
        "blend_id": "blend-siddharth-sneha",
        "song_id": "song-508",
        "source": "user_b",
        "score": 85,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-508",
          "title": "Dil Kya Kare",
          "artist_id": "artist-art_11",
          "album_name": "Julie (Original Motion Picture Soundtrack) - EP",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/bf/4e/52/bf4e52a7-9966-f12a-6ac9-f949deb37b31/20UMGIM95469.rgb.jpg/400x400bb.jpg",
          "release_year": 1975,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e0/f0/8c/e0f08cde-5289-7bd2-1c0f-c2b236fdc6c1/mzaf_8678020992806778974.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_11",
            "name": "Kishore Kumar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/25/54/33255401-9830-e0c0-ed16-96e285ba2cc9/26UM1IM07299.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-siddharth-sneha-28",
        "blend_id": "blend-siddharth-sneha",
        "song_id": "song-509",
        "source": "user_b",
        "score": 88,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-509",
          "title": "Naina Da Kya Kasoor",
          "artist_id": "artist-art_12",
          "album_name": "Andhadhun (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a0/06/83/a00683bf-7908-3949-d3bd-0f68c1857f41/8718857672197.png/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/e0/a1/3d/e0a13dc2-638d-4929-ac2c-356a32aa4353/mzaf_8749090527297341895.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_12",
            "name": "Amit Trivedi",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a0/06/83/a00683bf-7908-3949-d3bd-0f68c1857f41/8718857672197.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      }
    ]
  },
  {
    "id": "blend-karan-priya",
    "userA": {
      "id": "user-karan",
      "name": "Karan Joshi",
      "username": "karan_j",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Karan",
      "bio": "Punjabi drill beats and energetic hip-hop flows.",
      "genres": [
        "Punjabi",
        "Hip-Hop",
        "Trap"
      ],
      "score": 94,
      "status": "Playing Softly"
    },
    "userB": {
      "id": "user-priya",
      "name": "Priya Nair",
      "username": "priya_n",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Priya",
      "bio": "Desi urban rhythm & bass heavy tracks.",
      "genres": [
        "Punjabi",
        "Hip-Hop",
        "Pop"
      ],
      "score": 94,
      "status": "Listening to 52 Bars"
    },
    "name": "Karan & Priya: Punjabi Drill & Urban Desi Hits",
    "description": "Modern UK-Canadian Punjabi drill, sleek production, and swagger-filled verses.",
    "code": "BLEND-KP94",
    "score": 94,
    "cover": "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600",
    "tags": [
      "Punjabi Drill",
      "Urban Desi",
      "Trap"
    ],
    "songs": [
      {
        "id": "bs-blend-karan-priya-1",
        "blend_id": "blend-karan-priya",
        "song_id": "song-519",
        "source": "both_like",
        "score": 96,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-519",
          "title": "Kinare",
          "artist_id": "artist-art_12",
          "album_name": "Queen (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music20/v4/ed/4c/52/ed4c520a-0714-0234-60cf-5f5b09ada16b/8902894355360_cover.jpg/400x400bb.jpg",
          "release_year": 2014,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c3/4b/ef/c34bef7e-d64b-2a01-c7ec-960048a8647b/mzaf_5374057784869352334.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_12",
            "name": "Amit Trivedi",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a0/06/83/a00683bf-7908-3949-d3bd-0f68c1857f41/8718857672197.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-karan-priya-2",
        "blend_id": "blend-karan-priya",
        "song_id": "song-520",
        "source": "both_like",
        "score": 97,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-520",
          "title": "Zinda",
          "artist_id": "artist-art_12",
          "album_name": "Lootera (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/27/40/28/2740286f-fa6e-23dc-cae2-8fbfb2ee3e1d/8902894353533_cover.jpg/400x400bb.jpg",
          "release_year": 2013,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/76/cc/ed/76cced80-6805-5978-fc47-0e02c7e24167/mzaf_7783422095981236672.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_12",
            "name": "Amit Trivedi",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a0/06/83/a00683bf-7908-3949-d3bd-0f68c1857f41/8718857672197.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-karan-priya-3",
        "blend_id": "blend-karan-priya",
        "song_id": "song-521",
        "source": "both_like",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-521",
          "title": "Daryaa",
          "artist_id": "artist-art_12",
          "album_name": "Manmarziyaan (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ad/d8/f2/add8f26e-5422-d108-c922-ceb8bac42a22/196871085564.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/3d/cd/b7/3dcdb725-6094-a2bc-99ad-18a09c19984b/mzaf_1395722088120228423.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_12",
            "name": "Amit Trivedi",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a0/06/83/a00683bf-7908-3949-d3bd-0f68c1857f41/8718857672197.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-karan-priya-4",
        "blend_id": "blend-karan-priya",
        "song_id": "song-522",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-522",
          "title": "Tu Hi Hai",
          "artist_id": "artist-art_12",
          "album_name": "Dear Zindagi (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/16/a8/45/16a8456a-31fc-d8e9-d20b-44cde16f423d/886446241494.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/de/48/d6/de48d6d3-ccfd-94ff-84d2-193974255907/mzaf_8083905337176518699.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_12",
            "name": "Amit Trivedi",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a0/06/83/a00683bf-7908-3949-d3bd-0f68c1857f41/8718857672197.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-karan-priya-5",
        "blend_id": "blend-karan-priya",
        "song_id": "song-523",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-523",
          "title": "Pardesi",
          "artist_id": "artist-art_12",
          "album_name": "Dev D (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/f2/d9/ab/f2d9aba0-d556-2754-5b29-21b40114cb7a/8902894628846_cover.jpg/400x400bb.jpg",
          "release_year": 2009,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/cc/45/ea/cc45ea7d-d8ce-f67d-261d-bc5ed71d346e/mzaf_17500628862027238662.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_12",
            "name": "Amit Trivedi",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a0/06/83/a00683bf-7908-3949-d3bd-0f68c1857f41/8718857672197.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-karan-priya-6",
        "blend_id": "blend-karan-priya",
        "song_id": "song-524",
        "source": "both_like",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-524",
          "title": "Ek Main Aur Ekk Tu",
          "artist_id": "artist-art_12",
          "album_name": "Ek Main Aur Ekk Tu (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music60/v4/e7/05/fe/e705fee9-8b16-9dce-7788-5ed19082b767/8902894698320_cover.jpg/400x400bb.jpg",
          "release_year": 2011,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/c8/af/ea/c8afeac2-f073-2e62-a0c1-f35998b34e88/mzaf_14968542491017300808.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_12",
            "name": "Amit Trivedi",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a0/06/83/a00683bf-7908-3949-d3bd-0f68c1857f41/8718857672197.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-karan-priya-7",
        "blend_id": "blend-karan-priya",
        "song_id": "song-525",
        "source": "both_like",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-525",
          "title": "Shubhaarambh",
          "artist_id": "artist-art_12",
          "album_name": "Kai Po Che (Original Motion Picture Soundtrack) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/dc/1e/0e/dc1e0e16-f67c-a634-bcd9-e7b93bae55f9/886443858671.jpg/400x400bb.jpg",
          "release_year": 2013,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ea/05/24/ea052405-9719-6ffb-d792-588a37b1dd6f/mzaf_5264308015141700101.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_12",
            "name": "Amit Trivedi",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a0/06/83/a00683bf-7908-3949-d3bd-0f68c1857f41/8718857672197.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-karan-priya-8",
        "blend_id": "blend-karan-priya",
        "song_id": "song-526",
        "source": "both_like",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-526",
          "title": "Halka Halka",
          "artist_id": "artist-art_12",
          "album_name": "Fanney Khan (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/53/49/8f/53498f53-a16b-a5d5-ff2e-09a01b940061/8902894360340_cover.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b9/b3/24/b9b3243c-2535-c9b7-2234-5c4168b1d4f3/mzaf_2754725095547548422.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_12",
            "name": "Amit Trivedi",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a0/06/83/a00683bf-7908-3949-d3bd-0f68c1857f41/8718857672197.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-karan-priya-9",
        "blend_id": "blend-karan-priya",
        "song_id": "song-527",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-527",
          "title": "Sham",
          "artist_id": "artist-art_12",
          "album_name": "Aisha (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/78/7c/a1/787ca1e2-4736-96de-b77c-21cfd6b05864/884977646542.jpg/400x400bb.jpg",
          "release_year": 2010,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/dd/24/78/dd2478f7-fa6f-cc58-43aa-24d973e07612/mzaf_14081810194429568032.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_12",
            "name": "Amit Trivedi",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a0/06/83/a00683bf-7908-3949-d3bd-0f68c1857f41/8718857672197.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-karan-priya-10",
        "blend_id": "blend-karan-priya",
        "song_id": "song-528",
        "source": "both_like",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-528",
          "title": "Uyi Amma (From \"Azaad\")",
          "artist_id": "artist-art_12",
          "album_name": "Uyi Amma (From \"Azaad\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/0e/ea/22/0eea225c-28ff-b1e8-58eb-1f98ae02edf5/8909024069784.png/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4a/b2/fd/4ab2fd21-35fb-54b5-fd77-cbb1ddc4a259/mzaf_3759294352268913863.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_12",
            "name": "Amit Trivedi",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a0/06/83/a00683bf-7908-3949-d3bd-0f68c1857f41/8718857672197.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-karan-priya-11",
        "blend_id": "blend-karan-priya",
        "song_id": "song-529",
        "source": "user_a",
        "score": 87,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-529",
          "title": "Navrai Maajhi",
          "artist_id": "artist-art_12",
          "album_name": "English Vinglish (Original Motion Picture Soundtrack) - EP",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c0/17/12/c017125b-242a-e5b1-a12e-68142c74e7a7/196871086172.jpg/400x400bb.jpg",
          "release_year": 2012,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fd/14/58/fd145825-28bc-1b97-2555-ce24af71d6a4/mzaf_8781952178431129035.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_12",
            "name": "Amit Trivedi",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a0/06/83/a00683bf-7908-3949-d3bd-0f68c1857f41/8718857672197.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-karan-priya-12",
        "blend_id": "blend-karan-priya",
        "song_id": "song-530",
        "source": "user_a",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-530",
          "title": "Ud - Daa Punjab",
          "artist_id": "artist-art_12",
          "album_name": "Udta Punjab (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/90/ea/fa/90eafa2f-427a-d499-fb1f-56d60e6e28f9/8718857700036.png/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/bb/7a/5f/bb7a5f32-4589-582e-37ad-a77e83ccdb4d/mzaf_4466915382899065259.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_12",
            "name": "Amit Trivedi",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a0/06/83/a00683bf-7908-3949-d3bd-0f68c1857f41/8718857672197.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-karan-priya-13",
        "blend_id": "blend-karan-priya",
        "song_id": "song-531",
        "source": "user_a",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-531",
          "title": "Ghodey Pe Sawaar (From \"Qala\")",
          "artist_id": "artist-art_12",
          "album_name": "Ghodey Pe Sawaar (From \"Qala\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/d5/2c/9d/d52c9df5-58b4-a41a-f526-fb6689808a7e/196589671707.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b3/59/66/b3596605-7e25-3e2b-a486-60c550d68ea8/mzaf_14422512030322492535.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_12",
            "name": "Amit Trivedi",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a0/06/83/a00683bf-7908-3949-d3bd-0f68c1857f41/8718857672197.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-karan-priya-14",
        "blend_id": "blend-karan-priya",
        "song_id": "song-532",
        "source": "user_a",
        "score": 82,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-532",
          "title": "O Gujariya",
          "artist_id": "artist-art_12",
          "album_name": "Queen (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music20/v4/ed/4c/52/ed4c520a-0714-0234-60cf-5f5b09ada16b/8902894355360_cover.jpg/400x400bb.jpg",
          "release_year": 2014,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/72/98/c3/7298c3aa-a02c-4d6b-fd38-405020e82081/mzaf_13101691290972372328.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_12",
            "name": "Amit Trivedi",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a0/06/83/a00683bf-7908-3949-d3bd-0f68c1857f41/8718857672197.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-karan-priya-15",
        "blend_id": "blend-karan-priya",
        "song_id": "song-533",
        "source": "user_a",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-533",
          "title": "Manja",
          "artist_id": "artist-art_12",
          "album_name": "Kai Po Che (Original Motion Picture Soundtrack) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/dc/1e/0e/dc1e0e16-f67c-a634-bcd9-e7b93bae55f9/886443858671.jpg/400x400bb.jpg",
          "release_year": 2013,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/91/44/63/9144635a-9273-5cd0-1d1a-c7599dbd8959/mzaf_13824958762749192217.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_12",
            "name": "Amit Trivedi",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a0/06/83/a00683bf-7908-3949-d3bd-0f68c1857f41/8718857672197.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-karan-priya-16",
        "blend_id": "blend-karan-priya",
        "song_id": "song-534",
        "source": "user_a",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-534",
          "title": "Just Go to Hell Dil",
          "artist_id": "artist-art_12",
          "album_name": "Dear Zindagi (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/16/a8/45/16a8456a-31fc-d8e9-d20b-44cde16f423d/886446241494.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/eb/8e/6e/eb8e6e43-db72-72b0-154f-b811f38037c6/mzaf_12482790337914571381.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_12",
            "name": "Amit Trivedi",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a0/06/83/a00683bf-7908-3949-d3bd-0f68c1857f41/8718857672197.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-karan-priya-17",
        "blend_id": "blend-karan-priya",
        "song_id": "song-535",
        "source": "user_a",
        "score": 82,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-535",
          "title": "Ae Zindagi Gale Laga Le (Take 1)",
          "artist_id": "artist-art_12",
          "album_name": "Dear Zindagi (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/16/a8/45/16a8456a-31fc-d8e9-d20b-44cde16f423d/886446241494.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8a/c0/c2/8ac0c2ba-9f18-bc74-bc3c-3393254d8306/mzaf_559842051307324828.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_12",
            "name": "Amit Trivedi",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a0/06/83/a00683bf-7908-3949-d3bd-0f68c1857f41/8718857672197.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-karan-priya-18",
        "blend_id": "blend-karan-priya",
        "song_id": "song-536",
        "source": "user_a",
        "score": 85,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-536",
          "title": "Taarefon Se",
          "artist_id": "artist-art_12",
          "album_name": "Dear Zindagi (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/16/a8/45/16a8456a-31fc-d8e9-d20b-44cde16f423d/886446241494.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/91/99/8e/91998eef-8569-d635-342c-ca3f5b5093ed/mzaf_14643498688486543412.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_12",
            "name": "Amit Trivedi",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a0/06/83/a00683bf-7908-3949-d3bd-0f68c1857f41/8718857672197.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-karan-priya-19",
        "blend_id": "blend-karan-priya",
        "song_id": "song-537",
        "source": "user_a",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-537",
          "title": "Manmarziyan",
          "artist_id": "artist-art_12",
          "album_name": "Lootera (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/27/40/28/2740286f-fa6e-23dc-cae2-8fbfb2ee3e1d/8902894353533_cover.jpg/400x400bb.jpg",
          "release_year": 2013,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6a/f4/0e/6af40ee0-6bb3-dcd6-c253-0dccbd011bff/mzaf_11210279200717822533.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_12",
            "name": "Amit Trivedi",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a0/06/83/a00683bf-7908-3949-d3bd-0f68c1857f41/8718857672197.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-karan-priya-20",
        "blend_id": "blend-karan-priya",
        "song_id": "song-538",
        "source": "user_b",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-538",
          "title": "Monta Re",
          "artist_id": "artist-art_12",
          "album_name": "Lootera (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/27/40/28/2740286f-fa6e-23dc-cae2-8fbfb2ee3e1d/8902894353533_cover.jpg/400x400bb.jpg",
          "release_year": 2013,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/88/ec/f8/88ecf8c1-e00b-faee-eb44-358cd5428b1b/mzaf_7768096744189149542.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_12",
            "name": "Amit Trivedi",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a0/06/83/a00683bf-7908-3949-d3bd-0f68c1857f41/8718857672197.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-karan-priya-21",
        "blend_id": "blend-karan-priya",
        "song_id": "song-539",
        "source": "user_b",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-539",
          "title": "Suno Aisha",
          "artist_id": "artist-art_12",
          "album_name": "Aisha (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/78/7c/a1/787ca1e2-4736-96de-b77c-21cfd6b05864/884977646542.jpg/400x400bb.jpg",
          "release_year": 2010,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/dd/aa/0b/ddaa0bf2-198e-9241-c751-ac0e7bd96454/mzaf_6574041302141753594.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_12",
            "name": "Amit Trivedi",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a0/06/83/a00683bf-7908-3949-d3bd-0f68c1857f41/8718857672197.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-karan-priya-22",
        "blend_id": "blend-karan-priya",
        "song_id": "song-540",
        "source": "user_b",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-540",
          "title": "Moti Veraana",
          "artist_id": "artist-art_12",
          "album_name": "Moti Veraana - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/1a/7a/48/1a7a488a-dec5-e83c-bbe2-0d5e968f6e4f/820233193979.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c6/d9/51/c6d9517d-53db-66be-33a4-3403889db0d1/mzaf_18377128726813836455.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_12",
            "name": "Amit Trivedi",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a0/06/83/a00683bf-7908-3949-d3bd-0f68c1857f41/8718857672197.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-karan-priya-23",
        "blend_id": "blend-karan-priya",
        "song_id": "song-541",
        "source": "user_b",
        "score": 85,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-541",
          "title": "Dreamum Wakeupum",
          "artist_id": "artist-art_12",
          "album_name": "Aiyyaa (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music49/v4/86/f3/58/86f358d9-a82a-7a7e-9246-255cc44a61d1/8902894350983_cover.jpg/400x400bb.jpg",
          "release_year": 2012,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/8e/f7/23/8ef723ca-b129-af90-d3fd-ed108b9d0cb0/mzaf_8969802738467024784.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_12",
            "name": "Amit Trivedi",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a0/06/83/a00683bf-7908-3949-d3bd-0f68c1857f41/8718857672197.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-karan-priya-24",
        "blend_id": "blend-karan-priya",
        "song_id": "song-542",
        "source": "user_b",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-542",
          "title": "Aunty Ji",
          "artist_id": "artist-art_12",
          "album_name": "Ek Main Aur Ekk Tu (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music60/v4/e7/05/fe/e705fee9-8b16-9dce-7788-5ed19082b767/8902894698320_cover.jpg/400x400bb.jpg",
          "release_year": 2011,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/b2/ce/e3/b2cee3a0-d194-c662-da53-2f458d6397c9/mzaf_11957522638890678709.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_12",
            "name": "Amit Trivedi",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a0/06/83/a00683bf-7908-3949-d3bd-0f68c1857f41/8718857672197.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-karan-priya-25",
        "blend_id": "blend-karan-priya",
        "song_id": "song-543",
        "source": "user_b",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-543",
          "title": "Rabba",
          "artist_id": "artist-art_12",
          "album_name": "Coke Studio India Season 3: Episode 6",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music6/v4/70/db/9c/70db9c95-6dd3-18de-9147-165caa93c2bd/886444237932.jpg/400x400bb.jpg",
          "release_year": 2013,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/4d/ab/14/4dab147c-87c7-f4f1-6b5a-6dd0646832e8/mzaf_2906849794804983434.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_12",
            "name": "Amit Trivedi",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a0/06/83/a00683bf-7908-3949-d3bd-0f68c1857f41/8718857672197.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-karan-priya-26",
        "blend_id": "blend-karan-priya",
        "song_id": "song-544",
        "source": "user_b",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-544",
          "title": "Manasu Maree",
          "artist_id": "artist-art_12",
          "album_name": "V (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/fe/29/85/fe2985e0-434a-054d-e8e3-848d18681343/cover.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/d8/38/72/d838725c-f488-c22d-a5da-4510a055be7d/mzaf_785177981737081866.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_12",
            "name": "Amit Trivedi",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a0/06/83/a00683bf-7908-3949-d3bd-0f68c1857f41/8718857672197.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-karan-priya-27",
        "blend_id": "blend-karan-priya",
        "song_id": "song-545",
        "source": "user_b",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-545",
          "title": "Sheher",
          "artist_id": "artist-art_12",
          "album_name": "Coke Studio India Season 3: Episode 6",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music6/v4/70/db/9c/70db9c95-6dd3-18de-9147-165caa93c2bd/886444237932.jpg/400x400bb.jpg",
          "release_year": 2013,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/8a/6d/c7/8a6dc76a-15a9-d4b3-f34e-7984774a06b7/mzaf_11350181204880324959.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_12",
            "name": "Amit Trivedi",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a0/06/83/a00683bf-7908-3949-d3bd-0f68c1857f41/8718857672197.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-karan-priya-28",
        "blend_id": "blend-karan-priya",
        "song_id": "song-546",
        "source": "user_b",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-546",
          "title": "Lazy Lad",
          "artist_id": "artist-art_12",
          "album_name": "Ghanchakkar (Original Motion Picture Soundtrack) - EP",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/fd/69/a2/fd69a290-2fa9-adc9-8cfe-c9c7b111070a/886444010795.jpg/400x400bb.jpg",
          "release_year": 2013,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/a7/39/bf/a739bfff-9fee-ad27-df5c-944abc103543/mzaf_13252218005502342195.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_12",
            "name": "Amit Trivedi",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a0/06/83/a00683bf-7908-3949-d3bd-0f68c1857f41/8718857672197.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      }
    ]
  },
  {
    "id": "blend-varun-tara",
    "userA": {
      "id": "user-varun",
      "name": "Varun Dhawan",
      "username": "varun_d",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Varun",
      "bio": "Pure commercial Bollywood party bangers.",
      "genres": [
        "Bollywood",
        "Dance",
        "Party"
      ],
      "score": 96,
      "status": "Playing First Class"
    },
    "userB": {
      "id": "user-tara",
      "name": "Tara Kapoor",
      "username": "tara_k",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Tara",
      "bio": "Upbeat pop, glittery vocals & festival anthems.",
      "genres": [
        "Bollywood",
        "Pop",
        "Dance"
      ],
      "score": 96,
      "status": "Dancing to Kar Gayi Chull"
    },
    "name": "Varun & Tara: High Energy Bollywood Dance Party",
    "description": "Full-throttle wedding and festive bangers, upbeat hooks, and pure Bollywood magic.",
    "code": "BLEND-VT96",
    "score": 96,
    "cover": "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600",
    "tags": [
      "Bollywood",
      "Party",
      "Dance"
    ],
    "songs": [
      {
        "id": "bs-blend-varun-tara-1",
        "blend_id": "blend-varun-tara",
        "song_id": "song-556",
        "source": "both_like",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-556",
          "title": "Baarishein",
          "artist_id": "artist-art_13",
          "album_name": "Baarishein - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/81/d1/2e/81d12e71-c993-272a-d559-5a1411f8d8ed/23UM1IM11036.rgb.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/31/bd/c0/31bdc0d7-2ee6-74bc-b78c-a8be8723763c/mzaf_8072615351443966717.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-varun-tara-2",
        "blend_id": "blend-varun-tara",
        "song_id": "song-557",
        "source": "both_like",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-557",
          "title": "Inaam",
          "artist_id": "artist-art_13",
          "album_name": "Inaam - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/10/62/00/106200d4-df06-2538-92f4-29b076763610/25UM2IM00589.rgb.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a1/87/66/a187665a-415c-acfd-4823-9cc24a80fca2/mzaf_15964804030090829968.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-varun-tara-3",
        "blend_id": "blend-varun-tara",
        "song_id": "song-558",
        "source": "both_like",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-558",
          "title": "Gul",
          "artist_id": "artist-art_13",
          "album_name": "Gul - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/7a/4a/f7/7a4af7ac-fc6c-7c8c-83fd-ff3d6fbd08a5/23UM1IM11084.rgb.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/21/81/27/218127fc-2fb2-70e8-f012-fb1b6406aee4/mzaf_14023638167790159939.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-varun-tara-4",
        "blend_id": "blend-varun-tara",
        "song_id": "song-559",
        "source": "both_like",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-559",
          "title": "Alag Aasmaan",
          "artist_id": "artist-art_13",
          "album_name": "Alag Aasmaan - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/fe/3e/8b/fe3e8be2-dc7d-92e0-827c-dda09361f21d/23UM1IM18353.rgb.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e1/49/50/e1495025-5284-a4a8-ad1c-69a1b7f14e44/mzaf_12862430826759059478.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-varun-tara-5",
        "blend_id": "blend-varun-tara",
        "song_id": "song-560",
        "source": "both_like",
        "score": 99,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-560",
          "title": "Meri Baaton Mein Tu",
          "artist_id": "artist-art_13",
          "album_name": "Meri Baaton Mein Tu - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/c5/e2/ae/c5e2ae66-e4fe-02b6-d54c-c05fb36a2936/23UM1IM18503.rgb.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/62/63/c1/6263c180-b5ae-38be-21c3-e06e5d60bdb4/mzaf_5753313799384515222.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-varun-tara-6",
        "blend_id": "blend-varun-tara",
        "song_id": "song-561",
        "source": "both_like",
        "score": 96,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-561",
          "title": "Maula",
          "artist_id": "artist-art_13",
          "album_name": "Maula - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b1/9d/f6/b19df6ab-1529-a30b-ed03-86204838d1dc/23UM1IM18501.rgb.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/8f/e2/ad/8fe2ad78-9732-842d-7429-1715eeb836be/mzaf_12293360638816170513.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-varun-tara-7",
        "blend_id": "blend-varun-tara",
        "song_id": "song-562",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-562",
          "title": "Antariksh",
          "artist_id": "artist-art_13",
          "album_name": "Antariksh - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/06/66/f4/0666f41e-97a9-87a1-c578-f5d36919363f/23UMGIM55288.rgb.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f7/ba/8e/f7ba8e35-99b9-664c-e9e2-b70e22c44c29/mzaf_13674100893308514241.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-varun-tara-8",
        "blend_id": "blend-varun-tara",
        "song_id": "song-563",
        "source": "both_like",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-563",
          "title": "Mazaak",
          "artist_id": "artist-art_13",
          "album_name": "Mazaak - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/21/39/4b/21394bbe-154e-46c2-b573-4cc33477da60/23UM1IM18499.rgb.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7d/38/b4/7d38b4fd-53e8-8685-cb3d-e86dcec08a07/mzaf_15659747085211719337.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-varun-tara-9",
        "blend_id": "blend-varun-tara",
        "song_id": "song-564",
        "source": "both_like",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-564",
          "title": "Mishri",
          "artist_id": "artist-art_13",
          "album_name": "Mishri - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/22/ff/64/22ff64d0-9ef6-1d89-b4df-88531b761675/23UM1IM18504.rgb.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e4/85/fb/e485fb67-2f2a-baf5-c21b-68e44a511cc5/mzaf_12649309461408602012.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-varun-tara-10",
        "blend_id": "blend-varun-tara",
        "song_id": "song-565",
        "source": "both_like",
        "score": 98,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-565",
          "title": "Alag Aasmaan (Acoustic)",
          "artist_id": "artist-art_13",
          "album_name": "Alag Aasmaan (Acoustic) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/67/fc/c7/67fcc7e0-2307-c4a0-b751-0ecc01e64323/23UM1IM18509.rgb.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/c7/f6/63/c7f663ce-7809-b038-b6c1-51ad41450c98/mzaf_870128146669881696.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-varun-tara-11",
        "blend_id": "blend-varun-tara",
        "song_id": "song-566",
        "source": "user_a",
        "score": 85,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-566",
          "title": "Riha",
          "artist_id": "artist-art_13",
          "album_name": "Riha - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/46/04/28/460428f4-f983-3292-b5c9-49e04039db57/23UM1IM18507.rgb.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/4a/f7/d2/4af7d22a-5771-213a-cc93-a85e469887ae/mzaf_9511665787969252147.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-varun-tara-12",
        "blend_id": "blend-varun-tara",
        "song_id": "song-567",
        "source": "user_a",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-567",
          "title": "Ocean",
          "artist_id": "artist-art_13",
          "album_name": "Ocean - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/e3/7b/f8/e37bf8d3-268f-a555-f713-480f4e8f69c1/23UM1IM18506.rgb.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/45/bf/87/45bf87c6-f714-37eb-01f1-751431f838ac/mzaf_12767577385669489651.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-varun-tara-13",
        "blend_id": "blend-varun-tara",
        "song_id": "song-568",
        "source": "user_a",
        "score": 84,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-568",
          "title": "Meri Baaton Mein Tu",
          "artist_id": "artist-art_13",
          "album_name": "Meri Baaton Mein Tu - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/ad/fe/73/adfe7317-cdd2-b74a-9d91-f2bc2d6ef199/23UM1IM18503.rgb.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ec/86/f5/ec86f58d-27f3-7698-a30d-2280b4632ce9/mzaf_11108710964076499491.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-varun-tara-14",
        "blend_id": "blend-varun-tara",
        "song_id": "song-569",
        "source": "user_a",
        "score": 84,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-569",
          "title": "Baarishein (Acoustic)",
          "artist_id": "artist-art_13",
          "album_name": "Baarishein (Acoustic) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/35/6b/69/356b69bf-ab13-0d8c-16da-94552f768ef1/23UMGIM76856.rgb.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/45/c7/24/45c724d8-e04e-c39e-f237-e00b02c19b0d/mzaf_6031020537067352183.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-varun-tara-15",
        "blend_id": "blend-varun-tara",
        "song_id": "song-570",
        "source": "user_a",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-570",
          "title": "Baarishein",
          "artist_id": "artist-art_13",
          "album_name": "Baarishein - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/a7/46/2f/a7462f7e-6dde-b235-2f5e-90e31af919a7/7799192004134_cover.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/22/a0/7d/22a07d46-b904-0717-95da-ec335aac6407/mzaf_13582924850644616784.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-varun-tara-16",
        "blend_id": "blend-varun-tara",
        "song_id": "song-571",
        "source": "user_a",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-571",
          "title": "Ocean",
          "artist_id": "artist-art_13",
          "album_name": "Ocean - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/e9/aa/99/e9aa99d8-ffdc-246f-0c6d-a02f0c8b84f7/23UM1IM18506.rgb.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/43/fb/c4/43fbc47a-0c61-0111-6285-4b226fa6ce6f/mzaf_11425371550949207738.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-varun-tara-17",
        "blend_id": "blend-varun-tara",
        "song_id": "song-572",
        "source": "user_a",
        "score": 87,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-572",
          "title": "Jo Tum Mere Ho",
          "artist_id": "artist-art_13",
          "album_name": "30 Mins : Relax",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/fc/63/ec/fc63ec69-76d7-6ec4-ec44-3ac98bdb2d69/24UM1IM35430.rgb.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/41/f8/ec/41f8ec9a-abf6-097d-428c-c5942b9c0dd5/mzaf_1471273594959993994.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-varun-tara-18",
        "blend_id": "blend-varun-tara",
        "song_id": "song-573",
        "source": "user_a",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-573",
          "title": "Baarishein",
          "artist_id": "artist-art_13",
          "album_name": "Barish Vibes",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/9e/d5/4f/9ed54f83-fd80-622c-857b-b109cf72a4a0/26UMGIM94916.rgb.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/55/86/d1/5586d15a-5c5e-6f8c-1ed8-0fd71ea0e82d/mzaf_14793844277011050100.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-varun-tara-19",
        "blend_id": "blend-varun-tara",
        "song_id": "song-574",
        "source": "user_a",
        "score": 81,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-574",
          "title": "Antariksh",
          "artist_id": "artist-art_13",
          "album_name": "Hot Hits - Top 10 Chartbusters",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/eb/f7/b9/ebf7b9fb-2235-7611-2e7b-9fc31cadf3ae/23UMGIM59529.rgb.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/94/5e/5e/945e5ee6-5470-9869-99fb-06d3d77019ee/mzaf_14466868074635028236.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-varun-tara-20",
        "blend_id": "blend-varun-tara",
        "song_id": "song-575",
        "source": "user_b",
        "score": 82,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-575",
          "title": "Husn",
          "artist_id": "artist-art_13",
          "album_name": "Sajni Aur Saajan - Love Songs",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/70/52/9c/70529ce4-0c53-fa28-ae67-67f69ce31915/24UMGIM60266.rgb.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/21/3c/26/213c269b-05f8-4474-2f26-264d8d9761da/mzaf_8535453774826314663.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-varun-tara-21",
        "blend_id": "blend-varun-tara",
        "song_id": "song-576",
        "source": "user_b",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-576",
          "title": "Anuv Jain Mashup",
          "artist_id": "artist-art_13",
          "album_name": "Anuv Jain Mashup - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/83/88/29/8388299f-1ed8-2094-3294-4efe81029595/198999078367.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4e/1b/9b/4e1b9ba4-81a3-1a23-1731-f9f275ab53c8/mzaf_6494282540164625039.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-varun-tara-22",
        "blend_id": "blend-varun-tara",
        "song_id": "song-577",
        "source": "user_b",
        "score": 85,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-577",
          "title": "Jo Tum Mere Ho",
          "artist_id": "artist-art_13",
          "album_name": "30 Mins : Morning Riser",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e7/1c/9c/e71c9c86-5321-4933-f5c3-df836fce616c/24UM1IM35397.rgb.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5e/8a/2a/5e8a2a5a-892a-b581-995d-53524a7702bd/mzaf_71775732634015808.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-varun-tara-23",
        "blend_id": "blend-varun-tara",
        "song_id": "song-578",
        "source": "user_b",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-578",
          "title": "Baarishein",
          "artist_id": "artist-art_13",
          "album_name": "Sajni Aur Saajan - Love Songs",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/70/52/9c/70529ce4-0c53-fa28-ae67-67f69ce31915/24UMGIM60266.rgb.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/60/f8/37/60f83706-8079-d926-696b-5f171ad7aa6d/mzaf_7580379536564811351.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-varun-tara-24",
        "blend_id": "blend-varun-tara",
        "song_id": "song-579",
        "source": "user_b",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-579",
          "title": "Jo Tum Mere Ho",
          "artist_id": "artist-art_13",
          "album_name": "30 Mins : Easy Drive",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/53/85/7c/53857cac-4a88-c4d1-bebf-15b79d736777/24UM1IM35419.rgb.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b5/5d/18/b55d18d9-4bae-62c5-9e54-cc632fc29847/mzaf_3653573467371286920.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.917Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-varun-tara-25",
        "blend_id": "blend-varun-tara",
        "song_id": "song-580",
        "source": "user_b",
        "score": 82,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-580",
          "title": "Husn",
          "artist_id": "artist-art_13",
          "album_name": "30 Mins : Easy Drive",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/53/85/7c/53857cac-4a88-c4d1-bebf-15b79d736777/24UM1IM35419.rgb.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ad/da/fd/addafdd3-ff7e-4800-ceaa-750b11b68b05/mzaf_275446492462722371.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-varun-tara-26",
        "blend_id": "blend-varun-tara",
        "song_id": "song-581",
        "source": "user_b",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-581",
          "title": "Husn",
          "artist_id": "artist-art_13",
          "album_name": "Best Hindi Love Songs",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/7f/bf/bd/7fbfbd07-001b-8aaf-e1e6-92f36361b225/26UMGIM91876.rgb.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/bb/d6/3c/bbd63c70-44f8-c383-49e0-b382553a8089/mzaf_15306810585154161195.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-varun-tara-27",
        "blend_id": "blend-varun-tara",
        "song_id": "song-582",
        "source": "user_b",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-582",
          "title": "Alag Aasmaan",
          "artist_id": "artist-art_13",
          "album_name": "30 Mins : Relax",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/fc/63/ec/fc63ec69-76d7-6ec4-ec44-3ac98bdb2d69/24UM1IM35430.rgb.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/78/ad/e0/78ade018-785f-9ae9-cf4e-3457a260d330/mzaf_11524713248842175563.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-varun-tara-28",
        "blend_id": "blend-varun-tara",
        "song_id": "song-583",
        "source": "user_b",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-583",
          "title": "Jo Tum Mere Ho",
          "artist_id": "artist-art_13",
          "album_name": "Best Hindi Love Songs",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/7f/bf/bd/7fbfbd07-001b-8aaf-e1e6-92f36361b225/26UMGIM91876.rgb.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f7/32/40/f732403c-d17d-37c7-b860-3a51057c7c67/mzaf_13686386122582244412.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      }
    ]
  },
  {
    "id": "blend-nikhil-pooja",
    "userA": {
      "id": "user-nikhil",
      "name": "Nikhil Chopra",
      "username": "nikhil_c",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Nikhil",
      "bio": "Heartfelt ghazals, melancholic chords & soul.",
      "genres": [
        "Ghazal",
        "Romantic",
        "Bollywood"
      ],
      "score": 91,
      "status": "Listening to Agar Tum Saath Ho"
    },
    "userB": {
      "id": "user-pooja",
      "name": "Pooja Hegde",
      "username": "pooja_h",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Pooja",
      "bio": "Monsoon rainfall and acoustic serenades.",
      "genres": [
        "Romantic",
        "Acoustic",
        "Bollywood"
      ],
      "score": 91,
      "status": "Playing Shayad"
    },
    "name": "Nikhil & Pooja: Heartbreak Anthems & Soulful Ghazals",
    "description": "Deep emotional ballads, melancholic strings, and timeless poetry in music.",
    "code": "BLEND-NP91",
    "score": 91,
    "cover": "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600",
    "tags": [
      "Ghazal",
      "Emotional",
      "Soul"
    ],
    "songs": [
      {
        "id": "bs-blend-nikhil-pooja-1",
        "blend_id": "blend-nikhil-pooja",
        "song_id": "song-593",
        "source": "both_like",
        "score": 96,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-593",
          "title": "JEE MAINS  Anuv jain",
          "artist_id": "artist-art_13",
          "album_name": "Hate me",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/1f/8e/82/1f8e82f2-50cb-20cf-4371-3c457966a809/703908.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/05/54/9f/05549fe8-ecbc-1a77-9e0a-a2be7f2e508e/mzaf_6232590310747250089.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-nikhil-pooja-2",
        "blend_id": "blend-nikhil-pooja",
        "song_id": "song-594",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-594",
          "title": "Jain Husn Anuv",
          "artist_id": "artist-art_13",
          "album_name": "Jain Husn Anuv - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/d7/4f/1b/d74f1bb7-b36d-2d3c-0c0e-7cca5a023f00/cover.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/97/c0/5e/97c05eea-6d28-663c-1cb7-139281a8808a/mzaf_421412555205700640.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-nikhil-pooja-3",
        "blend_id": "blend-nikhil-pooja",
        "song_id": "song-595",
        "source": "both_like",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-595",
          "title": "Baarishein",
          "artist_id": "artist-art_13",
          "album_name": "Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Video126/v4/31/ca/5c/31ca5cea-acd6-f62b-d967-81a091ddb5d8/23UMGIM82496.crop.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://video-ssl.itunes.apple.com/itunes-assets/Video116/v4/74/36/2a/74362ad8-7cc9-d209-3d7b-6e889df99391/mzvf_9694570452747077147.1920w.h264lc.U.p.m4v",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-nikhil-pooja-4",
        "blend_id": "blend-nikhil-pooja",
        "song_id": "song-596",
        "source": "both_like",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-596",
          "title": "Antariksh",
          "artist_id": "artist-art_13",
          "album_name": "Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Video126/v4/c9/11/5f/c9115fcd-318d-75a2-8a50-aeaa7b20a6ab/23UMGIM57971.crop.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://video-ssl.itunes.apple.com/itunes-assets/Video126/v4/fe/41/66/fe41668c-d330-4ea8-1aa5-9cbf0aa908ab/mzvf_8463082631055074956.1920w.h264lc.U.p.m4v",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_13",
            "name": "Anuv Jain",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/e7/77/02e77709-a5f6-5470-9e5b-70a0d6ff45ed/25UM1IM13936.rgb.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-nikhil-pooja-5",
        "blend_id": "blend-nikhil-pooja",
        "song_id": "song-597",
        "source": "both_like",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-597",
          "title": "Choo Lo",
          "artist_id": "artist-art_14",
          "album_name": "Aalas Ka Pedh",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/400x400bb.jpg",
          "release_year": 2015,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/74/b6/1a/74b61adc-568e-2657-6e6e-b7cbc23b0480/mzaf_3124165524510611311.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_14",
            "name": "The Local Train",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-nikhil-pooja-6",
        "blend_id": "blend-nikhil-pooja",
        "song_id": "song-598",
        "source": "both_like",
        "score": 99,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-598",
          "title": "Aaoge Tum Kabhi",
          "artist_id": "artist-art_14",
          "album_name": "Aalas Ka Pedh",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/400x400bb.jpg",
          "release_year": 2015,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/37/22/f7/3722f7bc-a533-a5ce-12db-8755bd7f47ae/mzaf_11502771870486310969.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_14",
            "name": "The Local Train",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-nikhil-pooja-7",
        "blend_id": "blend-nikhil-pooja",
        "song_id": "song-599",
        "source": "both_like",
        "score": 96,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-599",
          "title": "Dil Mere",
          "artist_id": "artist-art_14",
          "album_name": "Aalas Ka Pedh",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/400x400bb.jpg",
          "release_year": 2015,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/c7/e2/4b/c7e24b55-18f0-7385-a769-1959fcb415a4/mzaf_16866152385825294898.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_14",
            "name": "The Local Train",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-nikhil-pooja-8",
        "blend_id": "blend-nikhil-pooja",
        "song_id": "song-600",
        "source": "both_like",
        "score": 97,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-600",
          "title": "Khudi",
          "artist_id": "artist-art_14",
          "album_name": "Vaaqif",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/6e/4c/59/6e4c59e9-342c-3da7-fc09-61959c95dcb5/197189936456.jpg/400x400bb.jpg",
          "release_year": 2017,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/98/cc/83/98cc8336-2808-16be-4965-f83d83580210/mzaf_7846364700319289698.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_14",
            "name": "The Local Train",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-nikhil-pooja-9",
        "blend_id": "blend-nikhil-pooja",
        "song_id": "song-601",
        "source": "both_like",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-601",
          "title": "Bandey",
          "artist_id": "artist-art_14",
          "album_name": "Aalas Ka Pedh",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/400x400bb.jpg",
          "release_year": 2015,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/ba/7f/a7/ba7fa79e-5bd6-400b-718d-08ff43c2fa60/mzaf_2504134750350660574.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_14",
            "name": "The Local Train",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-nikhil-pooja-10",
        "blend_id": "blend-nikhil-pooja",
        "song_id": "song-602",
        "source": "both_like",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-602",
          "title": "Kaisey Jiyun",
          "artist_id": "artist-art_14",
          "album_name": "Aalas Ka Pedh",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/400x400bb.jpg",
          "release_year": 2015,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/93/21/88/93218872-ac0f-3b57-6a4c-2e435483e8d9/mzaf_6917273379875877206.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_14",
            "name": "The Local Train",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-nikhil-pooja-11",
        "blend_id": "blend-nikhil-pooja",
        "song_id": "song-603",
        "source": "user_a",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-603",
          "title": "Aaftaab",
          "artist_id": "artist-art_14",
          "album_name": "Vaaqif",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/6e/4c/59/6e4c59e9-342c-3da7-fc09-61959c95dcb5/197189936456.jpg/400x400bb.jpg",
          "release_year": 2017,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/10/b9/a1/10b9a14b-76d4-44f1-9444-0e41d4b03c3d/mzaf_5455436046013630491.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_14",
            "name": "The Local Train",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-nikhil-pooja-12",
        "blend_id": "blend-nikhil-pooja",
        "song_id": "song-604",
        "source": "user_a",
        "score": 87,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-604",
          "title": "Gustaakh",
          "artist_id": "artist-art_14",
          "album_name": "Vaaqif",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/6e/4c/59/6e4c59e9-342c-3da7-fc09-61959c95dcb5/197189936456.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/dd/00/15/dd0015b7-08e3-4778-2680-a375a0f39360/mzaf_6577464435211711422.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_14",
            "name": "The Local Train",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-nikhil-pooja-13",
        "blend_id": "blend-nikhil-pooja",
        "song_id": "song-605",
        "source": "user_a",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-605",
          "title": "Vaaqif",
          "artist_id": "artist-art_14",
          "album_name": "Vaaqif",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/6e/4c/59/6e4c59e9-342c-3da7-fc09-61959c95dcb5/197189936456.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/aa/a9/19/aaa91903-b840-31db-9849-45c521713ded/mzaf_16368332827834394943.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_14",
            "name": "The Local Train",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-nikhil-pooja-14",
        "blend_id": "blend-nikhil-pooja",
        "song_id": "song-606",
        "source": "user_a",
        "score": 81,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-606",
          "title": "Aakhri Salaam",
          "artist_id": "artist-art_14",
          "album_name": "Vaaqif",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/6e/4c/59/6e4c59e9-342c-3da7-fc09-61959c95dcb5/197189936456.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/e3/ad/5a/e3ad5ab0-7a3a-04fe-da85-5fb52b8bc16c/mzaf_10925777576549056990.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_14",
            "name": "The Local Train",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-nikhil-pooja-15",
        "blend_id": "blend-nikhil-pooja",
        "song_id": "song-607",
        "source": "user_a",
        "score": 82,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-607",
          "title": "Dilnawaz",
          "artist_id": "artist-art_14",
          "album_name": "Vaaqif",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/6e/4c/59/6e4c59e9-342c-3da7-fc09-61959c95dcb5/197189936456.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/1c/ea/5f/1cea5ffd-1b23-86c0-5348-67b6881effed/mzaf_3151789650831797247.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_14",
            "name": "The Local Train",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-nikhil-pooja-16",
        "blend_id": "blend-nikhil-pooja",
        "song_id": "song-608",
        "source": "user_a",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-608",
          "title": "Khudi",
          "artist_id": "artist-art_14",
          "album_name": "Khudi - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/6e/96/2b/6e962b0b-28f2-1918-82bc-2356de4836a4/197189936104.jpg/400x400bb.jpg",
          "release_year": 2017,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/43/d9/53/43d95324-f012-e0a7-d28f-6f636c15614d/mzaf_13719898147583892045.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_14",
            "name": "The Local Train",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-nikhil-pooja-17",
        "blend_id": "blend-nikhil-pooja",
        "song_id": "song-609",
        "source": "user_a",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-609",
          "title": "Aaftaab",
          "artist_id": "artist-art_14",
          "album_name": "Aaftaab - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/a6/61/2f/a6612fb7-0c2d-8190-b448-1dd420d95510/197189936654.jpg/400x400bb.jpg",
          "release_year": 2017,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/66/6a/af/666aafb7-0fdd-0bc3-73f9-a7565d213c5a/mzaf_11089936579194888561.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_14",
            "name": "The Local Train",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-nikhil-pooja-18",
        "blend_id": "blend-nikhil-pooja",
        "song_id": "song-610",
        "source": "user_a",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-610",
          "title": "Tu Hai Kahaan (From \"Do Aur Do Pyaar\")",
          "artist_id": "artist-art_14",
          "album_name": "Tu Hai Kahaan (From \"Do Aur Do Pyaar\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/69/e2/1d/69e21d0e-5ac4-a845-39e0-a6189ee0a4fd/cover.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/66/b0/90/66b09094-dc78-6023-4742-ae460659bee2/mzaf_8945734263873001647.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_14",
            "name": "The Local Train",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-nikhil-pooja-19",
        "blend_id": "blend-nikhil-pooja",
        "song_id": "song-611",
        "source": "user_a",
        "score": 81,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-611",
          "title": "Mere Yaar",
          "artist_id": "artist-art_14",
          "album_name": "Vaaqif",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/6e/4c/59/6e4c59e9-342c-3da7-fc09-61959c95dcb5/197189936456.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/22/78/7b/22787ba6-a3b1-b27e-625a-0afa07b4374e/mzaf_5503721674560143056.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_14",
            "name": "The Local Train",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-nikhil-pooja-20",
        "blend_id": "blend-nikhil-pooja",
        "song_id": "song-612",
        "source": "user_b",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-612",
          "title": "Mizaaj",
          "artist_id": "artist-art_14",
          "album_name": "Vaaqif",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/6e/4c/59/6e4c59e9-342c-3da7-fc09-61959c95dcb5/197189936456.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/cc/47/31/cc473139-64b6-4a79-e1f7-2a348665ef59/mzaf_2024557836522769985.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_14",
            "name": "The Local Train",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-nikhil-pooja-21",
        "blend_id": "blend-nikhil-pooja",
        "song_id": "song-613",
        "source": "user_b",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-613",
          "title": "Yeh Zindagi Hai (Demo)",
          "artist_id": "artist-art_14",
          "album_name": "Aalas Ka Pedh",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/400x400bb.jpg",
          "release_year": 2015,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/ba/36/5f/ba365f97-0cbf-bbcd-a230-5184eab3645a/mzaf_6803423964519306994.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_14",
            "name": "The Local Train",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-nikhil-pooja-22",
        "blend_id": "blend-nikhil-pooja",
        "song_id": "song-614",
        "source": "user_b",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-614",
          "title": "Yeh Zindagi Hai",
          "artist_id": "artist-art_14",
          "album_name": "Aalas Ka Pedh",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/400x400bb.jpg",
          "release_year": 2015,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/bb/9e/aa/bb9eaaba-33d0-89dd-21c0-7ff165915044/mzaf_1536208945939129014.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_14",
            "name": "The Local Train",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-nikhil-pooja-23",
        "blend_id": "blend-nikhil-pooja",
        "song_id": "song-615",
        "source": "user_b",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-615",
          "title": "Kaisey Jiyun (Acoustic)",
          "artist_id": "artist-art_14",
          "album_name": "Aalas Ka Pedh",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/400x400bb.jpg",
          "release_year": 2015,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/5c/4e/63/5c4e6331-b286-7bc9-37b3-bfbc1cc3fca1/mzaf_15792409704186889777.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_14",
            "name": "The Local Train",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-nikhil-pooja-24",
        "blend_id": "blend-nikhil-pooja",
        "song_id": "song-616",
        "source": "user_b",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-616",
          "title": "Manzil",
          "artist_id": "artist-art_14",
          "album_name": "Aalas Ka Pedh",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/400x400bb.jpg",
          "release_year": 2015,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/26/29/26/262926b9-2526-922a-7e8e-f524ce43ae1f/mzaf_13517745166368514929.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_14",
            "name": "The Local Train",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-nikhil-pooja-25",
        "blend_id": "blend-nikhil-pooja",
        "song_id": "song-617",
        "source": "user_b",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-617",
          "title": "The Local Train",
          "artist_id": "artist-art_14",
          "album_name": "8 Hours",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/8a/2b/9e/8a2b9efa-aa73-3119-49f0-38f590928d72/195079320859.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview123/v4/ce/da/4f/ceda4fc8-5821-ab94-d14e-8c9730feac26/mzaf_5206372951458126731.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_14",
            "name": "The Local Train",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-nikhil-pooja-26",
        "blend_id": "blend-nikhil-pooja",
        "song_id": "song-618",
        "source": "user_b",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-618",
          "title": "The Gore",
          "artist_id": "artist-art_14",
          "album_name": "The Gore - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/9c/3b/50/9c3b5020-0bbe-b95d-3bad-fa4345691f2f/5000x5000-840389839569-0-0.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/f5/f4/94/f5f494ce-7430-e3ff-f3bb-5174051dbe1e/mzaf_5404264512048001487.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_14",
            "name": "The Local Train",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-nikhil-pooja-27",
        "blend_id": "blend-nikhil-pooja",
        "song_id": "song-619",
        "source": "user_b",
        "score": 87,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-619",
          "title": "The Local Train (8 Hours Awake Remix)",
          "artist_id": "artist-art_14",
          "album_name": "8 Hours Awake",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/70/5f/dd/705fdd74-6d6f-44d9-e5d2-cd4e15aa0e0c/198002039507.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/3b/17/66/3b176676-47f2-0ea4-fcd6-e9e3712f9d11/mzaf_1501685241726357225.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_14",
            "name": "The Local Train",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-nikhil-pooja-28",
        "blend_id": "blend-nikhil-pooja",
        "song_id": "song-620",
        "source": "user_b",
        "score": 85,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-620",
          "title": "The local train",
          "artist_id": "artist-art_14",
          "album_name": "As if you will live forever",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ff/32/01/ff320177-477b-759c-1ae5-50d8c9e9dfce/45124.jpg/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/97/aa/15/97aa150a-e03a-d5ed-ade9-dcc2f0fec1ef/mzaf_16394166289257903053.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_14",
            "name": "The Local Train",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      }
    ]
  },
  {
    "id": "blend-harsh-ritika",
    "userA": {
      "id": "user-harsh",
      "name": "Harsh Vardhan",
      "username": "harsh_v",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Harsh",
      "bio": "Synthwave neon rhythms & electro retro sounds.",
      "genres": [
        "Electronic",
        "Synthwave",
        "EDM"
      ],
      "score": 89,
      "status": "Listening to Midnight City"
    },
    "userB": {
      "id": "user-ritika",
      "name": "Ritika Sen",
      "username": "ritika_s",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Ritika",
      "bio": "Dream pop, atmospheric vocals & lofi chills.",
      "genres": [
        "Indie",
        "Lo-Fi",
        "Pop"
      ],
      "score": 89,
      "status": "Listening to Kasoor"
    },
    "name": "Harsh & Ritika: Synthwave & Electronic Dream Pop",
    "description": "Retro 80s synthesizers, dreamy reverbs, electronic bliss, and lo-fi textures.",
    "code": "BLEND-HR89",
    "score": 89,
    "cover": "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600",
    "tags": [
      "Synthwave",
      "Electronic",
      "Dream Pop"
    ],
    "songs": [
      {
        "id": "bs-blend-harsh-ritika-1",
        "blend_id": "blend-harsh-ritika",
        "song_id": "song-630",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-630",
          "title": "Local Train",
          "artist_id": "artist-art_14",
          "album_name": "The Ghost and Mrs. Muir (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/58/05/ac/5805ace9-653c-3a58-5cd7-7585cb5c020e/00030206585094.rgb.jpg/400x400bb.jpg",
          "release_year": 1975,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/a6/4b/e1/a64be145-3a00-e787-f225-65ca104eac87/mzaf_14255975284773835146.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_14",
            "name": "The Local Train",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-harsh-ritika-2",
        "blend_id": "blend-harsh-ritika",
        "song_id": "song-631",
        "source": "both_like",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-631",
          "title": "Mad Dog in the Fog",
          "artist_id": "artist-art_14",
          "album_name": "Mad Dog in the Fog",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/de/96/0a/de960af5-4a5d-c7b1-dca0-08f3d728d7b0/196874631935.jpg/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/96/3a/6e/963a6ee1-031c-b925-5908-24cb5156e52b/mzaf_5194129611625875871.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_14",
            "name": "The Local Train",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-harsh-ritika-3",
        "blend_id": "blend-harsh-ritika",
        "song_id": "song-632",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-632",
          "title": "Local Train",
          "artist_id": "artist-art_14",
          "album_name": "Eternal Rain",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/01/65/ad/0165ad7c-0db4-51eb-edc3-ead31215191b/859756728726_cover.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview124/v4/b2/47/04/b24704b5-abc0-dc45-9b4b-21f4c65c519e/mzaf_6489132342890067583.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_14",
            "name": "The Local Train",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-harsh-ritika-4",
        "blend_id": "blend-harsh-ritika",
        "song_id": "song-633",
        "source": "both_like",
        "score": 99,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-633",
          "title": "This Is What Makes Us Girls",
          "artist_id": "artist-art_14",
          "album_name": "Born to Die: The Paradise Edition",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/bd/56/53/bd565303-15ca-d211-6e48-2d0339c9163b/12UMGIM54175.rgb.jpg/400x400bb.jpg",
          "release_year": 2012,
          "genre": "Indie",
          "mood": "Relaxed",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/91/9d/5a/919d5a9e-1b7f-1b8c-a567-257f81e4bcc5/mzaf_15270085781732504336.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_14",
            "name": "The Local Train",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-harsh-ritika-5",
        "blend_id": "blend-harsh-ritika",
        "song_id": "song-634",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-634",
          "title": "Phir Se Ud Chala",
          "artist_id": "artist-art_14",
          "album_name": "Rockstar (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/56/ac/41/56ac41f7-99f3-3eae-3b07-443167292c4e/8902894697408_cover.jpg/400x400bb.jpg",
          "release_year": 2011,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/97/7a/c9/977ac997-d8ee-b1af-f11f-432c3bba6283/mzaf_9965615249581096221.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_14",
            "name": "The Local Train",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-harsh-ritika-6",
        "blend_id": "blend-harsh-ritika",
        "song_id": "song-635",
        "source": "both_like",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-635",
          "title": "Tu Hai Kahaan (From \"Do Aur Do Pyaar\")",
          "artist_id": "artist-art_14",
          "album_name": "Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Video221/v4/2e/b9/0e/2eb90e70-4903-3f0d-58ad-1b9008648806/3617668483792_1_01.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://video-ssl.itunes.apple.com/itunes-assets/Video211/v4/22/14/1e/22141e41-87e0-c3cb-02a3-ebed3235f1cc/mzvf_1689736862555284020.1920w.h264lc.U.p.m4v",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_14",
            "name": "The Local Train",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-harsh-ritika-7",
        "blend_id": "blend-harsh-ritika",
        "song_id": "song-636",
        "source": "both_like",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-636",
          "title": "Ae Dil Hai Mushkil (From \"Ae Dil Hai Mushkil\")",
          "artist_id": "artist-art_14",
          "album_name": "Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Video51/v4/7a/c5/b2/7ac5b2e8-9330-2f16-8b93-92e4dd5594b2/8864461029930101VIC.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://video-ssl.itunes.apple.com/itunes-assets/Video114/v4/db/ca/ed/dbcaedd7-242c-08cc-9b19-e6360cb99891/mzvf_17439009944953019124.1920w.h264lc.U.p.m4v",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_14",
            "name": "The Local Train",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b4/ab/c3/b4abc3c3-bd25-b8cb-0011-4311e3f9497e/197189936111.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-harsh-ritika-8",
        "blend_id": "blend-harsh-ritika",
        "song_id": "song-637",
        "source": "both_like",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-637",
          "title": "Divine",
          "artist_id": "artist-art_15",
          "album_name": "Divine - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/9e/11/d3/9e11d397-f216-7489-14c6-7f793dbc70d1/mzaf_7147467971146383278.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-harsh-ritika-9",
        "blend_id": "blend-harsh-ritika",
        "song_id": "song-638",
        "source": "both_like",
        "score": 98,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-638",
          "title": "DIVINE",
          "artist_id": "artist-art_15",
          "album_name": "DO IT - EP",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/72/33/69/7233691c-aefe-252d-678b-faa9b3455200/8809928958965_Cover.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/32/fb/be/32fbbef5-67b5-64b4-2808-b37219657652/mzaf_2697196930682108299.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-harsh-ritika-10",
        "blend_id": "blend-harsh-ritika",
        "song_id": "song-639",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-639",
          "title": "Divine",
          "artist_id": "artist-art_15",
          "album_name": "Divine - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/96/7b/00/967b0079-bdae-3248-1450-c289a8b329e2/VEATP-44197.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/21/0d/66/210d6628-53fe-bb51-a28f-51e43456538b/mzaf_12022796770494145268.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-harsh-ritika-11",
        "blend_id": "blend-harsh-ritika",
        "song_id": "song-640",
        "source": "user_a",
        "score": 88,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-640",
          "title": "Divine",
          "artist_id": "artist-art_15",
          "album_name": "Trust in the Lord",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/f4/be/12/f4be1273-e4c1-b531-54f4-7fb0c2a17f7d/4f7fa3b2-befe-4433-9ad0-e0c19ced9167.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/da/ec/69/daec693d-e6ed-b19d-dc70-530448975c50/mzaf_14401268637573921640.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-harsh-ritika-12",
        "blend_id": "blend-harsh-ritika",
        "song_id": "song-641",
        "source": "user_a",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-641",
          "title": "Divine (Spa)",
          "artist_id": "artist-art_15",
          "album_name": "Divine",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d7/4b/d4/d74bd41a-df82-f032-7df4-0258e81256a2/5059449175850.png/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8d/30/bc/8d30bc3d-a5f4-1d4e-f89d-7c2bee2f63f5/mzaf_6423584367194422645.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-harsh-ritika-13",
        "blend_id": "blend-harsh-ritika",
        "song_id": "song-642",
        "source": "user_a",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-642",
          "title": "Divine",
          "artist_id": "artist-art_15",
          "album_name": "Rave & Roses",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/b2/b4/7c/b2b47cf9-d8e2-53f6-5c62-c974d665c95b/22UMGIM08994.rgb.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/93/79/76/937976c4-b6e3-5e03-7d76-8f32d25237a1/mzaf_13640075847900637679.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-harsh-ritika-14",
        "blend_id": "blend-harsh-ritika",
        "song_id": "song-643",
        "source": "user_a",
        "score": 81,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-643",
          "title": "Divine",
          "artist_id": "artist-art_15",
          "album_name": "Divine - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a8/7d/e2/a87de2fd-d81e-8530-9ec0-aecc5e64cd24/cover.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/35/fd/93/35fd9363-e8ec-25a1-5b21-4805880aa877/mzaf_5693087269765875008.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-harsh-ritika-15",
        "blend_id": "blend-harsh-ritika",
        "song_id": "song-644",
        "source": "user_a",
        "score": 87,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-644",
          "title": "divine (feat. Davido)",
          "artist_id": "artist-art_15",
          "album_name": "rare.",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/28/63/b8/2863b87d-8d64-e11a-c9f1-98a88a6a21b4/5060450066839.png/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/12/75/e0/1275e035-d19d-52c6-9672-0cdd5a40a78b/mzaf_7678856562548385005.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-harsh-ritika-16",
        "blend_id": "blend-harsh-ritika",
        "song_id": "song-645",
        "source": "user_a",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-645",
          "title": "Divine",
          "artist_id": "artist-art_15",
          "album_name": "Divine - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/7a/25/a5/7a25a5e4-fd6c-3e15-4e97-4f761bc7f92d/cover.jpg/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/16/0a/ae/160aaef4-d6a5-ad59-73b3-40dcd398d5f7/mzaf_5744260830758060097.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-harsh-ritika-17",
        "blend_id": "blend-harsh-ritika",
        "song_id": "song-646",
        "source": "user_a",
        "score": 88,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-646",
          "title": "Divine (Meditation)",
          "artist_id": "artist-art_15",
          "album_name": "Divine",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d7/4b/d4/d74bd41a-df82-f032-7df4-0258e81256a2/5059449175850.png/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/38/7c/fb/387cfbe9-3134-8fc2-2a7f-1e0376a1a351/mzaf_2922122935973125297.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-harsh-ritika-18",
        "blend_id": "blend-harsh-ritika",
        "song_id": "song-647",
        "source": "user_a",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-647",
          "title": "Divine",
          "artist_id": "artist-art_15",
          "album_name": "Divine - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/72/25/97/7225971f-09b0-ea2d-0d95-0405898ff136/artwork.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview122/v4/50/48/41/5048410d-dc95-d27c-326c-896b69843280/mzaf_959686512691888248.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-harsh-ritika-19",
        "blend_id": "blend-harsh-ritika",
        "song_id": "song-648",
        "source": "user_a",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-648",
          "title": "Divine (Noise)",
          "artist_id": "artist-art_15",
          "album_name": "Divine",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d7/4b/d4/d74bd41a-df82-f032-7df4-0258e81256a2/5059449175850.png/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5a/d1/34/5ad13400-033d-b630-d831-e0698c43ba65/mzaf_16326949348598619083.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-harsh-ritika-20",
        "blend_id": "blend-harsh-ritika",
        "song_id": "song-649",
        "source": "user_b",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-649",
          "title": "Divine (Ocean)",
          "artist_id": "artist-art_15",
          "album_name": "Divine",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/de/04/7f/de047f85-e064-97c5-8134-6fe8f4aadc5b/859794195177_cover.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7e/41/c0/7e41c0ea-f007-9439-ec96-d701168cae82/mzaf_13616929532201793863.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-harsh-ritika-21",
        "blend_id": "blend-harsh-ritika",
        "song_id": "song-650",
        "source": "user_b",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-650",
          "title": "Divine",
          "artist_id": "artist-art_15",
          "album_name": "Divine",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d7/4b/d4/d74bd41a-df82-f032-7df4-0258e81256a2/5059449175850.png/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f3/0e/d9/f30ed973-c5d6-c73b-ce65-60f926bf9cb1/mzaf_493767992237371784.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-harsh-ritika-22",
        "blend_id": "blend-harsh-ritika",
        "song_id": "song-651",
        "source": "user_b",
        "score": 87,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-651",
          "title": "Divine (Rain)",
          "artist_id": "artist-art_15",
          "album_name": "Divine",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d7/4b/d4/d74bd41a-df82-f032-7df4-0258e81256a2/5059449175850.png/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ae/40/c6/ae40c62b-21ec-bfaf-42ee-4ca8317079fe/mzaf_13949852731030527802.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-harsh-ritika-23",
        "blend_id": "blend-harsh-ritika",
        "song_id": "song-652",
        "source": "user_b",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-652",
          "title": "Divine",
          "artist_id": "artist-art_15",
          "album_name": "Earthwalker",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b1/8d/b8/b18db889-bef2-5d96-faf5-fcdd7d0ba465/825646291144.png/400x400bb.jpg",
          "release_year": 2014,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0b/aa/49/0baa490e-4f98-1aa0-27f2-a9fa54ac0c63/mzaf_12914605471579901312.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-harsh-ritika-24",
        "blend_id": "blend-harsh-ritika",
        "song_id": "song-653",
        "source": "user_b",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-653",
          "title": "Divine",
          "artist_id": "artist-art_15",
          "album_name": "Rave & Roses Ultra",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/c8/97/ea/c897ea8e-fbc6-d4b8-48fe-d9e31b46f1ed/23SYMIM04172.rgb.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3b/db/5b/3bdb5be0-3c23-a059-24b7-ca6e1914883c/mzaf_12147590717083277332.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-harsh-ritika-25",
        "blend_id": "blend-harsh-ritika",
        "song_id": "song-654",
        "source": "user_b",
        "score": 87,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-654",
          "title": "Divine",
          "artist_id": "artist-art_15",
          "album_name": "Divine - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d1/ee/d1/d1eed159-c618-ce0b-a164-142a9a9741a8/8721056920778.png/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d4/c6/de/d4c6de01-13f8-8b99-5bed-42ea1801e485/mzaf_5029004221122329359.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-harsh-ritika-26",
        "blend_id": "blend-harsh-ritika",
        "song_id": "song-655",
        "source": "user_b",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-655",
          "title": "Divine",
          "artist_id": "artist-art_15",
          "album_name": "Cheap Thrills",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/73/68/cf/7368cf18-dbfd-34fd-e60d-2408613ff585/cover.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/9f/03/16/9f03163a-e60d-34a1-4667-d6a5a08b1a2d/mzaf_15206297872412811818.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-harsh-ritika-27",
        "blend_id": "blend-harsh-ritika",
        "song_id": "song-656",
        "source": "user_b",
        "score": 81,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-656",
          "title": "Divine (feat. Jordan Critz)",
          "artist_id": "artist-art_15",
          "album_name": "Divine - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c4/42/67/c442675b-445b-44f3-dc2e-14b06649f8a9/859707227810_cover.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/1a/d2/2c/1ad22c49-6f5b-6dde-d260-0182cef5dea3/mzaf_1196291220935525570.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-harsh-ritika-28",
        "blend_id": "blend-harsh-ritika",
        "song_id": "song-657",
        "source": "user_b",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-657",
          "title": "Divine (feat. Kid Cudi)",
          "artist_id": "artist-art_15",
          "album_name": "LADY RAVEN (Original Music From The Motion Picture TRAP)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/4b/99/2e/4b992eb7-fa1a-2c83-28bc-f496c5a5f706/196872188127.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/cb/38/f3/cb38f398-1910-04a1-3a05-9f44fd86d91f/mzaf_10781078614507957833.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      }
    ]
  },
  {
    "id": "blend-kunal-simran",
    "userA": {
      "id": "user-kunal",
      "name": "Kunal Rajput",
      "username": "kunal_r",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Kunal",
      "bio": "Punjabi folk mixed with modern bass drops.",
      "genres": [
        "Punjabi",
        "Folk",
        "Dance"
      ],
      "score": 93,
      "status": "Playing Excuses"
    },
    "userB": {
      "id": "user-simran",
      "name": "Simran Sandhu",
      "username": "simran_s",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Simran",
      "bio": "Bhangra beats, dhol grooves & viral hooks.",
      "genres": [
        "Punjabi",
        "Dance",
        "Pop"
      ],
      "score": 93,
      "status": "Listening to Insane"
    },
    "name": "Kunal & Simran: Folk Fusion & Bhangra Waves",
    "description": "Traditional Punjabi folk heritage fused with contemporary beats and dhol rhythms.",
    "code": "BLEND-KS93",
    "score": 93,
    "cover": "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600",
    "tags": [
      "Folk",
      "Bhangra",
      "Punjabi"
    ],
    "songs": [
      {
        "id": "bs-blend-kunal-simran-1",
        "blend_id": "blend-kunal-simran",
        "song_id": "song-667",
        "source": "both_like",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-667",
          "title": "Divine",
          "artist_id": "artist-art_15",
          "album_name": "Weight",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/33/da/2f/33da2f6c-7411-b848-cfe8-0935fcb0e4de/32349.jpg/400x400bb.jpg",
          "release_year": 1994,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/72/ee/e9/72eee9b4-23d5-b3a3-93e6-845b897efdc8/mzaf_13857397614617882301.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kunal-simran-2",
        "blend_id": "blend-kunal-simran",
        "song_id": "song-668",
        "source": "both_like",
        "score": 99,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-668",
          "title": "Divine",
          "artist_id": "artist-art_15",
          "album_name": "Inference",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/27/c3/4d/27c34d6d-9dbb-d71e-b40a-3604393a2633/5054286071976.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2d/5f/03/2d5f0305-7e08-9a87-5a7a-f07d48b4e92a/mzaf_2221314898885189631.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kunal-simran-3",
        "blend_id": "blend-kunal-simran",
        "song_id": "song-669",
        "source": "both_like",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-669",
          "title": "Divine",
          "artist_id": "artist-art_15",
          "album_name": "Relaxation Music For Sound Therapy and Restful Sleep, Massage, Meditation and Yoga.",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/d0/eb/1a/d0eb1aa1-2f3e-e6cb-6a80-4f0df2dacfe6/811868690285_cover.jpg/400x400bb.jpg",
          "release_year": 2015,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/12/87/98/128798d9-eeae-7816-9838-ba2b42d5c634/mzaf_13236747112212533239.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kunal-simran-4",
        "blend_id": "blend-kunal-simran",
        "song_id": "song-670",
        "source": "both_like",
        "score": 98,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-670",
          "title": "Divine",
          "artist_id": "artist-art_15",
          "album_name": "Divine - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d3/91/d6/d391d6ca-6122-2750-9343-9e3e9ecb26cd/5059449148878.png/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c8/bd/a1/c8bda190-97bd-beb8-8516-7b02266d0c8b/mzaf_18382079673769791777.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kunal-simran-5",
        "blend_id": "blend-kunal-simran",
        "song_id": "song-671",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-671",
          "title": "Divine",
          "artist_id": "artist-art_15",
          "album_name": "Divine - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/55/a9/cd/55a9cdf2-e6b1-5de5-91d2-70ce8f0a2d5b/artwork.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/1a/2a/87/1a2a87df-51bf-611a-2333-0285ffa48afc/mzaf_11906462840183045105.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kunal-simran-6",
        "blend_id": "blend-kunal-simran",
        "song_id": "song-672",
        "source": "both_like",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-672",
          "title": "Divine",
          "artist_id": "artist-art_15",
          "album_name": "Divine - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/42/da/7b/42da7b6a-372d-4e49-d0ba-2c287d7c0428/7300340688221_cover.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/9b/e1/2b/9be12bf8-910a-6eb3-7bfe-d5d3b19207cc/mzaf_487890831194582591.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kunal-simran-7",
        "blend_id": "blend-kunal-simran",
        "song_id": "song-673",
        "source": "both_like",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-673",
          "title": "Divine",
          "artist_id": "artist-art_15",
          "album_name": "Epicloud",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/3a/6e/d9/3a6ed983-1ab8-8b60-9a79-39ad119cec0a/886443609136.jpg/400x400bb.jpg",
          "release_year": 2012,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/67/3e/0d/673e0da2-c82e-b659-2644-130238de1bae/mzaf_17258117733994715947.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kunal-simran-8",
        "blend_id": "blend-kunal-simran",
        "song_id": "song-674",
        "source": "both_like",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-674",
          "title": "Divine",
          "artist_id": "artist-art_15",
          "album_name": "Earfood",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/72/0a/79/720a796b-3e86-3535-9a91-e825adda21d0/00602517641839.rgb.jpg/400x400bb.jpg",
          "release_year": 2008,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/fa/22/b2/fa22b201-efc8-a9c2-40bd-136962722170/mzaf_12495072900672852567.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kunal-simran-9",
        "blend_id": "blend-kunal-simran",
        "song_id": "song-675",
        "source": "both_like",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-675",
          "title": "Divine (River)",
          "artist_id": "artist-art_15",
          "album_name": "Divine",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/de/04/7f/de047f85-e064-97c5-8134-6fe8f4aadc5b/859794195177_cover.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5a/96/d5/5a96d52b-e628-e8a2-b825-c3b0142bdda3/mzaf_11247625395170754433.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kunal-simran-10",
        "blend_id": "blend-kunal-simran",
        "song_id": "song-676",
        "source": "both_like",
        "score": 97,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-676",
          "title": "Divine",
          "artist_id": "artist-art_15",
          "album_name": "Divine - EP",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music6/v4/05/61/ab/0561ab25-2828-068f-9d47-3ec762796138/091012277962.jpg/400x400bb.jpg",
          "release_year": 2013,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/84/98/e9/8498e9bf-1297-c896-2dcd-3d9f5b6d00e3/mzaf_6881778063638698401.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kunal-simran-11",
        "blend_id": "blend-kunal-simran",
        "song_id": "song-677",
        "source": "user_a",
        "score": 87,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-677",
          "title": "Divine",
          "artist_id": "artist-art_15",
          "album_name": "Let You Go - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/ad/fa/34adfaa2-0604-79bc-68e8-c40dad95dede/8721093216117.png/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/41/bd/c4/41bdc46c-6cfa-a2e6-1417-e393d5a94aab/mzaf_4149898037582467187.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kunal-simran-12",
        "blend_id": "blend-kunal-simran",
        "song_id": "song-678",
        "source": "user_a",
        "score": 88,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-678",
          "title": "DIVINE",
          "artist_id": "artist-art_15",
          "album_name": "DIVINE - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/87/65/cf/8765cfed-6ffe-3842-0b9b-26ceebf98749/196292547351.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/ec/ca/a0/eccaa017-0656-d846-0a49-38d8eaeae224/mzaf_12366571522660846025.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kunal-simran-13",
        "blend_id": "blend-kunal-simran",
        "song_id": "song-679",
        "source": "user_a",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-679",
          "title": "Divine",
          "artist_id": "artist-art_15",
          "album_name": "Divine - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/a2/6c/84/a26c84a7-8bc3-b203-0a4e-2da5db1d0a05/197147710630.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/0d/3f/cb/0d3fcbee-02cd-bf97-e23b-4a5b313c66ec/mzaf_10942222857654728873.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kunal-simran-14",
        "blend_id": "blend-kunal-simran",
        "song_id": "song-680",
        "source": "user_a",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-680",
          "title": "Divine",
          "artist_id": "artist-art_15",
          "album_name": "Divine - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/4a/42/b5/4a42b5f7-864c-b14e-8429-7b9c240dffa3/15654.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/69/cb/e8/69cbe8b5-5795-b968-6bc7-f89789a3ac86/mzaf_16973361720746419394.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kunal-simran-15",
        "blend_id": "blend-kunal-simran",
        "song_id": "song-681",
        "source": "user_a",
        "score": 87,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-681",
          "title": "Divine",
          "artist_id": "artist-art_15",
          "album_name": "No Tomorrow - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/6d/c1/30/6dc13067-6ece-53a2-6ca5-d27596dc4222/8721093555513.png/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/88/d9/31/88d931f1-efb3-ae0e-5264-569766c46f93/mzaf_15640638094905085803.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kunal-simran-16",
        "blend_id": "blend-kunal-simran",
        "song_id": "song-682",
        "source": "user_a",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-682",
          "title": "DIVINE",
          "artist_id": "artist-art_15",
          "album_name": "Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Video211/v4/d3/c1/9b/d3c19bd1-a511-738b-9e55-0c4731ef053a/dj.sfzaikkr.png/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://video-ssl.itunes.apple.com/itunes-assets/Video211/v4/a3/53/00/a353001d-d0e0-2fde-0564-2abb95d396fd/mzvf_18069991631833599604.1920w.h264lc.U.p.m4v",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_15",
            "name": "Divine",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ec/72/20ec7222-f30a-5f62-d267-bc4b7e47af6c/823375345350_Cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kunal-simran-17",
        "blend_id": "blend-kunal-simran",
        "song_id": "song-683",
        "source": "user_a",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-683",
          "title": "Urvashi",
          "artist_id": "artist-art_16",
          "album_name": "Urvashi - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/ef/6e/48/ef6e48a4-f9b6-bbe7-17c2-7f4fb1b14549/mzaf_4898572880563042820.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kunal-simran-18",
        "blend_id": "blend-kunal-simran",
        "song_id": "song-684",
        "source": "user_a",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-684",
          "title": "Urvashi",
          "artist_id": "artist-art_16",
          "album_name": "Only Love Gets Reply",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/33/77/96/33779639-bd44-9d4b-7f9d-b2d8f46dd3cf/8903431999986_cover.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6c/d0/95/6cd0957d-dd2f-d25b-e3b4-02036ff3f5e4/mzaf_14428981176934643403.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kunal-simran-19",
        "blend_id": "blend-kunal-simran",
        "song_id": "song-685",
        "source": "user_a",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-685",
          "title": "Snake",
          "artist_id": "artist-art_16",
          "album_name": "Snake - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/17/41/cd/1741cdfb-9143-05fa-6f25-641f7c52fb33/cover.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview114/v4/de/5e/c1/de5ec18d-423a-4684-0ab0-0f971bf4324b/mzaf_7951447948865850926.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kunal-simran-20",
        "blend_id": "blend-kunal-simran",
        "song_id": "song-686",
        "source": "user_b",
        "score": 81,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-686",
          "title": "She (feat. Lost Sky, MC STAN & Sub Urban)",
          "artist_id": "artist-art_16",
          "album_name": "SHE - Single (feat. Lost Sky) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/76/cd/df/76cddf36-70b6-1da1-bbc7-c192e200f522/196554354642_MxBaKa2-copy-41d686d6.png/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview122/v4/76/85/c5/7685c54e-f3eb-5c9d-c68c-e0eed7f10897/mzaf_13671141817385969778.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kunal-simran-21",
        "blend_id": "blend-kunal-simran",
        "song_id": "song-687",
        "source": "user_b",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-687",
          "title": "Farrey Title Track",
          "artist_id": "artist-art_16",
          "album_name": "Farrey (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/b2/59/89/b259894e-9e6f-1807-b9e4-0883465d30b3/8909024007120.png/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/55/ed/9d/55ed9d58-431d-6d21-87b1-1b88ff2d4fb0/mzaf_6927774714476781361.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kunal-simran-22",
        "blend_id": "blend-kunal-simran",
        "song_id": "song-688",
        "source": "user_b",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-688",
          "title": "Hc Ka Hasti (feat. Lost Sky, MC STAN & Sub Urban)",
          "artist_id": "artist-art_16",
          "album_name": "Hc Ka Hasti - Single (feat. Lost Sky) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/57/02/18/57021877-d6aa-3ab9-8e0d-ec67303ec2c7/196813145400_gaZe7Td-copy-bbfd1dca.png/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview122/v4/8a/98/4c/8a984ca1-57df-98ae-961e-0d30c9814807/mzaf_4027846238966434200.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kunal-simran-23",
        "blend_id": "blend-kunal-simran",
        "song_id": "song-689",
        "source": "user_b",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-689",
          "title": "End (feat. Tobu, Lost Sky, MC STAN & Unknown Brain)",
          "artist_id": "artist-art_16",
          "album_name": "END - Single (feat. Lost Sky & Tobu) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/e7/85/a3/e785a347-24cf-2b56-a58a-e6f8c2e9359b/196815103613-copy-a12dc5e2.png/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview112/v4/63/78/25/6378255c-7a6b-2681-2e45-93e37f9fd382/mzaf_8604371922979492837.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kunal-simran-24",
        "blend_id": "blend-kunal-simran",
        "song_id": "song-690",
        "source": "user_b",
        "score": 85,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-690",
          "title": "Farrey Title Track (From \"Farrey\")",
          "artist_id": "artist-art_16",
          "album_name": "Farrey Title Track (From \"Farrey\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/8b/30/ec/8b30ecd0-228e-39a8-a8a2-a7b4cf0eba29/8909024008455.png/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/7a/4c/16/7a4c166d-076d-d409-56c1-23df225a926e/mzaf_3089381643972143600.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kunal-simran-25",
        "blend_id": "blend-kunal-simran",
        "song_id": "song-691",
        "source": "user_b",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-691",
          "title": "MC Stan",
          "artist_id": "artist-art_16",
          "album_name": "MC Stan - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/78/40/66/78406654-559a-15f4-6a97-dbcc11ee5246/2edf8d3d-8206-4975-9936-9238325795dd.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/57/71/3d/57713d1f-505a-8c3c-579f-ecda4a57ab3b/mzaf_6410390186896863251.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kunal-simran-26",
        "blend_id": "blend-kunal-simran",
        "song_id": "song-692",
        "source": "user_b",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-692",
          "title": "MC Stan - Basti Ka Hasti (Remix)",
          "artist_id": "artist-art_16",
          "album_name": "MC Stan - Basti Ka Hasti (Remix) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/4f/50/1e/4f501e84-d70a-6b03-7ae5-13606d937509/artwork.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/8f/bd/02/8fbd0293-7d2c-bfea-8955-677a18a0b2e0/mzaf_13433094400242325823.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kunal-simran-27",
        "blend_id": "blend-kunal-simran",
        "song_id": "song-693",
        "source": "user_b",
        "score": 82,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-693",
          "title": "Stan (feat. Dido)",
          "artist_id": "artist-art_16",
          "album_name": "Curtain Call: The Hits",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/27/79/d5/2779d529-ff10-c15d-1c50-08cd46dd1237/06UMGIM17625.rgb.jpg/400x400bb.jpg",
          "release_year": 2000,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/15/b0/b5/15b0b561-b475-fbfb-0a95-971920c2a4f5/mzaf_14540083115761070710.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-kunal-simran-28",
        "blend_id": "blend-kunal-simran",
        "song_id": "song-694",
        "source": "user_b",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-694",
          "title": "Stan (Live At 43rd Grammy Awards)",
          "artist_id": "artist-art_16",
          "album_name": "Curtain Call: The Hits (Deluxe Edition)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/a7/06/99/a70699f9-2f5a-9198-fe70-6236b534738f/06UMGIM16683.rgb.jpg/400x400bb.jpg",
          "release_year": 2005,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/3f/83/1e/3f831e96-1a9e-d93d-6b12-067aecfbc980/mzaf_2716700356726004691.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      }
    ]
  },
  {
    "id": "blend-manav-gaurav",
    "userA": {
      "id": "user-manav",
      "name": "Manav Seth",
      "username": "manav_s",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Manav",
      "bio": "Heavy lifting motivation & intense gym beats.",
      "genres": [
        "Hip-Hop",
        "Trap",
        "Rock"
      ],
      "score": 90,
      "status": "Playing No Love"
    },
    "userB": {
      "id": "user-gaurav",
      "name": "Gaurav Tiwari",
      "username": "gaurav_t",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Gaurav",
      "bio": "PR breaker songs, hype hip-hop & bass boost.",
      "genres": [
        "Hip-Hop",
        "Rock",
        "EDM"
      ],
      "score": 90,
      "status": "Playing Bandana"
    },
    "name": "Manav & Gaurav: Beast Mode Gym Workout Blend",
    "description": "Adrenaline pumping bass, motivational hip-hop drops, and workout power anthems.",
    "code": "BLEND-MG90",
    "score": 90,
    "cover": "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600",
    "tags": [
      "Workout",
      "Gym",
      "Hip-Hop",
      "Beast Mode"
    ],
    "songs": [
      {
        "id": "bs-blend-manav-gaurav-1",
        "blend_id": "blend-manav-gaurav",
        "song_id": "song-704",
        "source": "both_like",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-704",
          "title": "Rab Kare X Divine X MC Stan X Emiway Bantai",
          "artist_id": "artist-art_16",
          "album_name": "Rab Kare X Divine X MC Stan X Emiway Bantai - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/88/61/60/88616011-3768-1442-bba8-121a025a919c/199999165347.png/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/63/ce/bf/63cebf1e-e2ab-ad1f-b9d0-aaa933d37ced/mzaf_16035918057047722319.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-manav-gaurav-2",
        "blend_id": "blend-manav-gaurav",
        "song_id": "song-705",
        "source": "both_like",
        "score": 97,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-705",
          "title": "Mc stan x Hasi Ban Gaye Ft. Vijay Dk x Divine x Emiway",
          "artist_id": "artist-art_16",
          "album_name": "Mc stan x Hasi Ban Gaye Ft. Vijay Dk x Divine x Emiway - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/89/7c/46/897c462b-034e-c631-1974-ff9359c2faf8/4039967381316_cover.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/da/9d/8a/da9d8a44-51cb-b40f-64a3-64aff93a19bd/mzaf_1767854328348254305.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-manav-gaurav-3",
        "blend_id": "blend-manav-gaurav",
        "song_id": "song-706",
        "source": "both_like",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-706",
          "title": "Stan (Live At 43rd Grammy Awards)",
          "artist_id": "artist-art_16",
          "album_name": "STANS (The Official Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/54/2e/b8/542eb898-8c79-4741-d23d-285c16b61c38/25UM1IM25554.rgb.jpg/400x400bb.jpg",
          "release_year": 2005,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/64/17/bb/6417bbb9-497a-eaf6-1205-f3d639a237d9/mzaf_8035224627386986347.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-manav-gaurav-4",
        "blend_id": "blend-manav-gaurav",
        "song_id": "song-707",
        "source": "both_like",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-707",
          "title": "Stan (Live At Wembley 2014)",
          "artist_id": "artist-art_16",
          "album_name": "STANS (The Official Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/54/2e/b8/542eb898-8c79-4741-d23d-285c16b61c38/25UM1IM25554.rgb.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/29/58/46/29584682-5e15-af1a-f1a5-d2e3999dc140/mzaf_6475000741811499295.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-manav-gaurav-5",
        "blend_id": "blend-manav-gaurav",
        "song_id": "song-708",
        "source": "both_like",
        "score": 96,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-708",
          "title": "TUNE O RANGILE X MC STAN (Remix)",
          "artist_id": "artist-art_16",
          "album_name": "TUNE O RANGILE X MC STAN (Remix) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/c4/bf/42/c4bf4213-49ca-3abc-6518-8708eca4a627/cover.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview123/v4/68/1a/48/681a48f3-3c38-9cf0-c5fb-6acf6a231a87/mzaf_1968465629234467414.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-manav-gaurav-6",
        "blend_id": "blend-manav-gaurav",
        "song_id": "song-709",
        "source": "both_like",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-709",
          "title": "Sakbe Re Choote (feat. Underground AB & MC Stan)",
          "artist_id": "artist-art_16",
          "album_name": "Sakbe Re Choote (feat. Underground AB & MC Stan) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/c6/b3/05/c6b30586-2381-8d1d-28e3-3a4e6f327093/197190871340.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/06/67/ac/0667ac86-e0e9-992a-6496-89b1ba5745a9/mzaf_9347032903054068790.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-manav-gaurav-7",
        "blend_id": "blend-manav-gaurav",
        "song_id": "song-710",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-710",
          "title": "Candy (feat. MC Stan)",
          "artist_id": "artist-art_16",
          "album_name": "Candy (feat. MC Stan) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/5d/a6/18/5da6189b-fca4-2d57-bfbf-c6d69b2955d0/artwork.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview112/v4/4e/1f/1f/4e1f1f78-83ec-8ba3-2e80-46eda4564d8d/mzaf_4948293902088649519.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-manav-gaurav-8",
        "blend_id": "blend-manav-gaurav",
        "song_id": "song-711",
        "source": "both_like",
        "score": 98,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-711",
          "title": "Van Zakona (feat. MC Stanko)",
          "artist_id": "artist-art_16",
          "album_name": "Infinity TV, Vol. 1",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/24/97/30/24973078-97e5-c293-4994-eab5f004f130/cover_4061707155123.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview112/v4/bb/c6/8d/bbc68d1e-492e-442a-02a6-eed25239b298/mzaf_15228266850769677498.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-manav-gaurav-9",
        "blend_id": "blend-manav-gaurav",
        "song_id": "song-712",
        "source": "both_like",
        "score": 96,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-712",
          "title": "MC Stan Type Beat",
          "artist_id": "artist-art_16",
          "album_name": "MC Stan Type Beat - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/bc/ee/0a/bcee0a92-578f-edc8-c075-7ab90f21e37e/195999889344.png/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview124/v4/1a/58/45/1a58452e-0e5b-a502-2344-06bb4e488da3/mzaf_289732106235228563.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-manav-gaurav-10",
        "blend_id": "blend-manav-gaurav",
        "song_id": "song-713",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-713",
          "title": "Stan (Kevin McKay Remix)",
          "artist_id": "artist-art_16",
          "album_name": "Stan (Kevin McKay Remix) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/00/d9/ed/00d9edc4-3fb7-6f84-8d8b-38022e508521/823220190210_cover.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/04/cc/01/04cc0157-8307-a697-a8c1-ab9bdb948a5e/mzaf_13749192940642409150.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-manav-gaurav-11",
        "blend_id": "blend-manav-gaurav",
        "song_id": "song-714",
        "source": "user_a",
        "score": 88,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-714",
          "title": "Stan (Kevin McKay Extended Mix)",
          "artist_id": "artist-art_16",
          "album_name": "Stan (Kevin McKay Remix) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/00/d9/ed/00d9edc4-3fb7-6f84-8d8b-38022e508521/823220190210_cover.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/d0/14/8c/d0148cfd-7ec1-7270-fe55-13c6bca295dd/mzaf_7665927928540907701.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-manav-gaurav-12",
        "blend_id": "blend-manav-gaurav",
        "song_id": "song-715",
        "source": "user_a",
        "score": 84,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-715",
          "title": "Gulabi Saree X Mc Stan",
          "artist_id": "artist-art_16",
          "album_name": "Gulabi Saree X Mc Stan - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/12/7d/a4/127da4c7-4b1b-2178-62c7-6aeb7811328c/cover.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/8b/5b/4b/8b5b4bf1-938d-bfeb-3f63-2d0763c80625/mzaf_10650299993371545444.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-manav-gaurav-13",
        "blend_id": "blend-manav-gaurav",
        "song_id": "song-716",
        "source": "user_a",
        "score": 81,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-716",
          "title": "MC Stan Type Beat",
          "artist_id": "artist-art_16",
          "album_name": "MC Stan Type Beat - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/57/65/ae/5765aef5-7364-cf05-05af-d1111ac426f5/887209259237_cover.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/64/e9/69/64e9694c-ee26-7c27-1b4d-350b6b990983/mzaf_10118838902404251827.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-manav-gaurav-14",
        "blend_id": "blend-manav-gaurav",
        "song_id": "song-717",
        "source": "user_a",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-717",
          "title": "I M Done MC Stan Beat",
          "artist_id": "artist-art_16",
          "album_name": "I M Done MC Stan Beat - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/92/d3/31/92d331b8-d5e6-a590-530f-bf02441b8659/0675804090689.png/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/9d/fa/b9/9dfab9e2-713c-48c9-f7ca-a941b1dfaf84/mzaf_100417493936283121.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-manav-gaurav-15",
        "blend_id": "blend-manav-gaurav",
        "song_id": "song-718",
        "source": "user_a",
        "score": 82,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-718",
          "title": "All Night",
          "artist_id": "artist-art_16",
          "album_name": "Night & Day (Deluxe Version)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/42/22/25/42222522-ddf7-6af9-1a1f-f708a8a67da1/17UM1IM03642.rgb.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/2f/60/06/2f6006d2-06c4-5d90-3b79-ba29170d48a8/mzaf_6468536066951147678.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-manav-gaurav-16",
        "blend_id": "blend-manav-gaurav",
        "song_id": "song-719",
        "source": "user_a",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-719",
          "title": "Just My Type",
          "artist_id": "artist-art_16",
          "album_name": "Night & Day (Day Edition)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/09/bd/2a/09bd2a46-f3cd-b33b-f575-62583e8240b0/18UMGIM19770.rgb.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/91/e9/6c/91e96c26-c7e8-3467-e97c-60de696ffad1/mzaf_12001271140101982474.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-manav-gaurav-17",
        "blend_id": "blend-manav-gaurav",
        "song_id": "song-720",
        "source": "user_a",
        "score": 82,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-720",
          "title": "All Night",
          "artist_id": "artist-art_16",
          "album_name": "Night & Day (Night Edition) [Bonus Track Version]",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/11/79/44/11794484-2e58-5d12-40c8-5ee5c17a2a71/17UMGIM93151.rgb.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/8a/36/ed/8a36edf4-69ba-19eb-198d-f56e925535bd/mzaf_11351922597186041093.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-manav-gaurav-18",
        "blend_id": "blend-manav-gaurav",
        "song_id": "song-721",
        "source": "user_a",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-721",
          "title": "Can We Dance",
          "artist_id": "artist-art_16",
          "album_name": "Meet the Vamps (Deluxe)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/e0/2a/99/e02a99f7-f5ca-a765-6174-c11f7ad424a0/14UMGIM44959.rgb.jpg/400x400bb.jpg",
          "release_year": 2013,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d4/f1/ab/d4f1ab7a-f7c2-89ec-f3a7-78b8021d896b/mzaf_8430795594951814956.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-manav-gaurav-19",
        "blend_id": "blend-manav-gaurav",
        "song_id": "song-722",
        "source": "user_a",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-722",
          "title": "Tumble’s Lullaby",
          "artist_id": "artist-art_16",
          "album_name": "Bloom - EP",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/04/78/f9/0478f9e1-3fe5-088a-174e-1918588511af/5054284566016.png/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/7f/16/bb/7f16bbe0-561e-8bdf-339b-74b261d4c1e1/mzaf_9661274246056283089.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-manav-gaurav-20",
        "blend_id": "blend-manav-gaurav",
        "song_id": "song-723",
        "source": "user_b",
        "score": 84,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-723",
          "title": "Middle of the Night",
          "artist_id": "artist-art_16",
          "album_name": "Night & Day (Deluxe Version)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/42/22/25/42222522-ddf7-6af9-1a1f-f708a8a67da1/17UM1IM03642.rgb.jpg/400x400bb.jpg",
          "release_year": 2017,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/a0/59/48/a05948fd-4236-1383-3b1f-b6b3151ba2ff/mzaf_8508980892662338079.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-manav-gaurav-21",
        "blend_id": "blend-manav-gaurav",
        "song_id": "song-724",
        "source": "user_b",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-724",
          "title": "Haath Varti (with MC Stan)",
          "artist_id": "artist-art_16",
          "album_name": "Haath Varti - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/22/73/48/22734831-1e59-b9cc-af13-81a9ec2abdec/4039967473356_cover.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/11/20/83/11208369-722f-e24d-5ca6-044122c2b7a8/mzaf_9184519851542800599.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-manav-gaurav-22",
        "blend_id": "blend-manav-gaurav",
        "song_id": "song-725",
        "source": "user_b",
        "score": 88,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-725",
          "title": "Oh Cecilia (Breaking My Heart) [feat. Shawn Mendes]",
          "artist_id": "artist-art_16",
          "album_name": "Meet the Vamps (Deluxe)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/e0/2a/99/e02a99f7-f5ca-a765-6174-c11f7ad424a0/14UMGIM44959.rgb.jpg/400x400bb.jpg",
          "release_year": 2014,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/93/c6/d2/93c6d211-5bf8-b526-125f-79d789937bb6/mzaf_13654696940070271215.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-manav-gaurav-23",
        "blend_id": "blend-manav-gaurav",
        "song_id": "song-726",
        "source": "user_b",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-726",
          "title": "Kensington (feat. Kyle McEvoy)",
          "artist_id": "artist-art_16",
          "album_name": "Chillhop Essentials Spring 2018",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/f6/5f/28/f65f2832-3aa3-a809-9dd6-99db57525af3/0745051298647.png/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/06/91/33/069133fd-ee19-e681-fe21-f846bfbcdf8f/mzaf_1376577349245939785.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-manav-gaurav-24",
        "blend_id": "blend-manav-gaurav",
        "song_id": "song-727",
        "source": "user_b",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-727",
          "title": "Stan (feat. Dido)",
          "artist_id": "artist-art_16",
          "album_name": "Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Video122/v4/0a/21/f0/0a21f076-af6c-5e6e-a35d-80ddad58202d/dj.cpaxzsmx.jpg/400x400bb.jpg",
          "release_year": 2000,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://video-ssl.itunes.apple.com/itunes-assets/Video122/v4/5b/1c/f1/5b1cf1f9-ce71-888b-ecd7-1b84261d36f7/mzvf_188122443604353665.1920w.h264lc.U.p.m4v",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-manav-gaurav-25",
        "blend_id": "blend-manav-gaurav",
        "song_id": "song-728",
        "source": "user_b",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-728",
          "title": "Stan (feat. Dido)",
          "artist_id": "artist-art_16",
          "album_name": "Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Video112/v4/36/ee/e3/36eee370-1ea0-b04c-a47a-67e6cb9e0978/dj.qwoyjohj.jpg/400x400bb.jpg",
          "release_year": 2000,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://video-ssl.itunes.apple.com/itunes-assets/Video122/v4/59/8e/07/598e07a9-400c-2be7-9553-73a333a16d4f/mzvf_1076533106211936079.1920w.h264lc.U.p.m4v",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-manav-gaurav-26",
        "blend_id": "blend-manav-gaurav",
        "song_id": "song-729",
        "source": "user_b",
        "score": 88,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-729",
          "title": "Nanchaku (feat. MC STAN)",
          "artist_id": "artist-art_16",
          "album_name": "Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Video116/v4/6e/0b/c5/6e0bc506-e937-ac49-0d06-d61ddde1dec6/dj.qvkijqzy.png/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Hip-Hop",
          "mood": "Energetic",
          "external_url": "https://video-ssl.itunes.apple.com/itunes-assets/Video116/v4/77/20/27/77202768-37d6-0e9d-4a55-a64f86077dbe/mzvf_6850529156762764093.1920w.h264lc.U.p.m4v",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_16",
            "name": "MC Stan",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1c/63/16/1c6316f0-9f33-24bd-6816-2fcc53b12c3b/8903431970534_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-manav-gaurav-27",
        "blend_id": "blend-manav-gaurav",
        "song_id": "song-730",
        "source": "user_b",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-730",
          "title": "Preet Re",
          "artist_id": "artist-art_17",
          "album_name": "Soft Romance Bollywood",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/4e/7a/54/4e7a54fe-aba4-71bf-866b-d6b613eb63b9/mzaf_9608810464061662485.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_17",
            "name": "Darshan Raval",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-manav-gaurav-28",
        "blend_id": "blend-manav-gaurav",
        "song_id": "song-731",
        "source": "user_b",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-731",
          "title": "Sajna",
          "artist_id": "artist-art_17",
          "album_name": "Sajna - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/28/19/aa/2819aaaf-fb1c-ce0c-d3d1-2e609a03af1a/5021732618177.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/52/74/a0/5274a07c-618f-07ec-ac3d-2584b211917b/mzaf_6708395254244093520.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_17",
            "name": "Darshan Raval",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      }
    ]
  },
  {
    "id": "blend-jaspreet-armaan",
    "userA": {
      "id": "user-jaspreet",
      "name": "Jaspreet Kaur",
      "username": "jaspreet_k",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Jaspreet",
      "bio": "Sweet romantic duets and unplugged covers.",
      "genres": [
        "Romantic",
        "Acoustic",
        "Bollywood"
      ],
      "score": 97,
      "status": "Listening to Pehla Pyaar"
    },
    "userB": {
      "id": "user-armaan",
      "name": "Armaan Malik",
      "username": "armaan_m",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Armaan",
      "bio": "Soulful acoustic guitars & midnight serenades.",
      "genres": [
        "Romantic",
        "Pop",
        "Acoustic"
      ],
      "score": 97,
      "status": "Playing Main Hoon Hero Tera"
    },
    "name": "Jaspreet & Armaan: Romantic Acoustic & Candlelight Serenade",
    "description": "Intimate acoustic guitar serenades, tender vocal harmonies, and heartfelt love songs.",
    "code": "BLEND-JA97",
    "score": 97,
    "cover": "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=600",
    "tags": [
      "Romantic",
      "Acoustic",
      "Serenade"
    ],
    "songs": [
      {
        "id": "bs-blend-jaspreet-armaan-1",
        "blend_id": "blend-jaspreet-armaan",
        "song_id": "song-741",
        "source": "both_like",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-741",
          "title": "Teri Aankhon Mein",
          "artist_id": "artist-art_17",
          "album_name": "Teri Aankhon Mein - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9a/5b/8d/9a5b8d53-2ab6-e5e4-14dc-010bddc34d8e/8903431789099_cover.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/51/d8/d9/51d8d962-59c3-7058-d6e6-b22ba15ed61a/mzaf_4237791113106828909.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_17",
            "name": "Darshan Raval",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-jaspreet-armaan-2",
        "blend_id": "blend-jaspreet-armaan",
        "song_id": "song-742",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-742",
          "title": "Baarish Lete Aana",
          "artist_id": "artist-art_17",
          "album_name": "Baarish Lete Aana - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ed/d4/14/edd4147b-6ade-797a-a682-3877e4eb8e4f/193483818030.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c7/a8/b6/c7a8b63b-f358-6cf1-ba17-ea754c592451/mzaf_13946111947804448591.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_17",
            "name": "Darshan Raval",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-jaspreet-armaan-3",
        "blend_id": "blend-jaspreet-armaan",
        "song_id": "song-743",
        "source": "both_like",
        "score": 96,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-743",
          "title": "Kheech Meri Photo",
          "artist_id": "artist-art_17",
          "album_name": "Sanam Teri Kasam (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/44/65/2a/44652a17-ed54-7224-ca3e-281a2f704412/196871079150.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/25/d7/4c/25d74cdc-40fb-32bd-7801-d9fef1ad7446/mzaf_18089262228336742910.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_17",
            "name": "Darshan Raval",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-jaspreet-armaan-4",
        "blend_id": "blend-jaspreet-armaan",
        "song_id": "song-744",
        "source": "both_like",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-744",
          "title": "Sahibaa",
          "artist_id": "artist-art_17",
          "album_name": "The Great Indian Family (Original Motion Picture Soundtrack) - EP",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/8d/ac/2b/8dac2b4d-fe84-1349-35c3-cbcb3b59ec86/The_Great_Indian_Family_Album_Cover.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c5/72/f6/c572f654-4474-4e4b-c2a7-6d50b47234ee/mzaf_13223609152895081624.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_17",
            "name": "Darshan Raval",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-jaspreet-armaan-5",
        "blend_id": "blend-jaspreet-armaan",
        "song_id": "song-745",
        "source": "both_like",
        "score": 99,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-745",
          "title": "Mehrama",
          "artist_id": "artist-art_17",
          "album_name": "Love Aaj Kal (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/65/3a/63/653a634d-0193-c0f2-5d20-f3a3940ff21e/886448303862.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a9/77/61/a9776118-aef5-c2bc-a163-2b38c6a60799/mzaf_4161788396921117820.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_17",
            "name": "Darshan Raval",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-jaspreet-armaan-6",
        "blend_id": "blend-jaspreet-armaan",
        "song_id": "song-746",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-746",
          "title": "Kamariya",
          "artist_id": "artist-art_17",
          "album_name": "Mitron (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/d2/1c/bd/d21cbda3-8080-ba8a-37cb-14adc9682a6f/886447288764.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/68/a2/52/68a25205-0edc-a326-42f2-2dc7c3ccdac0/mzaf_6457468538517338790.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_17",
            "name": "Darshan Raval",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-jaspreet-armaan-7",
        "blend_id": "blend-jaspreet-armaan",
        "song_id": "song-747",
        "source": "both_like",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-747",
          "title": "Sanedo",
          "artist_id": "artist-art_17",
          "album_name": "Mitron (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/d2/1c/bd/d21cbda3-8080-ba8a-37cb-14adc9682a6f/886447288764.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/d4/f3/9a/d4f39a32-a78a-4a57-792c-21caf8e7c1d7/mzaf_8637546109173618907.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_17",
            "name": "Darshan Raval",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-jaspreet-armaan-8",
        "blend_id": "blend-jaspreet-armaan",
        "song_id": "song-748",
        "source": "both_like",
        "score": 98,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-748",
          "title": "Pehli Pehli Baar-Dheere Dheere (From \"T-Series Mixtape Rewind Season 3\")",
          "artist_id": "artist-art_17",
          "album_name": "Pehli Pehli Baar-Dheere Dheere (From \"T-Series Mixtape Rewind Season 3\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/c1/ca/5f/c1ca5f53-693f-f6d9-9bd4-1eac84e5b743/8903431820419_cover.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e9/fe/dc/e9fedc4f-9415-f15e-ae66-6e85e9e2275b/mzaf_14484126640254409562.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_17",
            "name": "Darshan Raval",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-jaspreet-armaan-9",
        "blend_id": "blend-jaspreet-armaan",
        "song_id": "song-749",
        "source": "both_like",
        "score": 97,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-749",
          "title": "Kabhii Tumhhe",
          "artist_id": "artist-art_17",
          "album_name": "Shershaah (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/61/65/ae/6165aee9-8bb9-0bd4-02b0-5d0f1e6257a3/886449510238.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c1/8d/ab/c18dabca-9b5b-2893-51f2-6f5fcf006e7e/mzaf_13602194622766556106.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_17",
            "name": "Darshan Raval",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-jaspreet-armaan-10",
        "blend_id": "blend-jaspreet-armaan",
        "song_id": "song-750",
        "source": "both_like",
        "score": 97,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-750",
          "title": "Hawa Banke",
          "artist_id": "artist-art_17",
          "album_name": "Hawa Banke - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/7f/2c/ad/7f2cadb3-2908-3705-bcb6-aba542c1b352/194491081751.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c1/ce/d7/c1ced781-9e62-8b50-35ce-5b2bc188d19b/mzaf_6203332614097293293.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_17",
            "name": "Darshan Raval",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-jaspreet-armaan-11",
        "blend_id": "blend-jaspreet-armaan",
        "song_id": "song-751",
        "source": "user_a",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-751",
          "title": "Tera Zikr",
          "artist_id": "artist-art_17",
          "album_name": "Tera Zikr - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d4/30/93/d430936d-b951-0ac1-76d5-e6e9bf192cfe/886446839820.jpg/400x400bb.jpg",
          "release_year": 2017,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/82/a7/75/82a77557-9770-fd37-bc25-09f8dd8491f1/mzaf_285963533071971698.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_17",
            "name": "Darshan Raval",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-jaspreet-armaan-12",
        "blend_id": "blend-jaspreet-armaan",
        "song_id": "song-752",
        "source": "user_a",
        "score": 82,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-752",
          "title": "Ek Tarfa",
          "artist_id": "artist-art_17",
          "album_name": "Ek Tarfa - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/4e/82/4d/4e824d84-fe17-cb11-7bcf-9042bee82d8f/3616407249750.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/9a/5b/17/9a5b17d3-0dfe-9ce0-e669-08602c2a0ec6/mzaf_12582180320701184225.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_17",
            "name": "Darshan Raval",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-jaspreet-armaan-13",
        "blend_id": "blend-jaspreet-armaan",
        "song_id": "song-753",
        "source": "user_a",
        "score": 82,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-753",
          "title": "Tere Naal",
          "artist_id": "artist-art_17",
          "album_name": "Tere Naal - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/48/fd/44/48fd44a7-0192-e056-24e8-eb51ecce1dcf/8903431775481_cover.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/79/58/06/7958067b-58db-510b-0eec-8fa9a6928930/mzaf_18336247073191072902.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_17",
            "name": "Darshan Raval",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-jaspreet-armaan-14",
        "blend_id": "blend-jaspreet-armaan",
        "song_id": "song-754",
        "source": "user_a",
        "score": 82,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-754",
          "title": "Morni",
          "artist_id": "artist-art_17",
          "album_name": "Morni - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/61/30/e5/6130e5dc-0dec-5737-4cfd-78eb24ec66cb/5021732858658.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/1a/15/39/1a1539bc-4ee4-0b62-5a54-6366d7c49df1/mzaf_16421810011905330885.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_17",
            "name": "Darshan Raval",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-jaspreet-armaan-15",
        "blend_id": "blend-jaspreet-armaan",
        "song_id": "song-755",
        "source": "user_a",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-755",
          "title": "Nafrat",
          "artist_id": "artist-art_17",
          "album_name": "I Loved You - EP",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/40/e7/93/40e7933c-bc9e-2e14-6daa-5c876e62360f/5026854088631.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/13/2b/16/132b167c-7e4a-441c-355b-9577d9b50c00/mzaf_3163513762933702942.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_17",
            "name": "Darshan Raval",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-jaspreet-armaan-16",
        "blend_id": "blend-jaspreet-armaan",
        "song_id": "song-756",
        "source": "user_a",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-756",
          "title": "Yaara Teri Yaari",
          "artist_id": "artist-art_17",
          "album_name": "Four More Shots Please! (Music from the Amazon Original Series)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/81/a0/52/81a0523b-f90d-8e14-96b6-f3bd93ccd68a/886447535011.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/80/7e/65/807e6508-954a-e5f9-08c1-cf1ba6b630a1/mzaf_2630544431551490867.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_17",
            "name": "Darshan Raval",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-jaspreet-armaan-17",
        "blend_id": "blend-jaspreet-armaan",
        "song_id": "song-757",
        "source": "user_a",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-757",
          "title": "Dhindhora Baje Re (From \"Rocky Aur Rani Kii Prem Kahaani\")",
          "artist_id": "artist-art_17",
          "album_name": "Dhindhora Baje Re (From \"Rocky Aur Rani Kii Prem Kahaani\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ab/dc/23/abdc237e-6846-383c-32f5-d8033d8a8652/197189435324.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/50/6d/4f/506d4f84-447b-bb83-3d45-18421edf8f07/mzaf_6356428101116381008.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_17",
            "name": "Darshan Raval",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-jaspreet-armaan-18",
        "blend_id": "blend-jaspreet-armaan",
        "song_id": "song-758",
        "source": "user_a",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-758",
          "title": "Aa Jaana",
          "artist_id": "artist-art_17",
          "album_name": "Aa Jaana - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/fa/00/87/fa00870a-8922-2377-5979-4db1c0e2681b/cover.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview122/v4/cd/58/9a/cd589a17-8f10-ca21-d633-368c4fa7a40f/mzaf_194142343885678573.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_17",
            "name": "Darshan Raval",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-jaspreet-armaan-19",
        "blend_id": "blend-jaspreet-armaan",
        "song_id": "song-759",
        "source": "user_a",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-759",
          "title": "Odhani (From \"Made in China\")",
          "artist_id": "artist-art_17",
          "album_name": "Odhani (From \"Made in China\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/2a/98/db/2a98db55-ff89-25e0-180c-f3bcda5f0fc8/886447981207.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/cb/56/54/cb5654ca-697e-63f8-44ee-1e7649042fec/mzaf_4140618474415776442.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_17",
            "name": "Darshan Raval",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-jaspreet-armaan-20",
        "blend_id": "blend-jaspreet-armaan",
        "song_id": "song-760",
        "source": "user_b",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-760",
          "title": "Goriye",
          "artist_id": "artist-art_17",
          "album_name": "Goriye - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/92/ed/0b/92ed0b10-6061-3082-f989-ba0af47ed511/190296202070.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/50/7b/7e/507b7ea7-e9ef-eee2-91d9-ec08b45ee525/mzaf_10035413387798544604.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_17",
            "name": "Darshan Raval",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-jaspreet-armaan-21",
        "blend_id": "blend-jaspreet-armaan",
        "song_id": "song-761",
        "source": "user_b",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-761",
          "title": "Do Din",
          "artist_id": "artist-art_17",
          "album_name": "Do Din - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/b6/9d/f4/b69df464-cf83-6e41-055b-41bbb4f326f7/886447239049.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/4a/44/2b/4a442bfb-e16b-3ecb-5427-7a36d20d3e1c/mzaf_11397819137233514813.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_17",
            "name": "Darshan Raval",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-jaspreet-armaan-22",
        "blend_id": "blend-jaspreet-armaan",
        "song_id": "song-762",
        "source": "user_b",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-762",
          "title": "Bhula Dunga",
          "artist_id": "artist-art_17",
          "album_name": "Bhula Dunga - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/5a/de/4e/5ade4e30-b116-eb83-6d3c-7e2cc582a4f7/3616404596581.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/25/0a/23/250a23dd-94a9-9fd9-a1e0-f979e1275bf1/mzaf_11787950441179259516.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_17",
            "name": "Darshan Raval",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-jaspreet-armaan-23",
        "blend_id": "blend-jaspreet-armaan",
        "song_id": "song-763",
        "source": "user_b",
        "score": 87,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-763",
          "title": "Mujhe Peene Do",
          "artist_id": "artist-art_17",
          "album_name": "Mujhe Peene Do - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c1/b7/6e/c1b76e4e-5d92-ac2f-5868-0b1e4b50b117/3616409907672.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a1/50/71/a15071c3-03b9-0b00-0b93-b667ab48b60f/mzaf_16731961067142161598.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_17",
            "name": "Darshan Raval",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-jaspreet-armaan-24",
        "blend_id": "blend-jaspreet-armaan",
        "song_id": "song-764",
        "source": "user_b",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-764",
          "title": "Soni Soni (From \"Ishq Vishk Rebound\")",
          "artist_id": "artist-art_17",
          "album_name": "Ishq Vishk Rebound (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/6d/c8/c0/6dc8c08d-597f-db24-f0e7-69ab0cd97c84/8901854101658.jpg/400x400bb.jpg",
          "release_year": 2024,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0a/62/3f/0a623fde-6754-bc36-f0ee-455a98fe95ce/mzaf_5739671672595768646.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_17",
            "name": "Darshan Raval",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-jaspreet-armaan-25",
        "blend_id": "blend-jaspreet-armaan",
        "song_id": "song-765",
        "source": "user_b",
        "score": 82,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-765",
          "title": "Needa Padadhani",
          "artist_id": "artist-art_17",
          "album_name": "Jersey (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/92/79/d0/9279d067-bb03-ec01-cd1d-e02feb37000d/8718857677994.png/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/c0/e5/d5/c0e5d586-3c8e-c577-6259-d630a18e8d9c/mzaf_14778315350389139304.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_17",
            "name": "Darshan Raval",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-jaspreet-armaan-26",
        "blend_id": "blend-jaspreet-armaan",
        "song_id": "song-766",
        "source": "user_b",
        "score": 84,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-766",
          "title": "Ek Ladki Ko Dekha Toh Aisa Laga",
          "artist_id": "artist-art_17",
          "album_name": "Ek Ladki Ko Dekha Toh Aisa Laga (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/e6/66/c8/e666c85d-adfc-cb03-73e5-cac6bb60bff8/193483453309.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ef/63/91/ef639175-8184-553b-bef0-882cde59bf9b/mzaf_9237708356796625992.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_17",
            "name": "Darshan Raval",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-jaspreet-armaan-27",
        "blend_id": "blend-jaspreet-armaan",
        "song_id": "song-767",
        "source": "user_b",
        "score": 87,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-767",
          "title": "Mahiye Jinna Sohna",
          "artist_id": "artist-art_17",
          "album_name": "Dard",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/99/e5/8f/99e58f0f-c2f9-f8f7-66d3-e4730b953a37/5054197772504.jpg/400x400bb.jpg",
          "release_year": 2023,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/85/ec/ec/85ecec15-a74f-1a3e-4bda-57d6caef96f7/mzaf_104267518038267658.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_17",
            "name": "Darshan Raval",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-jaspreet-armaan-28",
        "blend_id": "blend-jaspreet-armaan",
        "song_id": "song-768",
        "source": "user_b",
        "score": 84,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-768",
          "title": "Mehrama (From \"Love Aaj Kal\")",
          "artist_id": "artist-art_17",
          "album_name": "Mehrama (From \"Love Aaj Kal\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/de/79/5b/de795b04-88b9-7c1a-1485-7cc19303d740/886448292807.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5b/01/9e/5b019ef6-a8a1-19ce-74f2-4d1dcbbae28d/mzaf_6927244483415872043.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_17",
            "name": "Darshan Raval",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/22/e0/8822e0e9-f1a1-abba-f024-c9c7c4851477/8909024120546.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      }
    ]
  },
  {
    "id": "blend-reyansh-avani",
    "userA": {
      "id": "user-reyansh",
      "name": "Reyansh Singhania",
      "username": "reyansh_s",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Reyansh",
      "bio": "2 AM study beats & chillhop instrumentals.",
      "genres": [
        "Lo-Fi",
        "Chill",
        "Acoustic"
      ],
      "score": 88,
      "status": "Listening to Lofi Study Beats"
    },
    "userB": {
      "id": "user-avani",
      "name": "Avani Desai",
      "username": "avani_d",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Avani",
      "bio": "Rainy window vibes & acoustic piano tunes.",
      "genres": [
        "Lo-Fi",
        "Indie",
        "Acoustic"
      ],
      "score": 88,
      "status": "Listening to Baarishein Lofi"
    },
    "name": "Reyansh & Avani: Late Night Lo-Fi & Rainy Window Chills",
    "description": "Chillhop beats, rainy window atmosphere, gentle piano keys, and cozy lo-fi vibes.",
    "code": "BLEND-RA88",
    "score": 88,
    "cover": "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=600",
    "tags": [
      "Lo-Fi",
      "Chillhop",
      "Rainy Day"
    ],
    "songs": [
      {
        "id": "bs-blend-reyansh-avani-1",
        "blend_id": "blend-reyansh-avani",
        "song_id": "song-778",
        "source": "both_like",
        "score": 99,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-778",
          "title": "Humnava Mere",
          "artist_id": "artist-art_18",
          "album_name": "Humnava Mere - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d8/5e/c3/d85ec3f3-450b-6a9b-7ea1-9345538922d7/mzaf_734647189651103547.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-reyansh-avani-2",
        "blend_id": "blend-reyansh-avani",
        "song_id": "song-779",
        "source": "both_like",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-779",
          "title": "Barbaad",
          "artist_id": "artist-art_18",
          "album_name": "Saiyaara (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c6/6a/a3/c66aa366-4522-14b8-c629-7cfee5422fc0/Saiyaara_Album_Cover.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f2/4a/6f/f24a6f6b-a979-f764-8637-285a168e6fe7/mzaf_14662801862387515821.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-reyansh-avani-3",
        "blend_id": "blend-reyansh-avani",
        "song_id": "song-780",
        "source": "both_like",
        "score": 96,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-780",
          "title": "Lut Gaye (feat. Emraan Hashmi)",
          "artist_id": "artist-art_18",
          "album_name": "Lut Gaye (feat. Emraan Hashmi) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/ce/43/71/ce437176-4d13-f380-e991-2492a2e63dc8/8903431805706_cover.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/00/68/e6/0068e67b-cdb8-2d91-8b4b-95a44a014964/mzaf_9566492396252024088.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-reyansh-avani-4",
        "blend_id": "blend-reyansh-avani",
        "song_id": "song-781",
        "source": "both_like",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-781",
          "title": "Tujhe Kitna Chahein Aur (Film Version)",
          "artist_id": "artist-art_18",
          "album_name": "Kabir Singh (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/f6/70/84/f6708434-0123-ff36-0ac3-7401e8cf0f94/8902894360807_cover.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0c/c0/8d/0cc08d3f-baae-407c-680a-52116c13ae22/mzaf_1940138062482990327.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-reyansh-avani-5",
        "blend_id": "blend-reyansh-avani",
        "song_id": "song-782",
        "source": "both_like",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-782",
          "title": "Tum Hi Aana (From \"Marjaavaan\")",
          "artist_id": "artist-art_18",
          "album_name": "Tum Hi Aana (From \"Marjaavaan\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/17/68/79/17687955-0d5d-6c90-ef1a-4a956919fde1/8903431751287_cover.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/40/19/d7/4019d7b5-a9c3-aaec-4b38-86915a31a621/mzaf_979360779686421772.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-reyansh-avani-6",
        "blend_id": "blend-reyansh-avani",
        "song_id": "song-783",
        "source": "both_like",
        "score": 98,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-783",
          "title": "Raataan Lambiyan",
          "artist_id": "artist-art_18",
          "album_name": "Shershaah (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/61/65/ae/6165aee9-8bb9-0bd4-02b0-5d0f1e6257a3/886449510238.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/99/0c/38/990c381b-0530-8c0d-87a9-18b050b97f0a/mzaf_10418866714500530894.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-reyansh-avani-7",
        "blend_id": "blend-reyansh-avani",
        "song_id": "song-784",
        "source": "both_like",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-784",
          "title": "Dil Galti Kar Baitha Hai (feat. Mouni Roy)",
          "artist_id": "artist-art_18",
          "album_name": "Dil Galti Kar Baitha Hai (feat. Mouni Roy) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/5f/a4/ab/5fa4abad-4e62-b798-cf1c-412e741f369b/8903431828279_cover.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/db/11/db/db11dbb2-7db4-73e7-1fca-888d92897241/mzaf_10744435469838866742.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-reyansh-avani-8",
        "blend_id": "blend-reyansh-avani",
        "song_id": "song-785",
        "source": "both_like",
        "score": 99,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-785",
          "title": "Meri Zindagi Hai Tu (From \"Satyameva Jayate 2\")",
          "artist_id": "artist-art_18",
          "album_name": "Meri Zindagi Hai Tu (From \"Satyameva Jayate 2\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/70/46/55/70465530-8777-a3cf-407d-c76d2e23a5ed/8903431852731_cover.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/27/46/bc/2746bcd6-ed27-0274-cb2c-183a63b6be44/mzaf_16714521748151188439.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-reyansh-avani-9",
        "blend_id": "blend-reyansh-avani",
        "song_id": "song-786",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-786",
          "title": "Akh Lad Jaave (From \"Loveyatri - A Journey of Love\")",
          "artist_id": "artist-art_18",
          "album_name": "Bollywood Best Party Songs 2018",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/38/b1/a7/38b1a736-8619-4d37-2c77-36588be2dc0a/8903431699862_cover.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/56/7a/fe/567afeb2-6741-5ccb-0205-7b55bf70bad2/mzaf_15288158040638001851.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-reyansh-avani-10",
        "blend_id": "blend-reyansh-avani",
        "song_id": "song-787",
        "source": "both_like",
        "score": 98,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-787",
          "title": "Manike (From \"Thank God\")",
          "artist_id": "artist-art_18",
          "album_name": "Manike (From \"Thank God\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/f3/51/53/f351531e-921d-f874-ad69-698040d6efe3/8903431896933_cover.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/25/19/a4/2519a44e-e9cf-48dc-9caf-a05b92fe28c7/mzaf_8884340860706509729.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-reyansh-avani-11",
        "blend_id": "blend-reyansh-avani",
        "song_id": "song-788",
        "source": "user_a",
        "score": 85,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-788",
          "title": "Tu Tu Hai Wahi",
          "artist_id": "artist-art_18",
          "album_name": "Tu Tu Hai Wahi - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/aa/be/eb/aabeebd1-be2f-2859-6a32-8de209169569/25UMGIM54068.rgb.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d1/81/63/d1816395-640e-7d1b-121a-b96df3add8c5/mzaf_17961192185863258323.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-reyansh-avani-12",
        "blend_id": "blend-reyansh-avani",
        "song_id": "song-789",
        "source": "user_a",
        "score": 84,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-789",
          "title": "Gazab Ka Hai Din (From \"Dil Juunglee\")",
          "artist_id": "artist-art_18",
          "album_name": "Gazab Ka Hai Din (From \"Dil Juunglee\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/6b/d2/ce/6bd2cec8-6819-9422-dd20-c790b4466ec3/8903431667496_cover.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5d/78/8b/5d788bd4-4128-9b7b-53ff-87ed711ac0f8/mzaf_10831413611820058420.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-reyansh-avani-13",
        "blend_id": "blend-reyansh-avani",
        "song_id": "song-790",
        "source": "user_a",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-790",
          "title": "Raataan Lambiyan (From \"Shershaah\")",
          "artist_id": "artist-art_18",
          "album_name": "Raataan Lambiyan (From \"Shershaah\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/c3/df/e7/c3dfe71e-d532-458e-9c1c-32d40f8d9123/886449472222.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ff/7a/7a/ff7a7a63-9947-cefa-e269-ad9602fb1ca3/mzaf_14039909875904828823.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-reyansh-avani-14",
        "blend_id": "blend-reyansh-avani",
        "song_id": "song-791",
        "source": "user_a",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-791",
          "title": "Aakhri Ishq",
          "artist_id": "artist-art_18",
          "album_name": "Dhurandhar The Revenge (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/dc/dc/a4/dcdca4bf-0e75-d88b-d211-c8c3eca5bfb9/8903431190581_cover.jpg/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/61/29/d5/6129d5de-abaf-eb07-b774-5b7a595bcd22/mzaf_11463484514608747036.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-reyansh-avani-15",
        "blend_id": "blend-reyansh-avani",
        "song_id": "song-792",
        "source": "user_a",
        "score": 82,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-792",
          "title": "Kaabil Hoon",
          "artist_id": "artist-art_18",
          "album_name": "Kaabil (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music111/v4/dc/1f/ce/dc1fcec6-f100-103e-bc6f-125ce64d5a16/8903431632548_cover.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/ec/18/0c/ec180c82-d702-622e-770d-b8edb47b4e85/mzaf_683812943324700547.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-reyansh-avani-16",
        "blend_id": "blend-reyansh-avani",
        "song_id": "song-793",
        "source": "user_a",
        "score": 84,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-793",
          "title": "Meri Aashiqui",
          "artist_id": "artist-art_18",
          "album_name": "Meri Aashiqui - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/12/c6/c9/12c6c991-80f6-105f-d5ac-1999ee5945f5/8903431776952_cover.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/1a/3e/c6/1a3ec642-4243-4319-f424-3084e7fc9bbb/mzaf_8823478079502460346.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-reyansh-avani-17",
        "blend_id": "blend-reyansh-avani",
        "song_id": "song-794",
        "source": "user_a",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-794",
          "title": "Nayan",
          "artist_id": "artist-art_18",
          "album_name": "Nayan - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/3e/0d/10/3e0d103f-498b-de10-4b44-4279ff435137/8903431796769_cover.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/f0/c9/f3/f0c9f31b-5b37-3629-0e93-59e05ef04f36/mzaf_1864021807022458108.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-reyansh-avani-18",
        "blend_id": "blend-reyansh-avani",
        "song_id": "song-795",
        "source": "user_a",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-795",
          "title": "Shri Krishna Govind Hare Murari",
          "artist_id": "artist-art_18",
          "album_name": "Shri Krishna Govind Hare Murari - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/5c/8c/f8/5c8cf818-1c64-fcda-133e-9eda875d3a94/8903431782021_cover.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/b3/0d/d1/b30dd1fa-6b3f-5ffb-c19e-39fc6275c5ce/mzaf_810935247506786245.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-reyansh-avani-19",
        "blend_id": "blend-reyansh-avani",
        "song_id": "song-796",
        "source": "user_a",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-796",
          "title": "Lo Safar",
          "artist_id": "artist-art_18",
          "album_name": "Baaghi 2 (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/fe/db/41/fedb4176-d5c2-4908-154b-71484cfca645/8902894360203_cover.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/69/ac/d0/69acd079-d59f-8962-5c6d-c32938660a09/mzaf_13731088546159735608.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-reyansh-avani-20",
        "blend_id": "blend-reyansh-avani",
        "song_id": "song-797",
        "source": "user_b",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-797",
          "title": "Telusaa Telusaa",
          "artist_id": "artist-art_18",
          "album_name": "Sarrainodu (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/54/44/92/544492c4-8588-96a7-8adb-a45e0403c0e5/8903431616685_cover.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/e6/35/16/e63516b2-f326-8bb3-c1d0-8edac4bf50cf/mzaf_16955893839904360258.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-reyansh-avani-21",
        "blend_id": "blend-reyansh-avani",
        "song_id": "song-798",
        "source": "user_b",
        "score": 84,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-798",
          "title": "Kinna Sona (From \"Marjaavaan\")",
          "artist_id": "artist-art_18",
          "album_name": "Kinna Sona (From \"Marjaavaan\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/97/6c/a1/976ca17c-a213-1a2c-1117-9e20a3724311/8903431756268_cover.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/44/31/88/44318823-8059-d6da-8faa-3866e27ef5ae/mzaf_10464651023879871840.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-reyansh-avani-22",
        "blend_id": "blend-reyansh-avani",
        "song_id": "song-799",
        "source": "user_b",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-799",
          "title": "Bawara Mann",
          "artist_id": "artist-art_18",
          "album_name": "Jolly LLB 2 (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music111/v4/e3/73/05/e3730555-ca93-b050-cfbf-6d6722212c18/8902894358736_cover.jpg/400x400bb.jpg",
          "release_year": 2017,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/ca/9f/bd/ca9fbdac-edca-2bb8-4aa4-ffb69f3a5a87/mzaf_6174037129134601194.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-reyansh-avani-23",
        "blend_id": "blend-reyansh-avani",
        "song_id": "song-800",
        "source": "user_b",
        "score": 85,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-800",
          "title": "Mere Ghar Ram Aaye Hain",
          "artist_id": "artist-art_18",
          "album_name": "Mere Ghar Ram Aaye Hain - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/e5/f8/ea/e5f8eaf4-1855-01fd-5287-938405d82672/8903431906946_cover.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview112/v4/42/47/aa/4247aa07-4149-de47-c232-ee5aaef58d21/mzaf_17084274322794199128.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-reyansh-avani-24",
        "blend_id": "blend-reyansh-avani",
        "song_id": "song-801",
        "source": "user_b",
        "score": 87,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-801",
          "title": "Zindagi Kuch Toh Bata (Reprise)",
          "artist_id": "artist-art_18",
          "album_name": "Bajrangi Bhaijaan (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/93/06/e6/9306e63e-5dc3-1b60-3488-1332bbfacfd7/8902894357128_cover.jpg/400x400bb.jpg",
          "release_year": 2015,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/4f/e9/28/4fe92898-0aee-01e1-5c91-75e40b475cbd/mzaf_11912084479994268033.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-reyansh-avani-25",
        "blend_id": "blend-reyansh-avani",
        "song_id": "song-802",
        "source": "user_b",
        "score": 82,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-802",
          "title": "Ik Tu Hai ❤️",
          "artist_id": "artist-art_18",
          "album_name": "Attack (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/74/c3/a4/74c3a474-24a6-59fd-2a09-7a8c7c7560e7/840214432781.png/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/d4/66/aa/d466aae4-f911-7e27-7367-4565ea17a6ee/mzaf_2139676456156460131.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-reyansh-avani-26",
        "blend_id": "blend-reyansh-avani",
        "song_id": "song-803",
        "source": "user_b",
        "score": 81,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-803",
          "title": "Rabba Janda (From \"Mission Majnu\")",
          "artist_id": "artist-art_18",
          "album_name": "Rabba Janda (From \"Mission Majnu\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/dc/fa/bd/dcfabdc5-a4c1-2b39-bdd0-02cc778d1e5b/840214465437.png/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview123/v4/d8/aa/04/d8aa04fa-fd98-7ea5-eb01-215f9cce454a/mzaf_7453912816123212792.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-reyansh-avani-27",
        "blend_id": "blend-reyansh-avani",
        "song_id": "song-804",
        "source": "user_b",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-804",
          "title": "Kisi Se Pyar Ho Jaye",
          "artist_id": "artist-art_18",
          "album_name": "Kaabil (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music111/v4/dc/1f/ce/dc1fcec6-f100-103e-bc6f-125ce64d5a16/8903431632548_cover.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/74/6c/da/746cda13-336b-e93b-3376-0692c1640c8e/mzaf_8817998730847596657.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-reyansh-avani-28",
        "blend_id": "blend-reyansh-avani",
        "song_id": "song-805",
        "source": "user_b",
        "score": 81,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-805",
          "title": "Tum Hi Aana",
          "artist_id": "artist-art_18",
          "album_name": "Marjaavaan (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/a4/03/e0/a403e0ae-5d74-425c-5ee2-9772fcbd49a0/8902894360951_cover.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/ac/8e/d0/ac8ed044-05a6-adf1-5297-2fe00ff268c9/mzaf_1216006791821142539.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.918Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      }
    ]
  },
  {
    "id": "blend-yash-bhavna",
    "userA": {
      "id": "user-yash",
      "name": "Yash Mehra",
      "username": "yash_m",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Yash",
      "bio": "Kishore Kumar & RD Burman enthusiast.",
      "genres": [
        "Retro",
        "Bollywood",
        "Classic"
      ],
      "score": 95,
      "status": "Playing Mere Sapnon Ki Rani"
    },
    "userB": {
      "id": "user-bhavna",
      "name": "Bhavna Bhatia",
      "username": "bhavna_b",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Bhavna",
      "bio": "Lata Mangeshkar & Mohammad Rafi vintage vinyl.",
      "genres": [
        "Retro",
        "Bollywood",
        "Classic"
      ],
      "score": 95,
      "status": "Listening to Lag Jaa Gale"
    },
    "name": "Yash & Bhavna: Evergreen Retro Bollywood Golden Era",
    "description": "Immortal golden hits of Kishore Kumar, Lata Mangeshkar, RD Burman, and Rafi.",
    "code": "BLEND-YB95",
    "score": 95,
    "cover": "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600",
    "tags": [
      "Golden Era",
      "Retro",
      "Kishore Kumar",
      "Lata"
    ],
    "songs": [
      {
        "id": "bs-blend-yash-bhavna-1",
        "blend_id": "blend-yash-bhavna",
        "song_id": "song-815",
        "source": "both_like",
        "score": 96,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-815",
          "title": "Bewafa Tera Masoom Chehra",
          "artist_id": "artist-art_18",
          "album_name": "Bewafa Tera Masoom Chehra - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/5f/d9/91/5fd9915e-a853-ee76-d982-42f2a3abc960/8903431794383_cover.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/fe/4c/28/fe4c289a-a81d-72d7-70db-aa0bc16f69f4/mzaf_10370186201303972189.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-yash-bhavna-2",
        "blend_id": "blend-yash-bhavna",
        "song_id": "song-816",
        "source": "both_like",
        "score": 99,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-816",
          "title": "Akh Lad Jaave (From \"Loveyatri - A Journey of Love\")",
          "artist_id": "artist-art_18",
          "album_name": "Blockbuster Love Tracks",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/f6/ad/50/f6ad503a-18d9-6d22-81aa-a5649e79c603/8903431776297_cover.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/9d/f1/7f/9df17f40-e022-8c57-d284-35175e46c95e/mzaf_4209909216004258077.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-yash-bhavna-3",
        "blend_id": "blend-yash-bhavna",
        "song_id": "song-817",
        "source": "both_like",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-817",
          "title": "Raataan Lambiyan",
          "artist_id": "artist-art_18",
          "album_name": "Shershaah (Original Motion Picture Soundtrack) [Deluxe Edition]",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/6f/4b/5e/6f4b5e92-8c44-6245-83ec-3155c9fb21c5/196872281132.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/be/91/b1/be91b19f-bb47-9a02-f139-45b454169389/mzaf_5217849389347990670.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-yash-bhavna-4",
        "blend_id": "blend-yash-bhavna",
        "song_id": "song-818",
        "source": "both_like",
        "score": 99,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-818",
          "title": "Meherbani (feat. Jubin Nautiyal)",
          "artist_id": "artist-art_18",
          "album_name": "The Shaukeens (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/20/4e/6d/204e6dee-b958-ac17-eebf-45fbc6007289/840780181267.png/400x400bb.jpg",
          "release_year": 2014,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/18/19/5e/18195eb3-2eb0-be04-1351-b628021949ac/mzaf_6433422634147644741.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-yash-bhavna-5",
        "blend_id": "blend-yash-bhavna",
        "song_id": "song-819",
        "source": "both_like",
        "score": 97,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-819",
          "title": "Chitthi",
          "artist_id": "artist-art_18",
          "album_name": "Chitthi - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/4f/29/fb/4f29fb3d-beb8-ca66-764b-5101be852afc/8903431714145_cover.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/5a/9a/ed/5a9aedd2-8433-1bf7-e246-facd9ed4ecb0/mzaf_7722218626246371661.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-yash-bhavna-6",
        "blend_id": "blend-yash-bhavna",
        "song_id": "song-820",
        "source": "both_like",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-820",
          "title": "Lut Gaye (feat. Emraan Hashmi)",
          "artist_id": "artist-art_18",
          "album_name": "Mumbai Saga (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/49/89/3b/49893bb2-b5e5-c196-db99-9e170f034f89/8902894361286_cover.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview124/v4/77/a7/37/77a73782-770f-3118-a80f-3179a8532787/mzaf_2137760754463746426.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-yash-bhavna-7",
        "blend_id": "blend-yash-bhavna",
        "song_id": "song-821",
        "source": "both_like",
        "score": 99,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-821",
          "title": "Raataan Lambiyan",
          "artist_id": "artist-art_18",
          "album_name": "Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Video125/v4/02/23/50/0223508f-b00c-7680-b4aa-a3c841b5931f/8864494724510101.jpg/400x400bb.jpg",
          "release_year": 2021,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://video-ssl.itunes.apple.com/itunes-assets/Video115/v4/20/8c/a0/208ca07c-45f4-71da-efbf-3ce464ba3d74/mzvf_17744779996933047658.1920w.h264lc.U.p.m4v",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-yash-bhavna-8",
        "blend_id": "blend-yash-bhavna",
        "song_id": "song-822",
        "source": "both_like",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-822",
          "title": "The Humma Song (From \"OK Jaanu\")",
          "artist_id": "artist-art_18",
          "album_name": "Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Video116/v4/e3/05/75/e3057550-108d-f2d4-497e-ceb21e696954/dj.vfzrnlfh.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://video-ssl.itunes.apple.com/itunes-assets/Video126/v4/9c/dd/27/9cdd272b-440e-ed63-ec06-e8f770459a2c/mzvf_1171436283308051221.1920w.h264lc.U.p.m4v",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_18",
            "name": "Jubin Nautiyal",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9d/2b/48/9d2b48bb-fcba-913f-9e6b-f23e31a2c44a/8903431677259_cover.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-yash-bhavna-9",
        "blend_id": "blend-yash-bhavna",
        "song_id": "song-823",
        "source": "both_like",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-823",
          "title": "Dilbar (From \"Satyameva Jayate\")",
          "artist_id": "artist-art_19",
          "album_name": "Dilbar (From \"Satyameva Jayate\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/c2/84/60/c2846078-ade8-6e45-318e-2119a4677600/8903431680068_cover.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/3a/b2/07/3ab2077f-971a-5c6d-4cf4-b3d944d4e437/mzaf_9935112193999647026.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_19",
            "name": "Neha Kakkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-yash-bhavna-10",
        "blend_id": "blend-yash-bhavna",
        "song_id": "song-824",
        "source": "both_like",
        "score": 99,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-824",
          "title": "Yaad Piya Ki Aane Lagi",
          "artist_id": "artist-art_19",
          "album_name": "Yaad Piya Ki Aane Lagi - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/31/30/f4/3130f43c-d6c3-ce04-43ae-6a0da1c0f8b8/8903431757517_cover.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/8b/6b/6b/8b6b6b90-ef67-f708-751e-25237ea089af/mzaf_10520116231247212251.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_19",
            "name": "Neha Kakkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-yash-bhavna-11",
        "blend_id": "blend-yash-bhavna",
        "song_id": "song-825",
        "source": "user_a",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-825",
          "title": "Morni Banke",
          "artist_id": "artist-art_19",
          "album_name": "Badhaai Ho (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/4c/a2/fa/4ca2fa52-4aff-9a11-cdf4-4c71e6429eff/8902894360494_cover.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/41/08/f7/4108f738-5d75-ff53-1dcc-e66a858bd6df/mzaf_11800009458843134496.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_19",
            "name": "Neha Kakkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-yash-bhavna-12",
        "blend_id": "blend-yash-bhavna",
        "song_id": "song-826",
        "source": "user_a",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-826",
          "title": "O Saki Saki",
          "artist_id": "artist-art_19",
          "album_name": "Batla House (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/66/ab/99/66ab99d8-ba5b-1d1c-2029-6920d911e9ed/8902894360906_cover.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/54/1f/4c/541f4c11-8f3a-d751-811b-f43f00caa275/mzaf_10021337498860837641.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_19",
            "name": "Neha Kakkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-yash-bhavna-13",
        "blend_id": "blend-yash-bhavna",
        "song_id": "song-827",
        "source": "user_a",
        "score": 85,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-827",
          "title": "Aankh Marey",
          "artist_id": "artist-art_19",
          "album_name": "Simmba (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/99/4c/e2/994ce25e-0fe1-1287-972d-7ab5f09e55e1/8902894360616_cover.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/91/a0/7a/91a07a10-8b2d-d802-42a8-f650d9981a89/mzaf_10735478748640447377.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_19",
            "name": "Neha Kakkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-yash-bhavna-14",
        "blend_id": "blend-yash-bhavna",
        "song_id": "song-828",
        "source": "user_a",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-828",
          "title": "Gal Ban Gayi",
          "artist_id": "artist-art_19",
          "album_name": "Gal Ban Gayi - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/b9/91/e3/b991e35a-6564-cce1-6822-8ea263845c98/8903431621900_cover.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/43/28/50/43285065-7a88-1243-5cf2-2090b701888f/mzaf_17872235992913346595.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_19",
            "name": "Neha Kakkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-yash-bhavna-15",
        "blend_id": "blend-yash-bhavna",
        "song_id": "song-829",
        "source": "user_a",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-829",
          "title": "Badri Ki Dulhania (Title Track)",
          "artist_id": "artist-art_19",
          "album_name": "Badrinath Ki Dulhania (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/7c/6e/e7/7c6ee7c8-c1f3-e40f-1ec7-7ff96d0776f8/8902894358804_cover.jpg/400x400bb.jpg",
          "release_year": 2017,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/1a/b4/48/1ab448a5-fff5-8865-d48f-e765f4c03368/mzaf_941812621715835474.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_19",
            "name": "Neha Kakkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-yash-bhavna-16",
        "blend_id": "blend-yash-bhavna",
        "song_id": "song-830",
        "source": "user_a",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-830",
          "title": "Main Tera Boyfriend",
          "artist_id": "artist-art_19",
          "album_name": "Raabta (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/9b/83/b4/9b83b42b-0716-95cf-60f3-701ec9464ada/8902894359023_cover.jpg/400x400bb.jpg",
          "release_year": 2017,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ed/b1/c7/edb1c7ce-fb78-2d44-de5b-8dc8d9c37c78/mzaf_13333900350647505230.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_19",
            "name": "Neha Kakkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-yash-bhavna-17",
        "blend_id": "blend-yash-bhavna",
        "song_id": "song-831",
        "source": "user_a",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-831",
          "title": "Dil Ko Karaar Aaya (From \"Sukoon\")",
          "artist_id": "artist-art_19",
          "album_name": "Dil Ko Karaar Aaya (From \"Sukoon\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/0f/ba/7a/0fba7afe-3209-bf16-8e58-7385f9edd4b7/3616407675290_Cover.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Bollywood",
          "mood": "Romantic",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/71/44/d7/7144d73b-8adf-8c3f-6569-0be4cdaea2ec/mzaf_6701275063881530022.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_19",
            "name": "Neha Kakkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-yash-bhavna-18",
        "blend_id": "blend-yash-bhavna",
        "song_id": "song-832",
        "source": "user_a",
        "score": 82,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-832",
          "title": "Aa To Sahi",
          "artist_id": "artist-art_19",
          "album_name": "Judwaa 2 (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/98/9c/2c/989c2ca7-bb09-ff37-4ec9-31cab71b20c2/8902894359825_cover.jpg/400x400bb.jpg",
          "release_year": 2017,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/6d/89/be/6d89bef7-a8a2-054a-ee15-27dff2f0bd38/mzaf_17124268492277597338.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_19",
            "name": "Neha Kakkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-yash-bhavna-19",
        "blend_id": "blend-yash-bhavna",
        "song_id": "song-833",
        "source": "user_a",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-833",
          "title": "Coca Cola",
          "artist_id": "artist-art_19",
          "album_name": "Luka Chuppi (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/2a/82/33/2a823318-956a-a6f2-7ef8-588defb7baf1/8902894360685_cover.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8d/60/a3/8d60a3a6-276d-14cc-20e4-8c636e4a8187/mzaf_14733574712882193336.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_19",
            "name": "Neha Kakkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-yash-bhavna-20",
        "blend_id": "blend-yash-bhavna",
        "song_id": "song-834",
        "source": "user_b",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-834",
          "title": "Dheeme Dheeme (From \"Pati Patni Aur Woh\")",
          "artist_id": "artist-art_19",
          "album_name": "Dheeme Dheeme (From \"Pati Patni Aur Woh\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/43/d0/bd/43d0bd2f-bdfe-4c5c-ad85-465cbdeb44f9/8903431756534_cover.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/49/c9/d9/49c9d9ad-a2e7-adf1-d439-df6a7ef453e1/mzaf_11019704884505797309.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_19",
            "name": "Neha Kakkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-yash-bhavna-21",
        "blend_id": "blend-yash-bhavna",
        "song_id": "song-835",
        "source": "user_b",
        "score": 82,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-835",
          "title": "The Hook up Song",
          "artist_id": "artist-art_19",
          "album_name": "Student of the Year 2 (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/b2/9f/45/b29f4582-a1a2-ec02-ee7d-21bef3346547/8718857677529.png/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/c2/84/5d/c2845d1e-7fef-2a30-7d51-229b3221dbd5/mzaf_10582649292175620295.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_19",
            "name": "Neha Kakkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-yash-bhavna-22",
        "blend_id": "blend-yash-bhavna",
        "song_id": "song-836",
        "source": "user_b",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-836",
          "title": "Mera Wala Dance",
          "artist_id": "artist-art_19",
          "album_name": "Simmba (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/99/4c/e2/994ce25e-0fe1-1287-972d-7ab5f09e55e1/8902894360616_cover.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/50/26/2d/50262dbd-4696-7fa7-75e3-249f8d592434/mzaf_2374540445666584731.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_19",
            "name": "Neha Kakkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-yash-bhavna-23",
        "blend_id": "blend-yash-bhavna",
        "song_id": "song-837",
        "source": "user_b",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-837",
          "title": "Nikle Currant",
          "artist_id": "artist-art_19",
          "album_name": "Nikle Currant - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/39/3f/f4/393ff4b0-a99a-6ace-12f3-9d1116e224dc/8903431696373_cover.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/a6/e1/c3/a6e1c318-b724-fe71-3259-3566566e27b7/mzaf_5371603064643121480.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_19",
            "name": "Neha Kakkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-yash-bhavna-24",
        "blend_id": "blend-yash-bhavna",
        "song_id": "song-838",
        "source": "user_b",
        "score": 92,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-838",
          "title": "Maahi Ve",
          "artist_id": "artist-art_19",
          "album_name": "Wajah Tum Ho (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/6a/c6/97/6ac69763-6aa4-76d5-3204-740ace15d204/8902894358590_cover.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/94/b5/ae/94b5ae39-f93a-91cd-c51e-b4f21e2f2d76/mzaf_14478728486468506637.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_19",
            "name": "Neha Kakkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-yash-bhavna-25",
        "blend_id": "blend-yash-bhavna",
        "song_id": "song-839",
        "source": "user_b",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-839",
          "title": "Chalti Hai Kya 9 Se 12",
          "artist_id": "artist-art_19",
          "album_name": "Judwaa 2 (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/98/9c/2c/989c2ca7-bb09-ff37-4ec9-31cab71b20c2/8902894359825_cover.jpg/400x400bb.jpg",
          "release_year": 2017,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/f8/a1/8c/f8a18c1b-e60e-5ce1-0074-76f8fbbfa885/mzaf_11514812344159951185.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_19",
            "name": "Neha Kakkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-yash-bhavna-26",
        "blend_id": "blend-yash-bhavna",
        "song_id": "song-840",
        "source": "user_b",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-840",
          "title": "Tu Hi Yaar Mera (From \"Pati Patni Aur Woh\")",
          "artist_id": "artist-art_19",
          "album_name": "Tu Hi Yaar Mera (From \"Pati Patni Aur Woh\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/28/ce/25/28ce250e-245a-123e-387b-9f3425feb713/8903431760258_cover.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/66/65/9b/66659b22-ce22-6ffe-33ad-34edf841f436/mzaf_4566399322249590058.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_19",
            "name": "Neha Kakkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-yash-bhavna-27",
        "blend_id": "blend-yash-bhavna",
        "song_id": "song-841",
        "source": "user_b",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-841",
          "title": "Oonchi Hai Building 2.0",
          "artist_id": "artist-art_19",
          "album_name": "Judwaa 2 (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/98/9c/2c/989c2ca7-bb09-ff37-4ec9-31cab71b20c2/8902894359825_cover.jpg/400x400bb.jpg",
          "release_year": 2017,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/8d/9f/2d/8d9f2d08-8fa8-7543-f490-0fbfdbe0a019/mzaf_2552163857619954837.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_19",
            "name": "Neha Kakkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-yash-bhavna-28",
        "blend_id": "blend-yash-bhavna",
        "song_id": "song-842",
        "source": "user_b",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-842",
          "title": "Ek Toh Kum Zindagani (From \"Marjaavaan\")",
          "artist_id": "artist-art_19",
          "album_name": "Ek Toh Kum Zindagani (From \"Marjaavaan\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/a4/2f/63/a42f63c3-a682-8ee8-b43c-f8934076fdcd/8903431753366_cover.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/9e/6a/58/9e6a5843-a2b9-4af2-5268-d2b0ea03bb0f/mzaf_1532183678214720545.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_19",
            "name": "Neha Kakkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      }
    ]
  },
  {
    "id": "blend-tanishq-pallavi",
    "userA": {
      "id": "user-tanishq",
      "name": "Tanishq Chawla",
      "username": "tanishq_c",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Tanishq",
      "bio": "Coffee house acoustic jams and fingerstyle.",
      "genres": [
        "Acoustic",
        "Indie",
        "Folk"
      ],
      "score": 92,
      "status": "Playing Gul"
    },
    "userB": {
      "id": "user-pallavi",
      "name": "Pallavi Deshmukh",
      "username": "pallavi_d",
      "avatar": "https://api.dicebear.com/7.x/adventurer/svg?seed=Pallavi",
      "bio": "Warm melodies, acoustic chords & soothing vocals.",
      "genres": [
        "Acoustic",
        "Indie",
        "Bollywood"
      ],
      "score": 92,
      "status": "Listening to Riha"
    },
    "name": "Tanishq & Pallavi: Chai, Guitar & Rainy Day Acoustic",
    "description": "Acoustic strums, warm tea conversations, indie folk lyrics, and organic harmonies.",
    "code": "BLEND-TP92",
    "score": 92,
    "cover": "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600",
    "tags": [
      "Chai Vibe",
      "Acoustic",
      "Indie Folk"
    ],
    "songs": [
      {
        "id": "bs-blend-tanishq-pallavi-1",
        "blend_id": "blend-tanishq-pallavi",
        "song_id": "song-852",
        "source": "both_like",
        "score": 96,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-852",
          "title": "Gali Gali",
          "artist_id": "artist-art_19",
          "album_name": "KGF Chapter 1 (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/8b/9b/29/8b9b29ac-d04c-40b0-4029-30e140bab0b2/8902894360623_cover.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/5d/a3/64/5da364fa-7298-05a1-ad1e-db352d909e72/mzaf_4697475865886506160.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_19",
            "name": "Neha Kakkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-tanishq-pallavi-2",
        "blend_id": "blend-tanishq-pallavi",
        "song_id": "song-853",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-853",
          "title": "Aankh Marey (From \"Simmba\")",
          "artist_id": "artist-art_19",
          "album_name": "Party Songs Neha Kakkar",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/fa/da/f1/fadaf1cf-6de5-1ea8-3486-afe440d88189/8903431734693_cover.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Bollywood",
          "mood": "Chill",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/82/8f/b6/828fb66a-dbc9-75fd-99ac-286bc35fde6d/mzaf_3617775786324078157.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_19",
            "name": "Neha Kakkar",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/35/ee/8635eeea-d38e-1221-2ca6-aabcd481004f/8909024120539.png/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-tanishq-pallavi-3",
        "blend_id": "blend-tanishq-pallavi",
        "song_id": "song-854",
        "source": "both_like",
        "score": 94,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-854",
          "title": "Qatal",
          "artist_id": "artist-art_20",
          "album_name": "WITHOUT PREJUDICE",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/26/ac/3b/26ac3b10-0237-e46c-14af-b28abf60f0e1/5021732749444.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/39/46/20/394620fe-079b-fd0b-d975-4803e809ec4b/mzaf_7750478524536699195.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_20",
            "name": "Guru Randhawa",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/26/ac/3b/26ac3b10-0237-e46c-14af-b28abf60f0e1/5021732749444.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-tanishq-pallavi-4",
        "blend_id": "blend-tanishq-pallavi",
        "song_id": "song-855",
        "source": "both_like",
        "score": 95,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-855",
          "title": "Sirra",
          "artist_id": "artist-art_20",
          "album_name": "WITHOUT PREJUDICE",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/26/ac/3b/26ac3b10-0237-e46c-14af-b28abf60f0e1/5021732749444.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8f/01/9d/8f019d2d-c3b1-2110-e770-f756ba65af30/mzaf_8272177533147304530.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_20",
            "name": "Guru Randhawa",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/26/ac/3b/26ac3b10-0237-e46c-14af-b28abf60f0e1/5021732749444.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-tanishq-pallavi-5",
        "blend_id": "blend-tanishq-pallavi",
        "song_id": "song-856",
        "source": "both_like",
        "score": 98,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-856",
          "title": "Lahore",
          "artist_id": "artist-art_20",
          "album_name": "Lahore - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/87/c2/80/87c28084-a4a6-02d6-edd5-50dcdc169860/8903431660329_cover.jpg/400x400bb.jpg",
          "release_year": 2017,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/27/57/41/27574113-c5cb-3844-82ce-8cb229370ded/mzaf_1119495461199079805.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_20",
            "name": "Guru Randhawa",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/26/ac/3b/26ac3b10-0237-e46c-14af-b28abf60f0e1/5021732749444.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-tanishq-pallavi-6",
        "blend_id": "blend-tanishq-pallavi",
        "song_id": "song-857",
        "source": "both_like",
        "score": 99,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-857",
          "title": "PERFECT (From \"Sunny Sanskari Ki Tulsi Kumari\")",
          "artist_id": "artist-art_20",
          "album_name": "PERFECT (From \"Sunny Sanskari Ki Tulsi Kumari\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/3d/45/06/3d45063e-bf2c-8ca2-852c-2af27cb6d689/196873590486.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f0/b4/da/f0b4da42-62ce-347e-6a69-a5fe659f28a8/mzaf_3961743440768611565.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_20",
            "name": "Guru Randhawa",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/26/ac/3b/26ac3b10-0237-e46c-14af-b28abf60f0e1/5021732749444.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-tanishq-pallavi-7",
        "blend_id": "blend-tanishq-pallavi",
        "song_id": "song-858",
        "source": "both_like",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-858",
          "title": "AZUL",
          "artist_id": "artist-art_20",
          "album_name": "AZUL - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c6/64/ef/c664efc4-50b7-2a11-e93a-0a031c2ae361/5021732887825.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/12/b1/3b/12b13bc9-38c0-1db2-fc1f-e3e0f318fd75/mzaf_522569695789660833.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_20",
            "name": "Guru Randhawa",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/26/ac/3b/26ac3b10-0237-e46c-14af-b28abf60f0e1/5021732749444.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-tanishq-pallavi-8",
        "blend_id": "blend-tanishq-pallavi",
        "song_id": "song-859",
        "source": "both_like",
        "score": 98,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-859",
          "title": "FINE SHYT",
          "artist_id": "artist-art_20",
          "album_name": "FINE SHYT - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b4/e3/24/b4e32440-f738-62bd-dacc-5f758d8e90f5/1200214479725.jpg/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d8/6a/c2/d86ac24f-d3f9-2fc0-964b-2cb1518b79c2/mzaf_7244738655752466498.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_20",
            "name": "Guru Randhawa",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/26/ac/3b/26ac3b10-0237-e46c-14af-b28abf60f0e1/5021732749444.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-tanishq-pallavi-9",
        "blend_id": "blend-tanishq-pallavi",
        "song_id": "song-860",
        "source": "both_like",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-860",
          "title": "Patola",
          "artist_id": "artist-art_20",
          "album_name": "Patola - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/ed/53/6f/ed536f41-984e-71c9-1a96-31bc683d54dc/8903431606488_cover.jpg/400x400bb.jpg",
          "release_year": 2015,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/bf/f2/10/bff210c2-01a5-3265-d7c0-01a3aefa839b/mzaf_4035135527108503432.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_20",
            "name": "Guru Randhawa",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/26/ac/3b/26ac3b10-0237-e46c-14af-b28abf60f0e1/5021732749444.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-tanishq-pallavi-10",
        "blend_id": "blend-tanishq-pallavi",
        "song_id": "song-861",
        "source": "both_like",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-861",
          "title": "High Rated Gabru",
          "artist_id": "artist-art_20",
          "album_name": "High Rated Gabru - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/9c/d5/f4/9cd5f417-3477-0f42-c9ff-5da0314fe724/8903431647344_cover.jpg/400x400bb.jpg",
          "release_year": 2017,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d3/a0/fe/d3a0fe8d-1004-93bc-5746-363dd3284dc0/mzaf_14362248372762399838.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_20",
            "name": "Guru Randhawa",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/26/ac/3b/26ac3b10-0237-e46c-14af-b28abf60f0e1/5021732749444.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-tanishq-pallavi-11",
        "blend_id": "blend-tanishq-pallavi",
        "song_id": "song-862",
        "source": "user_a",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-862",
          "title": "Ban Ja Rani",
          "artist_id": "artist-art_20",
          "album_name": "Tumhari Sulu (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/e2/2a/3f/e22a3fde-7c17-6e9e-e2ab-dc1ab936b859/8902894359962_cover.jpg/400x400bb.jpg",
          "release_year": 2017,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a2/3b/03/a23b039b-52ca-3c50-4fe5-57ee9d99ca64/mzaf_8591780363383734964.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_20",
            "name": "Guru Randhawa",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/26/ac/3b/26ac3b10-0237-e46c-14af-b28abf60f0e1/5021732749444.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-tanishq-pallavi-12",
        "blend_id": "blend-tanishq-pallavi",
        "song_id": "song-863",
        "source": "user_a",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-863",
          "title": "Suit Suit (feat. Arjun)",
          "artist_id": "artist-art_20",
          "album_name": "Hindi Medium (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/bd/25/9a/bd259a04-aee2-9b60-0631-a7de4e3cfa4a/8902894358989_cover.jpg/400x400bb.jpg",
          "release_year": 2017,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/6b/4b/91/6b4b916f-8b37-860c-246a-435cb5f967a4/mzaf_11918019751746052614.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_20",
            "name": "Guru Randhawa",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/26/ac/3b/26ac3b10-0237-e46c-14af-b28abf60f0e1/5021732749444.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-tanishq-pallavi-13",
        "blend_id": "blend-tanishq-pallavi",
        "song_id": "song-864",
        "source": "user_a",
        "score": 88,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-864",
          "title": "Ishare Tere",
          "artist_id": "artist-art_20",
          "album_name": "Ishare Tere - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/6a/73/c2/6a73c257-113d-4b2b-6f80-a45d8d1b70f8/8903431682161_cover.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/88/86/73/8886737d-50a5-bc42-8a9d-94d6780a4263/mzaf_5141544720402721549.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_20",
            "name": "Guru Randhawa",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/26/ac/3b/26ac3b10-0237-e46c-14af-b28abf60f0e1/5021732749444.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-tanishq-pallavi-14",
        "blend_id": "blend-tanishq-pallavi",
        "song_id": "song-865",
        "source": "user_a",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-865",
          "title": "High Rated Gabru (From \"Nawabzaade\")",
          "artist_id": "artist-art_20",
          "album_name": "Bollywood Best Party Songs 2018",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/38/b1/a7/38b1a736-8619-4d37-2c77-36588be2dc0a/8903431699862_cover.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/c7/b4/57/c7b457e5-9532-3d9a-17eb-dd6922a45934/mzaf_2711423332233792711.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_20",
            "name": "Guru Randhawa",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/26/ac/3b/26ac3b10-0237-e46c-14af-b28abf60f0e1/5021732749444.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-tanishq-pallavi-15",
        "blend_id": "blend-tanishq-pallavi",
        "song_id": "song-866",
        "source": "user_a",
        "score": 85,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-866",
          "title": "Kaun Nachdi",
          "artist_id": "artist-art_20",
          "album_name": "Sonu Ke Titu Ki Sweety (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/81/a5/b0/81a5b084-89f7-7ed8-372e-aefd67504922/8902894360074_cover.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/05/60/8f/05608fc2-cab2-53b4-06aa-bfbe74060e2d/mzaf_3206175427062053540.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_20",
            "name": "Guru Randhawa",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/26/ac/3b/26ac3b10-0237-e46c-14af-b28abf60f0e1/5021732749444.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-tanishq-pallavi-16",
        "blend_id": "blend-tanishq-pallavi",
        "song_id": "song-867",
        "source": "user_a",
        "score": 81,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-867",
          "title": "Lagdi Lahore Di (From \"Street Dancer 3D\")",
          "artist_id": "artist-art_20",
          "album_name": "Lagdi Lahore Di (From \"Street Dancer 3D\") - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/c6/ec/e1/c6ece16e-70ea-60ab-9609-c69a917de79b/8903431765154_cover.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/40/7f/6f/407f6fb9-582c-6a4d-5465-36e15e4a4ebc/mzaf_13988885261196530802.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_20",
            "name": "Guru Randhawa",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/26/ac/3b/26ac3b10-0237-e46c-14af-b28abf60f0e1/5021732749444.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-tanishq-pallavi-17",
        "blend_id": "blend-tanishq-pallavi",
        "song_id": "song-868",
        "source": "user_a",
        "score": 84,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-868",
          "title": "Moon Rise",
          "artist_id": "artist-art_20",
          "album_name": "Man of the Moon",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/95/33/2c/95332ccf-d920-e004-ee55-fd1f0a380e39/8903431865618_cover.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview122/v4/f7/88/a3/f788a3de-9ccf-6bd2-ad6a-2f286e93424c/mzaf_9986292310735678895.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_20",
            "name": "Guru Randhawa",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/26/ac/3b/26ac3b10-0237-e46c-14af-b28abf60f0e1/5021732749444.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-tanishq-pallavi-18",
        "blend_id": "blend-tanishq-pallavi",
        "song_id": "song-869",
        "source": "user_a",
        "score": 90,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-869",
          "title": "Slowly Slowly",
          "artist_id": "artist-art_20",
          "album_name": "Slowly Slowly - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/88/8d/46/888d4653-d0ca-8dda-2c8c-527f1f21f5d4/8903431718945_cover.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/6e/c6/61/6ec66146-8583-3580-c4a5-3bd9a859410c/mzaf_9420611305127044400.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_20",
            "name": "Guru Randhawa",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/26/ac/3b/26ac3b10-0237-e46c-14af-b28abf60f0e1/5021732749444.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-tanishq-pallavi-19",
        "blend_id": "blend-tanishq-pallavi",
        "song_id": "song-870",
        "source": "user_a",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-870",
          "title": "Suit",
          "artist_id": "artist-art_20",
          "album_name": "Suit - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/b3/5e/50/b35e501f-821a-edbe-86c3-e4a9e14bcbb4/8903431619112_cover.jpg/400x400bb.jpg",
          "release_year": 2016,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/85/8b/9b/858b9b99-454c-927a-a288-26bf60b1c016/mzaf_3860675680117007706.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_20",
            "name": "Guru Randhawa",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/26/ac/3b/26ac3b10-0237-e46c-14af-b28abf60f0e1/5021732749444.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-tanishq-pallavi-20",
        "blend_id": "blend-tanishq-pallavi",
        "song_id": "song-871",
        "source": "user_b",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-871",
          "title": "Qeher",
          "artist_id": "artist-art_20",
          "album_name": "Dhamaal 4 (Original Motion Picture Soundtrack) - EP",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/3a/a8/50/3aa8506e-c903-808a-90e1-8335d34ff505/8902894362948_cover.jpg/400x400bb.jpg",
          "release_year": 2026,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/22/1c/0f/221c0fb8-ecad-9892-38be-60aa95afc5c9/mzaf_15402940361087239813.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_20",
            "name": "Guru Randhawa",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/26/ac/3b/26ac3b10-0237-e46c-14af-b28abf60f0e1/5021732749444.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-tanishq-pallavi-21",
        "blend_id": "blend-tanishq-pallavi",
        "song_id": "song-872",
        "source": "user_b",
        "score": 93,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-872",
          "title": "Made In India",
          "artist_id": "artist-art_20",
          "album_name": "Made In India - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/c7/dc/0d/c7dc0d3b-a460-6587-ed3a-a294616f6c1e/8903431676887_cover.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/14/c5/99/14c5997e-8adc-fa4b-5dda-aec03e8b5ce4/mzaf_365116980791438897.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_20",
            "name": "Guru Randhawa",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/26/ac/3b/26ac3b10-0237-e46c-14af-b28abf60f0e1/5021732749444.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-tanishq-pallavi-22",
        "blend_id": "blend-tanishq-pallavi",
        "song_id": "song-873",
        "source": "user_b",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-873",
          "title": "Punjabiyan Di Dhee",
          "artist_id": "artist-art_20",
          "album_name": "Punjabiyan Di Dhee - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/c2/05/7b/c2057b38-285a-0d9e-06f0-a5e27a3e4a97/8903431869074_cover.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/92/2d/89/922d891f-f0f9-370e-3f05-1e38fc9dea11/mzaf_9624777459175514654.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_20",
            "name": "Guru Randhawa",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/26/ac/3b/26ac3b10-0237-e46c-14af-b28abf60f0e1/5021732749444.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-tanishq-pallavi-23",
        "blend_id": "blend-tanishq-pallavi",
        "song_id": "song-874",
        "source": "user_b",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-874",
          "title": "SHKINI",
          "artist_id": "artist-art_20",
          "album_name": "SHKINI - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f1/b6/ef/f1b6ef37-8626-54bb-1c24-939974ea5824/5026854217727.jpg/400x400bb.jpg",
          "release_year": 2025,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/8f/db/b9/8fdbb929-5393-99f3-957b-c330e4ce9d2c/mzaf_4888825972834780833.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_20",
            "name": "Guru Randhawa",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/26/ac/3b/26ac3b10-0237-e46c-14af-b28abf60f0e1/5021732749444.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-tanishq-pallavi-24",
        "blend_id": "blend-tanishq-pallavi",
        "song_id": "song-875",
        "source": "user_b",
        "score": 80,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-875",
          "title": "Ishq Tera",
          "artist_id": "artist-art_20",
          "album_name": "Ishq Tera - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/c6/a3/af/c6a3af50-25a8-4243-0f1d-c7092fe95411/8903431747181_cover.jpg/400x400bb.jpg",
          "release_year": 2019,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/82/59/5d/82595d98-da31-467d-3507-53b5a6afc286/mzaf_4623526050813646143.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_20",
            "name": "Guru Randhawa",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/26/ac/3b/26ac3b10-0237-e46c-14af-b28abf60f0e1/5021732749444.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-tanishq-pallavi-25",
        "blend_id": "blend-tanishq-pallavi",
        "song_id": "song-876",
        "source": "user_b",
        "score": 86,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-876",
          "title": "Surma Surma",
          "artist_id": "artist-art_20",
          "album_name": "Surma Surma - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/f9/f5/32/f9f532dc-0c8a-500d-0e74-4c3f6403d80c/8903431768971_cover.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/50/e1/3f/50e13f0d-d836-9908-bf64-64563a39da84/mzaf_11360571886774138836.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_20",
            "name": "Guru Randhawa",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/26/ac/3b/26ac3b10-0237-e46c-14af-b28abf60f0e1/5021732749444.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-tanishq-pallavi-26",
        "blend_id": "blend-tanishq-pallavi",
        "song_id": "song-877",
        "source": "user_b",
        "score": 83,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-877",
          "title": "Nain Ta Heere",
          "artist_id": "artist-art_20",
          "album_name": "Jugjugg Jeeyo (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/03/2e/ea/032eea70-d6d9-f3b6-f3c0-01174fdcfeed/8902894361613_cover.jpg/400x400bb.jpg",
          "release_year": 2022,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/94/07/63/9407635b-f2b1-3798-9f82-a71c536b8450/mzaf_18288369470189213326.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_20",
            "name": "Guru Randhawa",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/26/ac/3b/26ac3b10-0237-e46c-14af-b28abf60f0e1/5021732749444.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-tanishq-pallavi-27",
        "blend_id": "blend-tanishq-pallavi",
        "song_id": "song-878",
        "source": "user_b",
        "score": 91,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-878",
          "title": "Naach Meri Rani (feat. Nora Fatehi)",
          "artist_id": "artist-art_20",
          "album_name": "Naach Meri Rani (feat. Nora Fatehi) - Single",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/85/b9/25/85b92559-be35-6255-10bd-b4f0caf55e62/dj.jqhijgxt.jpg/400x400bb.jpg",
          "release_year": 2020,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/06/6b/98/066b98e1-34bd-93dd-0c94-8563d93522eb/mzaf_16342590449822587894.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_20",
            "name": "Guru Randhawa",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/26/ac/3b/26ac3b10-0237-e46c-14af-b28abf60f0e1/5021732749444.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      },
      {
        "id": "bs-blend-tanishq-pallavi-28",
        "blend_id": "blend-tanishq-pallavi",
        "song_id": "song-879",
        "source": "user_b",
        "score": 89,
        "created_at": "2026-09-14T16:13:11.298Z",
        "song": {
          "id": "song-879",
          "title": "Patola",
          "artist_id": "artist-art_20",
          "album_name": "Blackmail (Original Motion Picture Soundtrack)",
          "album_image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/72/47/06/7247064c-2763-d787-418e-3afd3dbaf180/8902894360180_cover.jpg/400x400bb.jpg",
          "release_year": 2018,
          "genre": "Punjabi",
          "mood": "Party",
          "external_url": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2c/c5/d0/2cc5d0ef-92bd-1249-9de8-7c4887e48ad9/mzaf_18074298856830826982.plus.aac.p.m4a",
          "created_at": "2026-09-14T15:20:15.919Z",
          "artists": {
            "id": "artist-art_20",
            "name": "Guru Randhawa",
            "image_url": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/26/ac/3b/26ac3b10-0237-e46c-14af-b28abf60f0e1/5021732749444.jpg/500x500bb.jpg",
            "bio": "Popular Indian musician specializing in soulful compositions.",
            "created_at": "2026-09-14T15:20:15.915Z"
          }
        }
      }
    ]
  }
];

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
  const pairId = `blend-${userA.id.replace('user-', '')}-${userB.id.replace('user-', '')}`;
  const code = `BLEND-${userA.name.substring(0, 2).toUpperCase()}${userB.name.substring(0, 2).toUpperCase()}${Math.floor(Math.random() * 90 + 10)}`;
  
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
      id: `bs-${pairId}-${i + 1}`,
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
    name: `${userA.name.split(' ')[0]} & ${userB.name.split(' ')[0]}: Personalized Taste Fusion`,
    description: `A hand-curated 30-track mixed playlist blending ${userA.name}'s and ${userB.name}'s music preferences (${userA.genres.join(', ')}).`,
    code,
    score,
    cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600',
    tags: Array.from(new Set([...userA.genres, ...userB.genres])).slice(0, 4),
    songs: blendSongs
  };
}
