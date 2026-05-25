import { useState, useEffect, useRef, useCallback } from "react";

/**
 * useTimer — manages Pomodoro countdown logic
 * Returns state + controls, keeps UI completely decoupled from timer engine
 */
export function useTimer({ focusMins = 25, breakMins = 5, onComplete } = {}) {
  const [mode, setMode] = useState("focus"); // 'focus' | 'break' | 'longBreak'
  const [timeLeft, setTimeLeft] = useState(focusMins * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);

  const intervalRef = useRef(null);
  const startTimeRef = useRef(null);

  // Recompute total seconds for current mode
  const totalSecs = useCallback(
    (m) => {
      if (m === "focus") return focusMins * 60;
      if (m === "break") return breakMins * 60;
      return 15 * 60; // long break
    },
    [focusMins, breakMins]
  );

  // Reset when settings change
  useEffect(() => {
    if (!isRunning) {
      setTimeLeft(totalSecs(mode));
    }
  }, [focusMins, breakMins]); // eslint-disable-line

  const tick = useCallback(() => {
    setTimeLeft((prev) => {
      if (prev <= 1) {
        clearInterval(intervalRef.current);
        setIsRunning(false);

        if (mode === "focus") {
          const newCount = sessionsCompleted + 1;
          setSessionsCompleted(newCount);
          onComplete?.({ durationMins: focusMins, startedAt: startTimeRef.current });

          // Auto-switch to break
          const nextMode = newCount % 4 === 0 ? "longBreak" : "break";
          setMode(nextMode);
          return totalSecs(nextMode);
        } else {
          setMode("focus");
          return totalSecs("focus");
        }
      }
      return prev - 1;
    });
  }, [mode, sessionsCompleted, focusMins, onComplete, totalSecs]);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(tick, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning, tick]);

  const start = () => {
    if (!isRunning) {
      startTimeRef.current = new Date().toISOString();
      setIsRunning(true);
    }
  };

  const pause = () => setIsRunning(false);

  const reset = () => {
    setIsRunning(false);
    clearInterval(intervalRef.current);
    setTimeLeft(totalSecs(mode));
  };

  const switchMode = (m) => {
    setIsRunning(false);
    clearInterval(intervalRef.current);
    setMode(m);
    setTimeLeft(totalSecs(m));
  };

  const progress = 1 - timeLeft / totalSecs(mode);

  return {
    mode,
    timeLeft,
    isRunning,
    progress,
    sessionsCompleted,
    start,
    pause,
    reset,
    switchMode,
  };
}
