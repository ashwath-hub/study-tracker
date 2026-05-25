import { getSessions } from "../utils/storage";

const SUBJECT_COLORS = {
  Biology: "bg-forest-100 text-forest-700 dark:bg-forest-950/60 dark:text-forest-400",
  Chemistry: "bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-400",
  Math: "bg-orange-100 text-orange-700 dark:bg-orange-950/60 dark:text-orange-400",
  Physics: "bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-400",
  Other: "bg-stone-100 text-stone-600 dark:bg-stone-800 dark:text-stone-400",
};

function formatTime(isoStr) {
  const d = new Date(isoStr);
  return d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true });
}

function formatDate(isoStr) {
  const d = new Date(isoStr);
  const today = new Date().toDateString();
  const yesterday = new Date(Date.now() - 86400000).toDateString();
  if (d.toDateString() === today) return "Today";
  if (d.toDateString() === yesterday) return "Yesterday";
  return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

function groupByDate(sessions) {
  const groups = {};
  sessions.forEach((s) => {
    const key = new Date(s.completedAt).toDateString();
    if (!groups[key]) groups[key] = { label: formatDate(s.completedAt), items: [] };
    groups[key].items.push(s);
  });
  return Object.values(groups);
}

export default function LogPanel({ refreshKey }) {
  const sessions = getSessions();
  const groups = groupByDate(sessions);

  if (!sessions.length) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center animate-fade-in">
        <div className="text-4xl mb-4">📖</div>
        <p className="font-display text-xl text-stone-500 dark:text-stone-400 italic">No sessions yet</p>
        <p className="text-sm text-stone-400 dark:text-stone-500 mt-1">Complete your first Pomodoro to see it here</p>
      </div>
    );
  }

  return (
    <div className="space-y-5 animate-fade-in">
      {groups.map((group, gi) => (
        <div key={gi}>
          <div className="flex items-center gap-3 mb-3">
            <h3 className="text-xs font-mono font-medium text-stone-400 dark:text-stone-500 uppercase tracking-wider">
              {group.label}
            </h3>
            <div className="flex-1 h-px bg-stone-100 dark:bg-stone-800" />
            <span className="text-xs font-mono text-stone-400 dark:text-stone-500">
              {group.items.reduce((sum, s) => sum + s.durationMins, 0)}m
            </span>
          </div>

          <div className="space-y-2">
            {group.items.map((s) => (
              <div key={s.id} className="card px-4 py-3 flex items-center gap-3 hover:border-stone-300 dark:hover:border-stone-700 transition-colors">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={`subject-chip border-0 text-xs ${SUBJECT_COLORS[s.subject] || SUBJECT_COLORS.Other}`}>
                      {s.subject}
                    </span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="font-mono text-sm font-medium text-stone-700 dark:text-stone-300">
                    {s.durationMins} min
                  </div>
                  <div className="font-mono text-xs text-stone-400 dark:text-stone-500">
                    {formatTime(s.completedAt)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
