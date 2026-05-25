import { getStreak, getTodayStats } from "../utils/storage";

export default function Header({ refreshKey }) {
  const streak = getStreak();
  const today = getTodayStats();

  return (
    <header className="flex items-center justify-between px-5 pt-6 pb-4">
      <div>
        <h1 className="font-display text-2xl font-semibold text-stone-800 dark:text-stone-100 leading-none">
          Study<span className="italic text-forest-600 dark:text-forest-400">Sprint</span>
        </h1>
        <p className="text-xs font-mono text-stone-400 dark:text-stone-500 mt-1">
          {today.sessions > 0
            ? `${today.sessions} session${today.sessions !== 1 ? "s" : ""} · ${today.mins}m today`
            : "Ready to focus?"}
        </p>
      </div>

      <div className="flex items-center gap-2">
        {streak.count > 0 && (
          <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg px-2.5 py-1.5">
            <span className="text-sm">🔥</span>
            <span className="font-mono text-xs font-medium text-amber-700 dark:text-amber-400">{streak.count}</span>
          </div>
        )}
      </div>
    </header>
  );
}
