/**
 * Gets today's date in YYYY-MM-DD format using local time
 */
export function getLocalTodayDateString(): string {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Checks if the last date is exactly 1 calendar day before today
 */
export function isYesterday(lastDateStr: string, todayDateStr: string): boolean {
  const lastDate = new Date(lastDateStr);
  const todayDate = new Date(todayDateStr);
  
  lastDate.setHours(0, 0, 0, 0);
  todayDate.setHours(0, 0, 0, 0);

  const diffTime = todayDate.getTime() - lastDate.getTime();
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
  return diffDays === 1;
}

/**
 * Calculates updated streak states upon registering a play event
 */
export function calculateStreakUpdate(
  currentStreak: number,
  longestStreak: number,
  lastListenedDate: string | null,
  todayDate: string = getLocalTodayDateString()
): { current_streak: number; longest_streak: number; last_listened_date: string } {
  if (!lastListenedDate) {
    return {
      current_streak: 1,
      longest_streak: Math.max(longestStreak, 1),
      last_listened_date: todayDate,
    };
  }

  if (lastListenedDate === todayDate) {
    // Already played today, streak remains unchanged
    return {
      current_streak: currentStreak,
      longest_streak: longestStreak,
      last_listened_date: lastListenedDate,
    };
  }

  if (isYesterday(lastListenedDate, todayDate)) {
    // Consecutive day listen
    const nextStreak = currentStreak + 1;
    return {
      current_streak: nextStreak,
      longest_streak: Math.max(longestStreak, nextStreak),
      last_listened_date: todayDate,
    };
  }

  // Missed a day - streak resets to 1
  return {
    current_streak: 1,
    longest_streak: longestStreak,
    last_listened_date: todayDate,
  };
}

/**
 * Verifies if the streak is broken (not listened today AND not yesterday)
 * Use this on dashboard mount to auto-reset stale streaks in the DB
 */
export function isStreakBroken(
  lastListenedDate: string | null,
  todayDate: string = getLocalTodayDateString()
): boolean {
  if (!lastListenedDate) return false;
  if (lastListenedDate === todayDate) return false;
  if (isYesterday(lastListenedDate, todayDate)) return false;
  return true;
}
