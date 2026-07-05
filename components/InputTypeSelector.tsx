"use client";

import { QRType, QRData, URLData, TextData, WiFiData, VCardData } from "@/lib/qr-types";

interface Props {
  type: QRType;
  data: QRData;
  onChange: (type: QRType, data: QRData) => void;
}

const tabs: { type: QRType; label: string; icon: string }[] = [
  { type: "url", label: "URL", icon: "🔗" },
  { type: "text", label: "Text", icon: "📝" },
  { type: "wifi", label: "WiFi", icon: "📶" },
  { type: "vcard", label: "vCard", icon: "👤" },
];

export default function InputTypeSelector({ type, data, onChange }: Props) {
  const handleTypeChange = (newType: QRType) => {
    let newData: QRData;
    switch (newType) {
      case "url":
        newData = { url: "https://" } as URLData;
        break;
      case "text":
        newData = { text: "" } as TextData;
        break;
      case "wifi":
        newData = { ssid: "", password: "", encryption: "WPA" } as WiFiData;
        break;
      case "vcard":
        newData = {
          firstName: "",
          lastName: "",
          phone: "",
          email: "",
          organization: "",
          title: "",
          website: "",
          address: "",
        } as VCardData;
        break;
    }
    onChange(newType, newData);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.type}
            onClick={() => handleTypeChange(tab.type)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
              type === tab.type
                ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/25"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            <span className="text-lg">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-4">
        {type === "url" && (
          <URLInput
            data={data as URLData}
            onChange={(d) => onChange("url", d)}
          />
        )}
        {type === "text" && (
          <TextInput
            data={data as TextData}
            onChange={(d) => onChange("text", d)}
          />
        )}
        {type === "wifi" && (
          <WiFiInput
            data={data as WiFiData}
            onChange={(d) => onChange("wifi", d)}
          />
        )}
        {type === "vcard" && (
          <VCardInput
            data={data as VCardData}
            onChange={(d) => onChange("vcard", d)}
          />
        )}
      </div>
    </div>
  );
}

function URLInput({
  data,
  onChange,
}: {
  data: URLData;
  onChange: (d: URLData) => void;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">
        Website URL
      </label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          🔗
        </span>
        <input
          type="url"
          value={data.url}
          onChange={(e) => onChange({ url: e.target.value })}
          placeholder="https://example.com"
          className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all text-gray-800"
        />
      </div>
    </div>
  );
}

function TextInput({
  data,
  onChange,
}: {
  data: TextData;
  onChange: (d: TextData) => void;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">
        Text Content
      </label>
      <textarea
        value={data.text}
        onChange={(e) => onChange({ text: e.target.value })}
        placeholder="Enter your text here..."
        rows={3}
        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all resize-none text-gray-800"
      />
    </div>
  );
}

function WiFiInput({
  data,
  onChange,
}: {
  data: WiFiData;
  onChange: (d: WiFiData) => void;
}) {
  return (
    <div className="space-y-3">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Network Name (SSID)
        </label>
        <input
          type="text"
          value={data.ssid}
          onChange={(e) => onChange({ ...data, ssid: e.target.value })}
          placeholder="MyWiFiNetwork"
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all text-gray-800"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Password
        </label>
        <input
          type="text"
          value={data.password}
          onChange={(e) => onChange({ ...data, password: e.target.value })}
          placeholder="Enter password"
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all text-gray-800"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Encryption
        </label>
        <select
          value={data.encryption}
          onChange={(e) =>
            onChange({
              ...data,
              encryption: e.target.value as "WPA" | "WEP" | "nopass",
            })
          }
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all text-gray-800 bg-white"
        >
          <option value="WPA">WPA/WPA2</option>
          <option value="WEP">WEP</option>
          <option value="nopass">None (Open)</option>
        </select>
      </div>
    </div>
  );
}

function VCardInput({
  data,
  onChange,
}: {
  data: VCardData;
  onChange: (d: VCardData) => void;
}) {
  const update = (field: keyof VCardData, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          First Name
        </label>
        <input
          type="text"
          value={data.firstName}
          onChange={(e) => update("firstName", e.target.value)}
          placeholder="John"
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all text-gray-800"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Last Name
        </label>
        <input
          type="text"
          value={data.lastName}
          onChange={(e) => update("lastName", e.target.value)}
          placeholder="Doe"
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all text-gray-800"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Phone
        </label>
        <input
          type="tel"
          value={data.phone}
          onChange={(e) => update("phone", e.target.value)}
          placeholder="+1 234 567 890"
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all text-gray-800"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Email
        </label>
        <input
          type="email"
          value={data.email}
          onChange={(e) => update("email", e.target.value)}
          placeholder="john@example.com"
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all text-gray-800"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Organization
        </label>
        <input
          type="text"
          value={data.organization}
          onChange={(e) => update("organization", e.target.value)}
          placeholder="Company Inc."
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all text-gray-800"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Title
        </label>
        <input
          type="text"
          value={data.title}
          onChange={(e) => update("title", e.target.value)}
          placeholder="Software Engineer"
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all text-gray-800"
        />
      </div>
      <div className="sm:col-span-2">
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Website
        </label>
        <input
          type="url"
          value={data.website}
          onChange={(e) => update("website", e.target.value)}
          placeholder="https://example.com"
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all text-gray-800"
        />
      </div>
      <div className="sm:col-span-2">
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Address
        </label>
        <input
          type="text"
          value={data.address}
          onChange={(e) => update("address", e.target.value)}
          placeholder="123 Main St, City, Country"
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all text-gray-800"
        />
      </div>
    </div>
  );
}
