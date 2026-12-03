import json
import urllib.request
import urllib.parse
import time
import os

artists_list = [
    "Arijit Singh", "Diljit Dosanjh", "AP Dhillon", "Pritam", "Shreya Ghoshal",
    "A. R. Rahman", "Sidhu Moose Wala", "Karan Aujla", "Yo Yo Honey Singh", "Badshah",
    "Lata Mangeshkar", "Kishore Kumar", "Amit Trivedi", "Anuv Jain", "The Local Train",
    "Divine", "MC Stan", "Darshan Raval", "Jubin Nautiyal", "Neha Kakkar",
    "Guru Randhawa", "Vishal-Shekhar", "Sachin-Jigar", "Shankar-Ehsaan-Loy", "KK",
    "Sonu Nigam", "Sunidhi Chauhan", "Mohit Chauhan", "Atif Aslam", "Rahat Fateh Ali Khan",
    "King", "Ritviz", "Seedhe Maut", "KR$NA", "Raftaar", "Prabh Deep", "Shubh",
    "Talwiinder", "Amrinder Gill", "Divine", "Karan Aujla"
]

# Deduplicate list
artists_list = list(dict.fromkeys(artists_list))

print(f"Total artists to query: {len(artists_list)}")

all_songs = []
artists_inserted = []

# Map genres and moods
def get_genre_and_mood(artist, track_genre, track_name):
    artist_lower = artist.lower()
    genre_lower = track_genre.lower()
    track_lower = track_name.lower()
    
    # Punjabi artists
    punjabi_artists = {"diljit dosanjh", "ap dhillon", "sidhu moose wala", "karan aujla", "guru randhawa", "shubh", "talwiinder", "amrinder gill"}
    if any(pa in artist_lower for pa in punjabi_artists) or "punjabi" in genre_lower:
        return "Punjabi", "Energetic" if "mix" in track_lower or "remix" in track_lower or "beat" in track_lower else "Party"
        
    # Hip Hop / Rap
    hiphop_artists = {"divine", "mc stan", "seedhe maut", "kr$na", "raftaar", "prabh deep"}
    if any(ha in artist_lower for ha in hiphop_artists) or "hip-hop" in genre_lower or "rap" in genre_lower:
        return "Hip-Hop", "Energetic"
        
    # Bollywood / Soundtracks
    bollywood_artists = {"arijit singh", "pritam", "shreya ghoshal", "a. r. rahman", "lata mangeshkar", "kishore kumar", "amit trivedi", "vishal-shekhar", "sachin-jigar", "shankar-ehsaan-loy", "kk", "sonu nigam", "sunidhi chauhan", "mohit chauhan", "atif aslam", "rahat fateh ali khan", "jubin nautiyal", "darshan raval"}
    if any(ba in artist_lower for ba in bollywood_artists) or "soundtrack" in genre_lower or "bollywood" in genre_lower:
        if any(w in track_lower for w in ["sad", "judai", "dhoke", "dard", "tanha"]):
            return "Bollywood", "Sad"
        elif any(w in track_lower for w in ["love", "tum", "dil", "romantic", "ishq"]):
            return "Bollywood", "Romantic"
        else:
            return "Bollywood", "Chill"
            
    # Indie
    indie_artists = {"anuv jain", "the local train", "ritviz"}
    if any(ia in artist_lower for ia in indie_artists) or "indie" in genre_lower:
        return "Indie", "Relaxed"
        
    # Default fallbacks
    if "pop" in genre_lower:
        return "Pop", "Happy"
    elif "rock" in genre_lower:
        return "Rock", "Focus"
    elif "electronic" in genre_lower or "dance" in genre_lower:
        return "Electronic", "Party"
    else:
        return "Pop", "Chill"

# Escape single quotes for SQL insertion
def escape_sql(val):
    if val is None:
        return ""
    return str(val).replace("'", "''")

song_count = 0
track_urls_seen = set()

for idx, artist in enumerate(artists_list):
    print(f"[{idx+1}/{len(artists_list)}] Querying tracks for: {artist}...")
    try:
        url = f"https://itunes.apple.com/search?term={urllib.parse.quote(artist)}&media=music&limit=45"
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as response:
            data = json.loads(response.read().decode())
            results = data.get("results", [])
            
            # Save artist bio/image details from first result
            image_url = 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400'
            if results:
                image_url = results[0].get("artworkUrl100", image_url).replace("100x100bb", "500x500bb")
                
            artists_inserted.append({
                "var_name": f"art_{idx}",
                "name": artist,
                "image_url": image_url,
                "bio": f"Popular Indian musician specializing in soulful compositions."
            })
            
            artist_song_count = 0
            for item in results:
                track_name = item.get("trackName")
                album_name = item.get("collectionName", "Single")
                preview_url = item.get("previewUrl")
                release_date = item.get("releaseDate", "")
                primary_genre = item.get("primaryGenreName", "Pop")
                
                if not track_name or not preview_url:
                    continue
                    
                # Deduplicate by preview URL to avoid duplicate track records
                if preview_url in track_urls_seen:
                    continue
                track_urls_seen.add(preview_url)
                
                track_image = item.get("artworkUrl100", "").replace("100x100bb", "400x400bb")
                release_year = int(release_date[:4]) if len(release_date) >= 4 else 2022
                
                genre, mood = get_genre_and_mood(artist, primary_genre, track_name)
                
                all_songs.append({
                    "title": track_name,
                    "artist_var": f"art_{idx}",
                    "album_name": album_name,
                    "album_image_url": track_image,
                    "release_year": release_year,
                    "genre": genre,
                    "mood": mood,
                    "external_url": preview_url
                })
                
                artist_song_count += 1
                song_count += 1
                
            print(f"  -> Added {artist_song_count} songs.")
            # Rate limiting safety
            time.sleep(0.5)
    except Exception as e:
        print(f"  -> Failed to fetch tracks: {e}")

print(f"\nFetched {song_count} total songs for {len(artists_inserted)} artists.")

# Generate seed_data.sql file content
sql_content = []
sql_content.append("----------------------------------------------------------------")
sql_content.append(f"-- SEED DATA: {len(artists_inserted)} ARTISTS AND {len(all_songs)} SONGS")
sql_content.append("----------------------------------------------------------------\n")

sql_content.append("DO $$")
sql_content.append("DECLARE")
for art in artists_inserted:
    sql_content.append(f"  {art['var_name']} UUID;")
sql_content.append("BEGIN")

# Insert artists and capture UUIDs
sql_content.append("  -- Insert artists")
for art in artists_inserted:
    sql_content.append(
        f"  INSERT INTO public.artists (name, image_url, bio)\n"
        f"  VALUES ('{escape_sql(art['name'])}', '{escape_sql(art['image_url'])}', '{escape_sql(art['bio'])}')\n"
        f"  RETURNING id INTO {art['var_name']};\n"
    )

# Insert songs in batches to prevent huge statement limits
sql_content.append("  -- Insert songs")
batch_size = 100
for i in range(0, len(all_songs), batch_size):
    batch = all_songs[i:i+batch_size]
    sql_content.append("  INSERT INTO public.songs (title, artist_id, album_name, album_image_url, release_year, genre, mood, external_url)")
    sql_content.append("  VALUES")
    
    values_list = []
    for s in batch:
        val = (
            f"  ('{escape_sql(s['title'])}', {s['artist_var']}, "
            f"'{escape_sql(s['album_name'])}', '{escape_sql(s['album_image_url'])}', "
            f"{s['release_year']}, '{escape_sql(s['genre'])}', '{escape_sql(s['mood'])}', "
            f"'{escape_sql(s['external_url'])}')"
        )
        values_list.append(val)
        
    sql_content.append(",\n".join(values_list) + ";\n")

sql_content.append("END $$;")

output_path = r"C:\Users\Prashant\.gemini\antigravity-ide\scratch\melodyblend\seed_data.sql"
with open(output_path, "w", encoding="utf-8") as f:
    f.write("\n".join(sql_content))

print(f"Successfully generated seed_data.sql at {output_path}!")
print(f"Total songs generated: {len(all_songs)}")
