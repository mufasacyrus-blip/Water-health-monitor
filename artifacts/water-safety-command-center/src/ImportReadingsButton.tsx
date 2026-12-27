import React, { useRef, useState } from "react";

export interface ImportedReadingData {
  sensors?: Array<{
    parameter?: string;
    name?: string;
    value?: number;
    reading?: number;
    unit?: string;
    status?: string;
    target?: string;
    trend?: number;
  }>;
  incidents?: unknown[];
  requests?: unknown[];
}

interface ImportReadingsButtonProps {
  onImport: (data: ImportedReadingData) => void;
}

export function ImportReadingsButton({ onImport }: ImportReadingsButtonProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed: ImportedReadingData = JSON.parse(String(e.target?.result));
        onImport(parsed);
        setStatusMsg("Readings imported!");
        setTimeout(() => setStatusMsg(null), 3000);
      } catch {
        setStatusMsg("Invalid .json file");
        setTimeout(() => setStatusMsg(null), 4000);
      }
    };
    reader.readAsText(file);
    event.target.value = "";
  };

  return (
    <div className="inline-flex items-center gap-2">
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        className="hidden"
        onChange={handleFileChange}
      />
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        className="px-3 py-2 rounded-lg bg-sky-700 hover:bg-sky-600 text-white text-xs font-medium transition-colors"
      >
        Import Readings
      </button>
      {statusMsg && (
        <span className="text-xs font-medium text-sky-200">{statusMsg}</span>
      )}
    </div>
  );
}
