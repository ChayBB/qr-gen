import { QRData, WiFiData, VCardData, URLData, TextData } from "./qr-types";

export function encodeQRData(data: QRData, type: string): string {
  switch (type) {
    case "url":
      return (data as URLData).url;
    case "text":
      return (data as TextData).text;
    case "wifi":
      return encodeWiFi(data as WiFiData);
    case "vcard":
      return encodeVCard(data as VCardData);
    default:
      return "";
  }
}

function encodeWiFi(data: WiFiData): string {
  const { ssid, password, encryption } = data;
  const escapedSSID = ssid.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
  const escapedPassword = password.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
  return `WIFI:T:${encryption};S:${escapedSSID};P:${escapedPassword};;`;
}

function encodeVCard(data: VCardData): string {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${data.lastName};${data.firstName};;;`,
    `FN:${data.firstName} ${data.lastName}`,
  ];

  if (data.organization) lines.push(`ORG:${data.organization}`);
  if (data.title) lines.push(`TITLE:${data.title}`);
  if (data.phone) lines.push(`TEL;TYPE=CELL:${data.phone}`);
  if (data.email) lines.push(`EMAIL:${data.email}`);
  if (data.website) lines.push(`URL:${data.website}`);
  if (data.address) lines.push(`ADR;TYPE=WORK:;;${data.address};;;;`);

  lines.push("END:VCARD");
  return lines.join("\r\n");
}
