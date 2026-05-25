import { useState } from "react";
import { useDarkMode } from "./hooks/useDarkMode";
import { getSettings } from "./utils/storage";
import Header from "./components/Header";
import BottomNav from "./components/BottomNav";
import TimerPanel from "./components/TimerPanel";
import LogPanel from "./components/LogPanel";
import StatsPanel from "./components/StatsPanel";
import SettingsPanel from "./components/SettingsPanel";

export default function App() {
  const [tab, setTab] = useState("timer");
  const [refreshKey, setRefreshKey] = useState(0);
  const [settings, setSettings] = useState(getSettings);
  const [dark, setDark] = useDarkMode();

  const refresh = () => setRefreshKey((k) => k + 1);

  return (
    <div className="min-h-screen bg-cream-50 dark:bg-stone-950 transition-colors duration-300">
      {/* Max-width container for desktop centering */}
      <div className="max-w-md mx-auto relative min-h-screen flex flex-col">
        <Header refreshKey={refreshKey} />

        {/* Main content area */}
        <main className="flex-1 px-4 pb-28 overflow-y-auto">
          {tab === "timer" && (
            <TimerPanel
              settings={settings}
              onSessionSaved={() => { refresh(); }}
            />
          )}
          {tab === "log" && <LogPanel refreshKey={refreshKey} />}
          {tab === "stats" && <StatsPanel refreshKey={refreshKey} />}
          {tab === "settings" && (
            <SettingsPanel
              settings={settings}
              onSettingsChange={setSettings}
              dark={dark}
              onDarkToggle={() => setDark((d) => !d)}
            />
          )}
        </main>

        <BottomNav active={tab} onChange={setTab} />
      </div>
    </div>
  );
}
