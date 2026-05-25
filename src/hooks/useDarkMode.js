import { useState, useEffect } from "react";
import { getSettings, saveSettings } from "../utils/storage";

export function useDarkMode() {
  const [dark, setDark] = useState(() => {
    const settings = getSettings();
    // Also respect system preference as default
    if (settings.darkMode !== undefined) return settings.darkMode;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    const settings = getSettings();
    saveSettings({ ...settings, darkMode: dark });
  }, [dark]);

  return [dark, setDark];
}
