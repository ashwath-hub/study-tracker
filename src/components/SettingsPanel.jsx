import { saveSettings } from "../utils/storage";

function RangeInput({ label, value, min, max, step = 1, onChange, unit = "min" }) {
  return (
    <div className="card p-4">
      <div className="flex justify-between items-center mb-3">
        <label className="text-sm font-medium text-stone-700 dark:text-stone-300">{label}</label>
        <span className="font-mono text-sm text-forest-600 dark:text-forest-400 font-medium">
          {value} {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1.5 bg-stone-200 dark:bg-stone-700 rounded-full appearance-none cursor-pointer
                   [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4
                   [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full
                   [&::-webkit-slider-thumb]:bg-forest-600 [&::-webkit-slider-thumb]:cursor-pointer
                   [&::-webkit-slider-thumb]:shadow-sm"
      />
      <div className="flex justify-between mt-1">
        <span className="font-mono text-xs text-stone-300 dark:text-stone-600">{min}</span>
        <span className="font-mono text-xs text-stone-300 dark:text-stone-600">{max}</span>
      </div>
    </div>
  );
}

export default function SettingsPanel({ settings, onSettingsChange, dark, onDarkToggle }) {
  const update = (key, value) => {
    const next = { ...settings, [key]: value };
    onSettingsChange(next);
    saveSettings(next);
  };

  return (
    <div className="space-y-4 animate-fade-in">
      <h2 className="font-display text-lg text-stone-600 dark:text-stone-400 italic">Preferences</h2>

      {/* Dark mode toggle */}
      <div className="card p-4 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-stone-700 dark:text-stone-300">Dark mode</p>
          <p className="text-xs text-stone-400 dark:text-stone-500 mt-0.5">Easy on the eyes at night</p>
        </div>
        <button
          onClick={onDarkToggle}
          className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${dark ? "bg-forest-600" : "bg-stone-300 dark:bg-stone-600"}`}
          role="switch"
          aria-checked={dark}
        >
          <span
            className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${dark ? "translate-x-5" : "translate-x-0"}`}
          />
        </button>
      </div>

      <h2 className="font-display text-lg text-stone-600 dark:text-stone-400 italic pt-2">Timer durations</h2>

      <RangeInput
        label="Focus session"
        value={settings.focusMins}
        min={5}
        max={60}
        step={5}
        onChange={(v) => update("focusMins", v)}
      />

      <RangeInput
        label="Short break"
        value={settings.breakMins}
        min={1}
        max={15}
        step={1}
        onChange={(v) => update("breakMins", v)}
      />

      <RangeInput
        label="Long break"
        value={settings.longBreakMins}
        min={5}
        max={30}
        step={5}
        onChange={(v) => update("longBreakMins", v)}
      />

      {/* About */}
      <div className="card p-4 mt-6">
        <p className="font-display text-base text-stone-600 dark:text-stone-400 italic mb-1">StudySprint</p>
        <p className="text-xs text-stone-400 dark:text-stone-500 leading-relaxed">
          A focused study tracker built for pre-med students. No ads, no accounts, no data leaves your device. 
          All data is saved locally in your browser.
        </p>
      </div>
    </div>
  );
}
