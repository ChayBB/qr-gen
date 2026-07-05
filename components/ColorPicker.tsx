"use client";

import { colorPresets } from "@/lib/qr-types";

interface Props {
  foreground: string;
  background: string;
  onForegroundChange: (color: string) => void;
  onBackgroundChange: (color: string) => void;
}

export default function ColorPicker({
  foreground,
  background,
  onForegroundChange,
  onBackgroundChange,
}: Props) {
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-gray-800 uppercase tracking-wider">
        Colors
      </h3>

      <div className="flex flex-wrap gap-3">
        <div className="flex-1 min-w-[140px]">
          <label className="block text-sm font-medium text-gray-600 mb-1.5">
            Foreground
          </label>
          <div className="flex items-center gap-2">
            <div className="relative">
              <input
                type="color"
                value={foreground}
                onChange={(e) => onForegroundChange(e.target.value)}
                className="w-10 h-10 rounded-lg border-2 border-gray-200 cursor-pointer appearance-none bg-transparent"
              />
            </div>
            <input
              type="text"
              value={foreground}
              onChange={(e) => onForegroundChange(e.target.value)}
              className="flex-1 px-3 py-2 rounded-lg border border-gray-200 text-sm font-mono text-gray-700 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none"
            />
          </div>
        </div>

        <div className="flex-1 min-w-[140px]">
          <label className="block text-sm font-medium text-gray-600 mb-1.5">
            Background
          </label>
          <div className="flex items-center gap-2">
            <div className="relative">
              <input
                type="color"
                value={background}
                onChange={(e) => onBackgroundChange(e.target.value)}
                className="w-10 h-10 rounded-lg border-2 border-gray-200 cursor-pointer appearance-none bg-transparent"
              />
            </div>
            <input
              type="text"
              value={background}
              onChange={(e) => onBackgroundChange(e.target.value)}
              className="flex-1 px-3 py-2 rounded-lg border border-gray-200 text-sm font-mono text-gray-700 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none"
            />
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-600 mb-2">
          Presets
        </label>
        <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
          {colorPresets.map((preset) => (
            <button
              key={preset.name}
              onClick={() => {
                onForegroundChange(preset.fg);
                onBackgroundChange(preset.bg);
              }}
              className="group relative"
              title={preset.name}
            >
              <div className="w-8 h-8 rounded-lg border-2 border-gray-200 overflow-hidden shadow-sm group-hover:shadow-md transition-shadow">
                <div
                  className="w-full h-full relative"
                  style={{ background: preset.bg }}
                >
                  <div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{ color: preset.fg }}
                  >
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                      <rect x="3" y="3" width="7" height="7" rx="1" />
                      <rect x="14" y="3" width="7" height="7" rx="1" />
                      <rect x="3" y="14" width="7" height="7" rx="1" />
                      <rect x="14" y="14" width="4" height="4" rx="1" />
                    </svg>
                  </div>
                </div>
              </div>
              {foreground === preset.fg && background === preset.bg && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-violet-500 rounded-full border-2 border-white" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
