// Keys for localStorage
const KEYS = {
  SESSIONS: "studysprint_sessions",
  SETTINGS: "studysprint_settings",
  STREAK: "studysprint_streak",
};

// --- Sessions ---

export function getSessions() {
  try {
    const raw = localStorage.getItem(KEYS.SESSIONS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveSession(session) {
  const sessions = getSessions();
  sessions.unshift(session); // newest first
  // Keep last 200 sessions max
  const trimmed = sessions.slice(0, 200);
  localStorage.setItem(KEYS.SESSIONS, JSON.stringify(trimmed));
  return trimmed;
}

// --- Settings ---

export function getSettings() {
  try {
    const raw = localStorage.getItem(KEYS.SETTINGS);
    return raw
      ? JSON.parse(raw)
      : { darkMode: false, focusMins: 25, breakMins: 5, longBreakMins: 15 };
  } catch {
    return { darkMode: false, focusMins: 25, breakMins: 5, longBreakMins: 15 };
  }
}

export function saveSettings(settings) {
  localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
}

// --- Streak ---

export function getStreak() {
  try {
    const raw = localStorage.getItem(KEYS.STREAK);
    return raw ? JSON.parse(raw) : { count: 0, lastDate: null };
  } catch {
    return { count: 0, lastDate: null };
  }
}

export function updateStreak() {
  const today = new Date().toDateString();
  const streak = getStreak();

  if (streak.lastDate === today) {
    // Already logged today, no change
    return streak;
  }

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const wasYesterday = streak.lastDate === yesterday.toDateString();

  const updated = {
    count: wasYesterday ? streak.count + 1 : 1,
    lastDate: today,
  };

  localStorage.setItem(KEYS.STREAK, JSON.stringify(updated));
  return updated;
}

// --- Analytics helpers ---

export function getSessionsLast7Days() {
  const sessions = getSessions();
  const days = [];

  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toDateString();
    const label = d.toLocaleDateString("en-US", { weekday: "short" });

    const daySessions = sessions.filter(
      (s) => new Date(s.completedAt).toDateString() === dateStr
    );
    const totalMins = daySessions.reduce((sum, s) => sum + s.durationMins, 0);

    days.push({ label, mins: totalMins, sessions: daySessions.length });
  }

  return days;
}

export function getSubjectBreakdown() {
  const sessions = getSessions();
  const map = {};

  sessions.forEach((s) => {
    if (!map[s.subject]) map[s.subject] = 0;
    map[s.subject] += s.durationMins;
  });

  return Object.entries(map)
    .map(([subject, mins]) => ({ subject, mins }))
    .sort((a, b) => b.mins - a.mins);
}

export function getTodayStats() {
  const sessions = getSessions();
  const today = new Date().toDateString();
  const todaySessions = sessions.filter(
    (s) => new Date(s.completedAt).toDateString() === today
  );
  return {
    sessions: todaySessions.length,
    mins: todaySessions.reduce((sum, s) => sum + s.durationMins, 0),
  };
}
