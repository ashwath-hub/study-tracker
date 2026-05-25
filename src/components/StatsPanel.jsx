import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
} from "recharts";
import { getSessionsLast7Days, getSubjectBreakdown, getSessions, getStreak } from "../utils/storage";

const SUBJECT_COLORS_HEX = {
  Biology: "#2d6030",
  Chemistry: "#1d4ed8",
  Math: "#c2410c",
  Physics: "#7c3aed",
  Other: "#6b7280",
};

function StatCard({ label, value, sub }) {
  return (
    <div className="card p-4 text-center">
      <div className="font-mono text-2xl font-medium text-stone-800 dark:text-stone-100">{value}</div>
      <div className="text-xs text-stone-400 dark:text-stone-500 font-medium uppercase tracking-wider mt-1">{label}</div>
      {sub && <div className="text-xs text-stone-400 dark:text-stone-500 mt-0.5">{sub}</div>}
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg px-3 py-2 shadow-lg">
        <p className="font-mono text-xs text-stone-500 dark:text-stone-400">{label}</p>
        <p className="font-mono text-sm font-medium text-stone-800 dark:text-stone-100">{payload[0].value} min</p>
      </div>
    );
  }
  return null;
};

export default function StatsPanel({ refreshKey }) {
  const weekData = getSessionsLast7Days();
  const breakdown = getSubjectBreakdown();
  const sessions = getSessions();
  const streak = getStreak();

  const totalMins = sessions.reduce((sum, s) => sum + s.durationMins, 0);
  const totalHours = (totalMins / 60).toFixed(1);
  const todayData = weekData[weekData.length - 1];
  const avgMins = sessions.length
    ? Math.round(weekData.reduce((s, d) => s + d.mins, 0) / 7)
    : 0;

  const maxMins = Math.max(...weekData.map((d) => d.mins), 1);

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard label="Streak" value={`🔥 ${streak.count}`} sub="days" />
        <StatCard label="Total hours" value={totalHours} sub={`${sessions.length} sessions`} />
        <StatCard label="Today" value={`${todayData?.mins || 0}m`} sub={`${todayData?.sessions || 0} sessions`} />
        <StatCard label="Daily avg" value={`${avgMins}m`} sub="last 7 days" />
      </div>

      {/* Week bar chart */}
      <div className="card p-4">
        <h3 className="text-xs font-mono font-medium text-stone-400 dark:text-stone-500 uppercase tracking-wider mb-4">
          This week
        </h3>
        <ResponsiveContainer width="100%" height={140}>
          <BarChart data={weekData} barSize={28} margin={{ top: 0, right: 0, left: -24, bottom: 0 }}>
            <XAxis
              dataKey="label"
              tick={{ fontSize: 11, fontFamily: "DM Mono", fill: "currentColor" }}
              className="text-stone-400 dark:text-stone-500"
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 10, fontFamily: "DM Mono", fill: "currentColor" }}
              className="text-stone-300 dark:text-stone-600"
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(0,0,0,0.04)" }} />
            <Bar dataKey="mins" radius={[4, 4, 0, 0]}>
              {weekData.map((entry, index) => (
                <Cell
                  key={index}
                  fill={entry.mins === maxMins && entry.mins > 0 ? "#2d6030" : "#d1d5db"}
                  className={entry.mins === 0 ? "dark:fill-stone-700" : ""}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Subject breakdown */}
      {breakdown.length > 0 && (
        <div className="card p-4">
          <h3 className="text-xs font-mono font-medium text-stone-400 dark:text-stone-500 uppercase tracking-wider mb-4">
            By subject
          </h3>
          <div className="space-y-3">
            {breakdown.map((item) => {
              const pct = Math.round((item.mins / totalMins) * 100);
              const color = SUBJECT_COLORS_HEX[item.subject] || SUBJECT_COLORS_HEX.Other;
              return (
                <div key={item.subject}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-stone-700 dark:text-stone-300 font-medium">{item.subject}</span>
                    <span className="font-mono text-xs text-stone-400 dark:text-stone-500">{item.mins}m · {pct}%</span>
                  </div>
                  <div className="h-1.5 bg-stone-100 dark:bg-stone-800 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${pct}%`, background: color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {sessions.length === 0 && (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <p className="text-4xl mb-3">📊</p>
          <p className="font-display text-lg text-stone-500 dark:text-stone-400 italic">No data yet</p>
          <p className="text-xs text-stone-400 dark:text-stone-500 mt-1">Stats appear after your first session</p>
        </div>
      )}
    </div>
  );
}
