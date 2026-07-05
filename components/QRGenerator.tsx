"use client";

import { useState, useMemo } from "react";
import {
  QRConfig,
  QRType,
  QRData,
  URLData,
  defaultConfig,
} from "@/lib/qr-types";
import { encodeQRData } from "@/lib/qr-encode";
import InputTypeSelector from "./InputTypeSelector";
import ColorPicker from "./ColorPicker";
import QRPreview from "./QRPreview";
import ExportButtons from "./ExportButtons";

export default function QRGenerator() {
  const [config, setConfig] = useState<QRConfig>(defaultConfig);
  const [showSettings, setShowSettings] = useState(true);

  const encodedValue = useMemo(() => {
    return encodeQRData(config.data, config.type);
  }, [config.data, config.type]);

  const handleTypeChange = (type: QRType, data: QRData) => {
    setConfig((prev) => ({ ...prev, type, data }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-indigo-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-violet-500/25">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  QR Code Generator
                </h1>
                <p className="text-xs text-gray-500">
                  Create beautiful QR codes instantly
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <svg
                className="w-6 h-6 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Panel - Controls */}
          <div
            className={`flex-1 space-y-6 ${
              showSettings ? "block" : "hidden lg:block"
            }`}
          >
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-violet-100 rounded-lg flex items-center justify-center text-violet-600 text-sm font-bold">
                  1
                </span>
                Content Type
              </h2>
              <InputTypeSelector
                type={config.type}
                data={config.data}
                onChange={handleTypeChange}
              />
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600 text-sm font-bold">
                  2
                </span>
                Customize
              </h2>

              <ColorPicker
                foreground={config.foreground}
                background={config.background}
                onForegroundChange={(fg) =>
                  setConfig((prev) => ({ ...prev, foreground: fg }))
                }
                onBackgroundChange={(bg) =>
                  setConfig((prev) => ({ ...prev, background: bg }))
                }
              />

              <div className="mt-6 space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-800 uppercase tracking-wider mb-2">
                    Frame Style
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {(
                      ["none", "rounded", "square", "bubble"] as const
                    ).map((style) => (
                      <button
                        key={style}
                        onClick={() =>
                          setConfig((prev) => ({ ...prev, frameStyle: style }))
                        }
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                          config.frameStyle === style
                            ? "bg-violet-600 text-white shadow-md"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {style.charAt(0).toUpperCase() + style.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                {config.frameStyle !== "none" && (
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 uppercase tracking-wider mb-1.5">
                      Frame Text
                    </label>
                    <input
                      type="text"
                      value={config.frameText}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          frameText: e.target.value,
                        }))
                      }
                      placeholder="Scan me!"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all text-gray-800"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-semibold text-gray-800 uppercase tracking-wider mb-1.5">
                    QR Size
                  </label>
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min="150"
                      max="400"
                      step="10"
                      value={config.size}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          size: Number(e.target.value),
                        }))
                      }
                      className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-violet-600"
                    />
                    <span className="text-sm font-mono text-gray-600 w-16 text-right">
                      {config.size}px
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-800 uppercase tracking-wider mb-1.5">
                    Error Correction
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {(["L", "M", "Q", "H"] as const).map((level) => (
                      <button
                        key={level}
                        onClick={() =>
                          setConfig((prev) => ({
                            ...prev,
                            errorCorrection: level,
                          }))
                        }
                        className={`flex-1 min-w-[60px] py-2.5 rounded-xl text-sm font-medium transition-all ${
                          config.errorCorrection === level
                            ? "bg-violet-600 text-white shadow-md"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Higher = more error tolerance but denser QR
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel - Preview */}
          <div className="lg:w-[420px] flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 lg:sticky lg:top-24">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600 text-sm font-bold">
                  3
                </span>
                Preview
              </h2>

              <div className="flex justify-center py-6 bg-gray-50 rounded-xl mb-6">
                <QRPreview
                  value={encodedValue}
                  size={config.size}
                  foreground={config.foreground}
                  background={config.background}
                  frameText={config.frameText}
                  frameStyle={config.frameStyle}
                  errorCorrection={config.errorCorrection}
                />
              </div>

              <ExportButtons
                foreground={config.foreground}
                background={config.background}
              />

              <div className="mt-4 p-3 bg-gray-50 rounded-xl">
                <p className="text-xs text-gray-500 text-center">
                  Encoded content preview:
                </p>
                <p className="text-xs text-gray-700 text-center mt-1 font-mono break-all max-h-20 overflow-y-auto">
                  {encodedValue || "(empty)"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white/50 border-t border-gray-100 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-sm text-gray-500">
          QR Code Generator — Built with Next.js & qrcode.react
        </div>
      </footer>
    </div>
  );
}
