import React, { useState, useEffect } from 'react';
import { calculateRecommendationScore } from '../utils/recommender';
import { calculateTasteCompatibility, blendPlaylists, jaccardSimilarity, UserTasteData } from '../utils/blender';
import { calculateStreakUpdate, isStreakBroken, isYesterday } from '../utils/streaks';
import { Song, UserPreferences } from '../types';
import { CheckCircle2, XCircle, Play, Sparkles, Award } from 'lucide-react';

interface TestCase {
  id: string;
  name: string;
  group: 'Recommender' | 'Blender' | 'Streaks';
  run: () => { passed: boolean; expected: string; actual: string };
}

export const TestRunner: React.FC = () => {
  const [results, setResults] = useState<Record<string, { passed: boolean; expected: string; actual: string }>>({});
  const [running, setRunning] = useState(false);

  // Mock song catalog for testing
  const mockArtistId = 'artist-arijit-singh';
  const mockSongs: Song[] = [
    {
      id: 'song-tum-hi-ho',
      title: 'Tum Hi Ho',
      artist_id: mockArtistId,
      album_name: 'Aashiqui 2',
      album_image_url: null,
      release_year: 2013,
      genre: 'Bollywood',
      mood: 'Romantic',
      external_url: null,
      created_at: '',
      artists: { id: mockArtistId, name: 'Arijit Singh', image_url: null, bio: null, created_at: '' }
    },
    {
      id: 'song-brown-munde',
      title: 'Brown Munde',
      artist_id: 'artist-ap-dhillon',
      album_name: 'Single',
      album_image_url: null,
      release_year: 2020,
      genre: 'Punjabi',
      mood: 'Party',
      external_url: null,
      created_at: '',
    }
  ];

  const testSuite: TestCase[] = [
    // --- RECOMMENDER TESTS ---
    {
      id: 'rec-test-1',
      group: 'Recommender',
      name: 'Genre match evaluates to 30% weight',
      run: () => {
        const preferences: UserPreferences = {
          id: '', user_id: 'user-1', preferred_genres: ['Bollywood'], preferred_moods: [], preferred_eras: [], created_at: '', updated_at: ''
        };
        const res = calculateRecommendationScore(mockSongs[0], preferences, [], []);
        return {
          passed: res.score === 30,
          expected: 'Score: 30',
          actual: `Score: ${res.score}`
        };
      }
    },
    {
      id: 'rec-test-2',
      group: 'Recommender',
      name: 'Combined Genre + Mood match evaluates to 50%',
      run: () => {
        const preferences: UserPreferences = {
          id: '', user_id: 'user-1', preferred_genres: ['Bollywood'], preferred_moods: ['Romantic'], preferred_eras: [], created_at: '', updated_at: ''
        };
        const res = calculateRecommendationScore(mockSongs[0], preferences, [], []);
        return {
          passed: res.score === 50,
          expected: 'Score: 50',
          actual: `Score: ${res.score}`
        };
      }
    },
    {
      id: 'rec-test-3',
      group: 'Recommender',
      name: 'Favourite artist match evaluates to 20%',
      run: () => {
        const res = calculateRecommendationScore(mockSongs[0], null, [mockArtistId], []);
        return {
          passed: res.score === 20,
          expected: 'Score: 20',
          actual: `Score: ${res.score}`
        };
      }
    },
    {
      id: 'rec-test-4',
      group: 'Recommender',
      name: 'Perfect match (Genre, Mood, Artist, Era) evaluates to 80%',
      run: () => {
        const preferences: UserPreferences = {
          id: '', user_id: 'user-1', preferred_genres: ['Bollywood'], preferred_moods: ['Romantic'], preferred_eras: ['2010s'], created_at: '', updated_at: ''
        };
        const res = calculateRecommendationScore(mockSongs[0], preferences, [mockArtistId], []);
        return {
          passed: res.score === 80,
          expected: 'Score: 80',
          actual: `Score: ${res.score}`
        };
      }
    },

    // --- BLENDER TESTS ---
    {
      id: 'blend-test-1',
      group: 'Blender',
      name: 'Jaccard index of identical sets is 1.0',
      run: () => {
        const similarity = jaccardSimilarity(['Pop', 'Indie'], ['Pop', 'Indie']);
        return {
          passed: similarity === 1,
          expected: '1.0',
          actual: similarity.toFixed(1)
        };
      }
    },
    {
      id: 'blend-test-2',
      group: 'Blender',
      name: 'Jaccard index of disjoint sets is 0.0',
      run: () => {
        const similarity = jaccardSimilarity(['Bollywood'], ['Punjabi']);
        return {
          passed: similarity === 0,
          expected: '0.0',
          actual: similarity.toFixed(1)
        };
      }
    },
    {
      id: 'blend-test-3',
      group: 'Blender',
      name: 'Taste compatibility for identical profiles is 100%',
      run: () => {
        const userA: UserTasteData = {
          userId: 'user-a',
          favouriteSongIds: ['song-1', 'song-2'],
          favouriteArtistIds: ['artist-1'],
          preferredGenres: ['Bollywood'],
          preferredMoods: ['Chill'],
          preferredEras: ['2020s'],
          listeningHistorySongIds: ['song-1']
        };
        const compatibility = calculateTasteCompatibility(userA, userA);
        return {
          passed: compatibility === 100,
          expected: '100%',
          actual: `${compatibility}%`
        };
      }
    },
    {
      id: 'blend-test-4',
      group: 'Blender',
      name: 'Taste compatibility of completely disjoint profiles is 0%',
      run: () => {
        const userA: UserTasteData = {
          userId: 'user-a',
          favouriteSongIds: ['song-1'],
          favouriteArtistIds: ['artist-1'],
          preferredGenres: ['Bollywood'],
          preferredMoods: ['Chill'],
          preferredEras: ['2020s'],
          listeningHistorySongIds: ['song-1']
        };
        const userB: UserTasteData = {
          userId: 'user-b',
          favouriteSongIds: ['song-2'],
          favouriteArtistIds: ['artist-2'],
          preferredGenres: ['Punjabi'],
          preferredMoods: ['Party'],
          preferredEras: ['2010s'],
          listeningHistorySongIds: ['song-2']
        };
        const compatibility = calculateTasteCompatibility(userA, userB);
        return {
          passed: compatibility === 0,
          expected: '0%',
          actual: `${compatibility}%`
        };
      }
    },

    // --- STREAK TESTS ---
    {
      id: 'streak-test-1',
      group: 'Streaks',
      name: 'First play event initializes current streak to 1',
      run: () => {
        const res = calculateStreakUpdate(0, 0, null, '2026-08-20');
        return {
          passed: res.current_streak === 1 && res.last_listened_date === '2026-08-20',
          expected: 'Streak: 1, Date: 2026-08-20',
          actual: `Streak: ${res.current_streak}, Date: ${res.last_listened_date}`
        };
      }
    },
    {
      id: 'streak-test-2',
      group: 'Streaks',
      name: 'Same-day play leaves streak unchanged',
      run: () => {
        const res = calculateStreakUpdate(5, 5, '2026-08-20', '2026-08-20');
        return {
          passed: res.current_streak === 5,
          expected: 'Streak: 5',
          actual: `Streak: ${res.current_streak}`
        };
      }
    },
    {
      id: 'streak-test-3',
      group: 'Streaks',
      name: 'Consecutive-day play increments streak by 1',
      run: () => {
        const res = calculateStreakUpdate(3, 3, '2026-08-19', '2026-08-20');
        return {
          passed: res.current_streak === 4 && res.longest_streak === 4,
          expected: 'Streak: 4, Longest: 4',
          actual: `Streak: ${res.current_streak}, Longest: ${res.longest_streak}`
        };
      }
    },
    {
      id: 'streak-test-4',
      group: 'Streaks',
      name: 'Missed day play event resets streak to 1',
      run: () => {
        const res = calculateStreakUpdate(10, 10, '2026-08-15', '2026-08-20');
        return {
          passed: res.current_streak === 1 && res.longest_streak === 10,
          expected: 'Streak: 1, Longest: 10',
          actual: `Streak: ${res.current_streak}, Longest: ${res.longest_streak}`
        };
      }
    },
    {
      id: 'streak-test-5',
      group: 'Streaks',
      name: 'Streak is flagged as broken if missed a day',
      run: () => {
        const broken = isStreakBroken('2026-08-18', '2026-08-20');
        return {
          passed: broken === true,
          expected: 'Streak broken: true',
          actual: `Streak broken: ${broken}`
        };
      }
    }
  ];

  const runAllTests = () => {
    setRunning(true);
    const newResults: Record<string, { passed: boolean; expected: string; actual: string }> = {};
    
    setTimeout(() => {
      testSuite.forEach((t) => {
        try {
          newResults[t.id] = t.run();
        } catch (err: any) {
          newResults[t.id] = { passed: false, expected: 'Success', actual: `Thrown: ${err.message}` };
        }
      });
      setResults(newResults);
      setRunning(false);
    }, 600);
  };

  useEffect(() => {
    runAllTests();
  }, []);

  const totalTests = testSuite.length;
  const passedTests = Object.values(results).filter((r) => r.passed).length;
  const scorePct = totalTests > 0 ? Math.round((passedTests / totalTests) * 100) : 0;

  return (
    <div className="py-6 max-w-4xl mx-auto space-y-8">
      
      {/* Header Info */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-darkCard border border-darkBorder p-6 rounded-3xl shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 w-36 h-36 bg-brandPrimary opacity-5 blur-3xl rounded-full" />
        <div>
          <h2 className="text-2xl font-black text-textPrimary">MelodyBlend Unit Test Suite</h2>
          <p className="text-textSecondary text-xs mt-1">Verification runner testing matching recommendations, streaks, and Jaccard equations.</p>
        </div>
        <button
          onClick={runAllTests}
          disabled={running}
          className="bg-brandPrimary hover:bg-indigo-700 disabled:opacity-50 text-white font-bold text-xs py-3 px-5 rounded-xl shadow-lg transition flex items-center gap-1.5"
        >
          <Play size={14} fill="white" /> {running ? 'Running...' : 'Run Test Suite'}
        </button>
      </div>

      {/* Overview stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-darkCard border border-darkBorder p-5 rounded-2xl flex flex-col justify-between">
          <span className="text-[10px] uppercase font-bold text-textSecondary tracking-wider">Tests Run</span>
          <span className="text-2xl font-black text-textPrimary mt-2">{totalTests}</span>
        </div>
        <div className="bg-darkCard border border-darkBorder p-5 rounded-2xl flex flex-col justify-between">
          <span className="text-[10px] uppercase font-bold text-textSecondary tracking-wider">Tests Passed</span>
          <span className="text-2xl font-black text-brandSuccess mt-2">{passedTests}</span>
        </div>
        <div className="bg-darkCard border border-darkBorder p-5 rounded-2xl flex flex-col justify-between">
          <span className="text-[10px] uppercase font-bold text-textSecondary tracking-wider">Verification Score</span>
          <span className="text-2xl font-black text-brandPrimary mt-2">{scorePct}%</span>
        </div>
      </div>

      {/* Test details lists */}
      {['Recommender', 'Blender', 'Streaks'].map((groupName) => {
        const groupTests = testSuite.filter((t) => t.group === groupName);
        return (
          <div key={groupName} className="bg-darkCard border border-darkBorder rounded-2xl p-6 shadow-lg space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-textSecondary border-b border-darkBorder pb-2">
              {groupName} Test Group
            </h3>

            <div className="divide-y divide-darkBorder">
              {groupTests.map((t) => {
                const res = results[t.id];
                return (
                  <div key={t.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-3.5 first:pt-0 last:pb-0 gap-2">
                    <div className="space-y-1">
                      <h4 className="font-bold text-xs text-textPrimary">{t.name}</h4>
                      <p className="text-[10px] text-textSecondary">
                        ID: <span className="font-semibold">{t.id}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                      {res ? (
                        <>
                          <div className="text-[10px] text-textSecondary leading-normal text-right">
                            <span className="block font-semibold">Expected: {res.expected}</span>
                            <span className="block italic text-[9px]">Actual: {res.actual}</span>
                          </div>
                          
                          {res.passed ? (
                            <span className="text-brandSuccess flex items-center gap-1 text-xs font-bold bg-emerald-950/40 border border-emerald-900/50 px-2.5 py-1 rounded-full">
                              <CheckCircle2 size={12} /> Passed
                            </span>
                          ) : (
                            <span className="text-red-500 flex items-center gap-1 text-xs font-bold bg-red-950/40 border border-red-900/50 px-2.5 py-1 rounded-full">
                              <XCircle size={12} /> Failed
                            </span>
                          )}
                        </>
                      ) : (
                        <span className="text-textSecondary text-xs italic">Pending...</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

    </div>
  );
};
export default TestRunner;
