"use client";

import { useRef } from "react";
import { toPng, toSvg } from "html-to-image";

interface Props {
  foreground: string;
  background: string;
}

export default function ExportButtons({ foreground, background }: Props) {
  const handleExportPng = async () => {
    const container = document.getElementById("qr-export-container");
    if (!container) return;

    try {
      const dataUrl = await toPng(container, {
        quality: 1.0,
        pixelRatio: 4,
        backgroundColor: undefined,
      });

      const link = document.createElement("a");
      link.download = "qrcode.png";
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("Export PNG failed:", error);
    }
  };

  const handleExportSvg = async () => {
    const container = document.getElementById("qr-export-container");
    if (!container) return;

    try {
      const dataUrl = await toSvg(container, {
        backgroundColor: undefined,
      });

      const link = document.createElement("a");
      link.download = "qrcode.svg";
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("Export SVG failed:", error);
    }
  };

  return (
    <div className="flex flex-wrap gap-3">
      <button
        onClick={handleExportPng}
        className="flex-1 min-w-[120px] flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl font-medium shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/30 transition-all duration-200 active:scale-95"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
          />
        </svg>
        PNG
      </button>

      <button
        onClick={handleExportSvg}
        className="flex-1 min-w-[120px] flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl font-medium shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-200 active:scale-95"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
          />
        </svg>
        SVG
      </button>
    </div>
  );
}
