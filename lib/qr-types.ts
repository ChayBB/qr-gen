export type QRType = "url" | "text" | "wifi" | "vcard";

export interface URLData {
  url: string;
}

export interface TextData {
  text: string;
}

export interface WiFiData {
  ssid: string;
  password: string;
  encryption: "WPA" | "WEP" | "nopass";
}

export interface VCardData {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  organization: string;
  title: string;
  website: string;
  address: string;
}

export type QRData = URLData | TextData | WiFiData | VCardData;

export interface QRConfig {
  type: QRType;
  data: QRData;
  foreground: string;
  background: string;
  size: number;
  frameText: string;
  frameStyle: "none" | "rounded" | "square" | "bubble";
  errorCorrection: "L" | "M" | "Q" | "H";
}

export const defaultConfig: QRConfig = {
  type: "url",
  data: { url: "https://example.com" } as URLData,
  foreground: "#000000",
  background: "#ffffff",
  size: 300,
  frameText: "",
  frameStyle: "none",
  errorCorrection: "M",
};

export const colorPresets = [
  { name: "Classic", fg: "#000000", bg: "#ffffff" },
  { name: "Ocean", fg: "#0077b6", bg: "#caf0f8" },
  { name: "Sunset", fg: "#e63946", bg: "#fef3e2" },
  { name: "Forest", fg: "#2d6a4f", bg: "#d8f3dc" },
  { name: "Royal", fg: "#7b2cbf", bg: "#f0e6ff" },
  { name: "Fire", fg: "#ff6d00", bg: "#fff3e0" },
  { name: "Midnight", fg: "#03045e", bg: "#90e0ef" },
  { name: "Rose", fg: "#c9184a", bg: "#fff0f3" },
  { name: "Gold", fg: "#b08968", bg: "#fefae0" },
  { name: "Slate", fg: "#334155", bg: "#f1f5f9" },
];
