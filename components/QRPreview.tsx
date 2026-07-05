"use client";

import { useRef } from "react";
import { QRCodeSVG } from "qrcode.react";

interface Props {
  value: string;
  size: number;
  foreground: string;
  background: string;
  frameText: string;
  frameStyle: "none" | "rounded" | "square" | "bubble";
  errorCorrection: "L" | "M" | "Q" | "H";
}

export default function QRPreview({
  value,
  size,
  foreground,
  background,
  frameText,
  frameStyle,
  errorCorrection,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  const frameClasses = {
    none: "",
    rounded: "rounded-2xl border-4",
    square: "border-4",
    bubble: "rounded-[2rem] border-4",
  };

  return (
    <div
      ref={containerRef}
      id="qr-export-container"
      className="inline-flex flex-col items-center"
      style={{ background: "transparent" }}
    >
      <div
        className={`relative p-4 ${frameClasses[frameStyle]}`}
        style={{
          borderColor: frameStyle !== "none" ? foreground : "transparent",
          background: background,
        }}
      >
        {frameText && frameStyle !== "none" && (
          <div
            className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 text-xs font-bold whitespace-nowrap"
            style={{
              color: foreground,
              background: background,
            }}
          >
            {frameText}
          </div>
        )}

        <QRCodeSVG
          value={value || " "}
          size={size}
          fgColor={foreground}
          bgColor={background}
          level={errorCorrection}
          includeMargin={false}
        />

        {frameText && frameStyle !== "none" && (
          <div
            className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-3 py-0.5 text-xs font-bold whitespace-nowrap"
            style={{
              color: foreground,
              background: background,
            }}
          >
            {frameText}
          </div>
        )}
      </div>
    </div>
  );
}
