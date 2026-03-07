"use client";

import { useRef } from "react";
import { Download, Upload, RotateCcw } from "lucide-react";
import type { DesignTokens, GradientConfig } from "../types";

interface ExportImportProps {
  tokens: DesignTokens;
  gradientConfig: GradientConfig;
  baseColor: string;
  activePresetId: string | null;
  onImport: (config: {
    tokens?: Partial<DesignTokens>;
    gradientConfig?: Partial<GradientConfig>;
    baseColor?: string;
    presetId?: string | null;
  }) => void;
  onReset: () => void;
}

export function ExportImport({
  tokens,
  gradientConfig,
  baseColor,
  activePresetId,
  onImport,
  onReset,
}: ExportImportProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExport = () => {
    const config = {
      version: 1,
      baseColor,
      activePresetId,
      tokens,
      gradientConfig,
    };
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "musekit-palette-config.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const config = JSON.parse(event.target?.result as string);
        onImport({
          tokens: config.tokens,
          gradientConfig: config.gradientConfig,
          baseColor: config.baseColor,
          presetId: config.activePresetId ?? null,
        });
      } catch {
        alert("Invalid configuration file.");
      }
    };
    reader.readAsText(file);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="flex flex-col gap-2 pt-2">
      <div className="flex gap-2">
        <button
          onClick={handleExport}
          className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-medium transition-colors cursor-pointer"
          style={{
            backgroundColor: "var(--secondary-bg)",
            color: "var(--foreground-color)",
            border: "1px solid var(--border-color)",
          }}
          data-testid="btn-export-config"
        >
          <Download style={{ width: 14, height: 14 }} />
          Export Config
        </button>
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-medium transition-colors cursor-pointer"
          style={{
            backgroundColor: "var(--secondary-bg)",
            color: "var(--foreground-color)",
            border: "1px solid var(--border-color)",
          }}
          data-testid="btn-import-config"
        >
          <Upload style={{ width: 14, height: 14 }} />
          Import Config
        </button>
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleImport}
        className="hidden"
      />
      <button
        onClick={onReset}
        className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-medium transition-colors cursor-pointer"
        style={{
          backgroundColor: "transparent",
          color: "var(--status-danger)",
          border: "1px solid var(--status-danger)",
        }}
        data-testid="btn-reset-defaults"
      >
        <RotateCcw style={{ width: 14, height: 14 }} />
        Reset to Defaults
      </button>
    </div>
  );
}
