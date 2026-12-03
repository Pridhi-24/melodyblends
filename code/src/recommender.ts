import { Song, UserPreferences, ListeningHistory } from '../types';

// Configurable weights in one place
export const RECOMMENDATION_WEIGHTS = {
  genre: 0.30,
  mood: 0.20,
  artist: 0.20,
  era: 0.10,
  history: 0.20,
};

export interface RecommendationResult {
  song: Song;
  score: number;
  explanation: string;
}

/**
 * Calculates whether a song's year matches the user's preferred era
 */
export function isYearInEra(year: number, era: string): boolean {
  const match = era.match(/^(\d{4})s$/);
  if (!match) return false;
  const startYear = parseInt(match[1], 10);
  return year >= startYear && year <= startYear + 9;
}

/**
 * Deterministically calculates a score between 0 and 100 for a song
 */
export function calculateRecommendationScore(
  song: Song,
  preferences: UserPreferences | null,
  favouriteArtistIds: string[],
  listeningHistory: ListeningHistory[]
): { score: number; explanation: string } {
  let genreScore = 0;
  let moodScore = 0;
  let artistScore = 0;
  let eraScore = 0;
  let historyScore = 0;

  const matchedFactors: string[] = [];

  // 1. Genre Match
  if (preferences?.preferred_genres && preferences.preferred_genres.includes(song.genre)) {
    genreScore = 1;
    matchedFactors.push(song.genre);
  }

  // 2. Mood Match
  if (preferences?.preferred_moods && preferences.preferred_moods.includes(song.mood)) {
    moodScore = 1;
    matchedFactors.push(song.mood);
  }

  // 3. Artist Match
  if (favouriteArtistIds.includes(song.artist_id)) {
    artistScore = 1;
    const artistName = song.artists?.name || 'this artist';
    matchedFactors.push(artistName);
  }

  // 4. Era Match
  if (preferences?.preferred_eras) {
    const eraMatch = preferences.preferred_eras.some((era) => isYearInEra(song.release_year, era));
    if (eraMatch) {
      eraScore = 1;
      matchedFactors.push(`${song.release_year}s era`);
    }
  }

  // 5. Listening History Score
  if (listeningHistory.length > 0) {
    // Count how many times the user listened to this song's genre or artist
    const totalListens = listeningHistory.length;
    const matchingListens = listeningHistory.filter(
      (h) => h.songs?.genre === song.genre || h.songs?.artist_id === song.artist_id
    ).length;

    // Normalize: frequency relative to total history (capped at 1)
    historyScore = Math.min(matchingListens / Math.max(totalListens, 1) * 2.5, 1);
    if (historyScore > 0.2) {
      matchedFactors.push("listening history");
    }
  }

  // Weighted score calculation
  const weightedValue =
    genreScore * RECOMMENDATION_WEIGHTS.genre +
    moodScore * RECOMMENDATION_WEIGHTS.mood +
    artistScore * RECOMMENDATION_WEIGHTS.artist +
    eraScore * RECOMMENDATION_WEIGHTS.era +
    historyScore * RECOMMENDATION_WEIGHTS.history;

  const finalScore = Math.round(weightedValue * 100);

  // Compile explanation
  let explanation = '';
  if (matchedFactors.length > 0) {
    const listString = matchedFactors.slice(0, 3).join(' + ');
    explanation = `Recommended because of your affinity for: ${listString}`;
    if (finalScore >= 80) {
      explanation += " (Strong Match)";
    }
  } else {
    explanation = "Recommended song for discovery.";
  }

  return { score: finalScore, explanation };
}

/**
 * Sorts and returns songs ranked by recommendation score
 */
export function getRecommendations(
  allSongs: Song[],
  preferences: UserPreferences | null,
  favouriteArtistIds: string[],
  listeningHistory: ListeningHistory[],
  limit = 20
): RecommendationResult[] {
  return allSongs
    .map((song) => {
      const { score, explanation } = calculateRecommendationScore(
        song,
        preferences,
        favouriteArtistIds,
        listeningHistory
      );
      return { song, score, explanation };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
