import { Song, UserPreferences, ListeningHistory } from '../types';
import { calculateRecommendationScore } from './recommender';

export interface UserTasteData {
  userId: string;
  favouriteSongIds: string[];
  favouriteArtistIds: string[];
  preferredGenres: string[];
  preferredMoods: string[];
  preferredEras: string[];
  listeningHistorySongIds: string[];
}

export interface BlendedSongResult {
  song: Song;
  source: 'both_like' | 'user_a' | 'user_b' | 'recommendation';
  score: number;
}

/**
 * Computes Jaccard Similarity between two arrays
 */
export function jaccardSimilarity<T>(arrayA: T[], arrayB: T[]): number {
  if (arrayA.length === 0 && arrayB.length === 0) return 0;
  const setA = new Set(arrayA);
  const setB = new Set(arrayB);
  
  const intersection = new Set([...setA].filter(x => setB.has(x)));
  const union = new Set([...setA, ...setB]);
  
  return intersection.size / union.size;
}

/**
 * Calculates a taste compatibility percentage between 0 and 100
 */
export function calculateTasteCompatibility(
  userA: UserTasteData,
  userB: UserTasteData
): number {
  const songSim = jaccardSimilarity(userA.favouriteSongIds, userB.favouriteSongIds);
  const artistSim = jaccardSimilarity(userA.favouriteArtistIds, userB.favouriteArtistIds);
  const genreSim = jaccardSimilarity(userA.preferredGenres, userB.preferredGenres);
  const moodSim = jaccardSimilarity(userA.preferredMoods, userB.preferredMoods);
  const eraSim = jaccardSimilarity(userA.preferredEras, userB.preferredEras);
  const historySim = jaccardSimilarity(userA.listeningHistorySongIds, userB.listeningHistorySongIds);

  const weightedSum =
    songSim * 0.30 +
    artistSim * 0.20 +
    genreSim * 0.20 +
    moodSim * 0.10 +
    eraSim * 0.10 +
    historySim * 0.10;

  return Math.round(weightedSum * 100);
}

/**
 * Compiles a blended list of songs for User A and User B
 */
export function blendPlaylists(
  allSongs: Song[],
  userA: UserTasteData,
  userB: UserTasteData,
  preferencesA: UserPreferences | null,
  preferencesB: UserPreferences | null,
  historyA: ListeningHistory[],
  historyB: ListeningHistory[],
  limit = 30
): BlendedSongResult[] {
  const blendedSongs: BlendedSongResult[] = [];
  const addedSongIds = new Set<string>();

  // Helper to add song safely
  const addSong = (song: Song, source: BlendedSongResult['source'], score: number) => {
    if (!addedSongIds.has(song.id)) {
      blendedSongs.push({ song, source, score });
      addedSongIds.add(song.id);
    }
  };

  // 1. Shared Likes ("Both Like")
  const commonSongIds = userA.favouriteSongIds.filter(id => userB.favouriteSongIds.includes(id));
  for (const songId of commonSongIds) {
    const song = allSongs.find(s => s.id === songId);
    if (song) {
      addSong(song, 'both_like', 100);
    }
  }

  // 2. User A's unique favorites
  const uniqueASongIds = userA.favouriteSongIds.filter(id => !userB.favouriteSongIds.includes(id));
  for (const songId of uniqueASongIds) {
    const song = allSongs.find(s => s.id === songId);
    if (song) {
      // Calculate score relative to User A
      const score = calculateRecommendationScore(song, preferencesA, userA.favouriteArtistIds, historyA).score;
      addSong(song, 'user_a', score);
    }
  }

  // 3. User B's unique favorites
  const uniqueBSongIds = userB.favouriteSongIds.filter(id => !userA.favouriteSongIds.includes(id));
  for (const songId of uniqueBSongIds) {
    const song = allSongs.find(s => s.id === songId);
    if (song) {
      // Calculate score relative to User B
      const score = calculateRecommendationScore(song, preferencesB, userB.favouriteArtistIds, historyB).score;
      addSong(song, 'user_b', score);
    }
  }

  // 4. Combined recommendations (neither has favorited, but both will like)
  const candidateSongs = allSongs.filter(s => 
    !userA.favouriteSongIds.includes(s.id) && 
    !userB.favouriteSongIds.includes(s.id)
  );

  const scoredRecommendations = candidateSongs.map(song => {
    const scoreA = calculateRecommendationScore(song, preferencesA, userA.favouriteArtistIds, historyA).score;
    const scoreB = calculateRecommendationScore(song, preferencesB, userB.favouriteArtistIds, historyB).score;
    // Average recommendation score
    const avgScore = Math.round((scoreA + scoreB) / 2);
    return { song, score: avgScore };
  });

  // Sort by average score descending
  scoredRecommendations.sort((a, b) => b.score - a.score);

  // Add recommendations until we fill or hit limits
  for (const item of scoredRecommendations) {
    if (blendedSongs.length >= limit) break;
    addSong(item.song, 'recommendation', item.score);
  }

  // Sort the final blend by score descending
  return blendedSongs.slice(0, limit);
}
