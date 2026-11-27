import React from 'react';
import {
  CheckSquare,
  Moon,
  RotateCcw,
  Sliders,
  Square,
  Sun,
} from 'lucide-react';
import {MonitoringScenario, Platform, ThemeMode} from '../types/crisis';

interface SettingsViewProps {
  themeMode: ThemeMode;
  onThemeModeChange: (mode: ThemeMode) => void;
  crisisThreshold: number;
  onCrisisThresholdChange: (val: number) => void;
  enabledPlatforms: Platform[];
  onTogglePlatform: (platform: Platform) => void;
  scenario: MonitoringScenario;
  onScenarioChange: (scenario: MonitoringScenario) => void;
  onResetAll: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  themeMode,
  onThemeModeChange,
  crisisThreshold,
  onCrisisThresholdChange,
  enabledPlatforms,
  onTogglePlatform,
  scenario,
  onScenarioChange,
  onResetAll,
}) => {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="rounded-2xl bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl border border-sky-200/70 dark:border-slate-800 p-4 sm:p-6 space-y-6 shadow-[0_8px_30px_rgba(37,99,235,0.05)]">
        <div className="border-b border-slate-100 dark:border-slate-800 pb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-lg font-bold text-slate-900 dark:text-white">
              Pengaturan Sistem
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Atur mode tampilan terang/gelap, ambang batas peringatan krisis, dan
              sumber data media sosial.
            </p>
          </div>
          <button
            type="button"
            onClick={onResetAll}
            className="px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-400 rounded-xl transition-colors inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Kembalikan Pengaturan Awal</span>
          </button>
        </div>

        {/* Light / Dark Mode Switch */}
        <div className="space-y-3">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            Mode Tampilan (Terang & Gelap)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onThemeModeChange('light')}
              className={`p-4 rounded-xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                themeMode === 'light'
                  ? 'bg-sky-50 border-blue-500 text-blue-900 shadow-sm'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                <Sun className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold">Mode Terang</p>
                <p className="text-xs opacity-75">
                  Tampilan cerah putih, icy blue, dan lavender (Direkomendasikan)
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onThemeModeChange('dark')}
              className={`p-4 rounded-xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                themeMode === 'dark'
                  ? 'bg-slate-800 border-sky-500 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-sky-400'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-950 text-sky-400 border border-sky-500/30 flex items-center justify-center shrink-0">
                <Moon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold">Mode Gelap</p>
                <p className="text-xs opacity-75">
                  Kontras rendah cahaya untuk pemantauan malam hari
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* Crisis Threshold */}
        <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="threshold-range"
              className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2"
            >
              <Sliders className="w-4 h-4 text-blue-600 dark:text-sky-400" />
              <span>Ambang Batas Peringatan Sentimen Negatif</span>
            </label>
            <span className="text-sm font-bold font-mono text-blue-700 dark:text-sky-400 tabular-nums">
              &gt; {crisisThreshold}%
            </span>
          </div>
          <input
            id="threshold-range"
            type="range"
            min={40}
            max={80}
            step={5}
            value={crisisThreshold}
            onChange={(e) => onCrisisThresholdChange(Number(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Standar penanganan menetapkan peringatan krisis aktif apabila sentimen
            negatif melebihi 60% atau isu menjadi topik tren krisis.
          </p>
        </div>

        {/* Enabled Social Sources */}
        <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            Sumber Data Media Sosial yang Dipantau
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {(['Instagram', 'TikTok', 'X'] as Platform[]).map((platform) => {
              const active = enabledPlatforms.includes(platform);
              return (
                <button
                  key={platform}
                  type="button"
                  onClick={() => onTogglePlatform(platform)}
                  className={`p-3.5 rounded-xl border text-left flex items-center gap-2.5 text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400'
                  }`}
                >
                  {active ? (
                    <CheckSquare className="w-4 h-4 shrink-0" />
                  ) : (
                    <Square className="w-4 h-4 shrink-0" />
                  )}
                  <span>{platform}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Monitoring Scenario Switch */}
        <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            Kondisi Data Pemantauan Aktif
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onScenarioChange('crisis')}
              className={`px-4 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                scenario === 'crisis'
                  ? 'bg-blue-600 border-blue-600 text-white'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400'
              }`}
            >
              Kondisi Krisis (65% Negatif)
            </button>
            <button
              type="button"
              onClick={() => onScenarioChange('normal')}
              className={`px-4 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                scenario === 'normal'
                  ? 'bg-blue-600 border-blue-600 text-white'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400'
              }`}
            >
              Kondisi Terkendali (20% Negatif)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
