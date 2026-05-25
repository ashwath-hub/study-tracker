/**
 * SVG circular progress ring for the Pomodoro timer.
 * progress: 0–1 float
 */
export default function ProgressRing({ progress, size = 220, strokeWidth = 6, color = "#2d6030", bgColor }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - progress);

  return (
    <svg width={size} height={size} className="absolute inset-0" aria-hidden="true">
      {/* Background track */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={bgColor || "currentColor"}
        strokeWidth={strokeWidth}
        className="text-stone-100 dark:text-stone-800"
      />
      {/* Progress arc */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        className="progress-ring-circle"
      />
    </svg>
  );
}
