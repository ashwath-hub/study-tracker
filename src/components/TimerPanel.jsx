import { useState } from "react";
import { useTimer } from "../hooks/useTimer";
import { saveSession, updateStreak } from "../utils/storage";
import ProgressRing from "./ProgressRing";

const SUBJECTS = [
  { name: "Biology", color: "#2d6030", bg: "bg-forest-50 dark:bg-forest-950/30", border: "border-forest-200 dark:border-forest-800", text: "text-forest-700 dark:text-forest-400", active: "!bg-forest-600 !border-forest-600 !text-white" },
  { name: "Chemistry", color: "#1e40af", bg: "bg-blue-50 dark:bg-blue-950/30", border: "border-blue-200 dark:border-blue-800", text: "text-blue-700 dark:text-blue-400", active: "!bg-blue-700 !border-blue-700 !text-white" },
  { name: "Math", color: "#9a3412", bg: "bg-orange-50 dark:bg-orange-950/30", border: "border-orange-200 dark:border-orange-800", text: "text-orange-700 dark:text-orange-400", active: "!bg-orange-700 !border-orange-700 !text-white" },
  { name: "Physics", color: "#6b21a8", bg: "bg-purple-50 dark:bg-purple-950/30", border: "border-purple-200 dark:border-purple-800", text: "text-purple-700 dark:text-purple-400", active: "!bg-purple-700 !border-purple-700 !text-white" },
  { name: "Other", color: "#374151", bg: "bg-stone-100 dark:bg-stone-800/50", border: "border-stone-200 dark:border-stone-700", text: "text-stone-600 dark:text-stone-400", active: "!bg-stone-600 !border-stone-600 !text-white" },
];

const MODES = [
  { key: "focus", label: "Focus", mins: 25 },
  { key: "break", label: "Break", mins: 5 },
  { key: "longBreak", label: "Long break", mins: 15 },
];

function pad(n) { return String(n).padStart(2, "0"); }

export default function TimerPanel({ onSessionSaved, settings }) {
  const [subject, setSubject] = useState(SUBJECTS[0]);

  const { mode, timeLeft, isRunning, progress, sessionsCompleted, start, pause, reset, switchMode } = useTimer({
    focusMins: settings.focusMins,
    breakMins: settings.breakMins,
    onComplete: ({ durationMins, startedAt }) => {
      const session = {
        id: Date.now(),
        subject: subject.name,
        durationMins,
        startedAt,
        completedAt: new Date().toISOString(),
      };
      saveSession(session);
      updateStreak();
      onSessionSaved?.();
    },
  });

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const activeSubject = subject;

  const ringColor = mode === "focus" ? activeSubject.color : mode === "break" ? "#0f766e" : "#7c3aed";

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Mode selector */}
      <div className="flex gap-2 p-1 bg-stone-100 dark:bg-stone-800/60 rounded-xl">
        {MODES.map((m) => (
          <button
            key={m.key}
            onClick={() => switchMode(m.key)}
            className={`flex-1 py-2 text-xs font-mono font-medium rounded-lg transition-all duration-200 ${
              mode === m.key
                ? "bg-white dark:bg-stone-700 text-stone-800 dark:text-stone-100 shadow-sm"
                : "text-stone-500 dark:text-stone-400 hover:text-stone-700 dark:hover:text-stone-300"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Timer ring */}
      <div className="flex justify-center">
        <div
          className={`relative flex items-center justify-center ${isRunning && mode === "focus" ? "timer-glow" : ""}`}
          style={{ width: 220, height: 220 }}
        >
          <ProgressRing progress={progress} size={220} strokeWidth={8} color={ringColor} />

          <div className="text-center z-10">
            <div className="font-mono text-5xl font-medium tracking-tight text-stone-800 dark:text-stone-100 leading-none">
              {pad(mins)}:{pad(secs)}
            </div>
            <div className="mt-2 text-xs font-mono text-stone-400 dark:text-stone-500 uppercase tracking-widest">
              {mode === "focus" ? subject.name : mode === "break" ? "Rest" : "Long rest"}
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-3">
        <button onClick={reset} className="btn-ghost w-10 h-10 p-0 flex items-center justify-center rounded-full" title="Reset">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h5M20 20v-5h-5M4 9a9 9 0 0 1 15-6.7L20 4M20 15a9 9 0 0 1-15 6.7L4 20" />
          </svg>
        </button>

        <button
          onClick={isRunning ? pause : start}
          disabled={mode !== "focus" && !isRunning}
          style={{ background: isRunning ? "#b45309" : ringColor }}
          className="w-16 h-16 rounded-full text-white flex items-center justify-center shadow-lg active:scale-95 transition-all duration-150 disabled:opacity-40"
        >
          {isRunning ? (
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
            </svg>
          ) : (
            <svg className="w-6 h-6 ml-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>

        <div className="w-10 h-10 flex items-center justify-center">
          <span className="font-mono text-xs text-stone-400 dark:text-stone-500">
            {sessionsCompleted > 0 && `×${sessionsCompleted}`}
          </span>
        </div>
      </div>

      {/* Subject picker */}
      {mode === "focus" && (
        <div>
          <p className="text-xs text-stone-400 dark:text-stone-500 font-mono uppercase tracking-wider mb-2 text-center">Subject</p>
          <div className="flex flex-wrap gap-2 justify-center">
            {SUBJECTS.map((s) => (
              <button
                key={s.name}
                onClick={() => setSubject(s)}
                className={`subject-chip ${s.bg} ${s.border} ${s.text} ${subject.name === s.name ? s.active : "hover:opacity-80"}`}
              >
                {s.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Session count dot row */}
      <div className="flex items-center justify-center gap-1.5">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i < sessionsCompleted % 4
                ? "bg-forest-500 scale-110"
                : "bg-stone-200 dark:bg-stone-700"
            }`}
          />
        ))}
        <span className="ml-2 text-xs font-mono text-stone-400 dark:text-stone-500">
          {Math.floor(sessionsCompleted / 4) > 0 && `+${Math.floor(sessionsCompleted / 4)} cycles`}
        </span>
      </div>
    </div>
  );
}
