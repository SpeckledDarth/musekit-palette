"use client";

import { useState, useCallback, useEffect } from "react";
import { generateTailwindShades, isValidHex, getContrastColor } from "../lib/color-utils";
import type { PaletteSlot } from "../types";

interface ColorPaletteProps {
  baseColor: string;
  onColorChange: (color: string) => void;
  onCopy?: (hex: string) => void;
}

export function ColorPalette({ baseColor, onColorChange, onCopy }: ColorPaletteProps) {
  const [inputValue, setInputValue] = useState(baseColor.replace("#", ""));
  const [palettes, setPalettes] = useState<PaletteSlot[]>([
    { name: "Palette 1 (Blue)", baseColor, active: true },
    { name: "Palette 2 ()", baseColor: "", active: false },
    { name: "Palette 3 ()", baseColor: "", active: false },
  ]);

  useEffect(() => {
    setInputValue(baseColor.replace("#", ""));
  }, [baseColor]);

  const shades = generateTailwindShades(baseColor);

  const handleInputChange = useCallback(
    (value: string) => {
      setInputValue(value);
      const hex = value.startsWith("#") ? value : `#${value}`;
      if (isValidHex(hex) && hex.replace("#", "").length === 6) {
        onColorChange(hex);
        setPalettes((prev) =>
          prev.map((p) => (p.active ? { ...p, baseColor: hex } : p))
        );
      }
    },
    [onColorChange]
  );

  const copyToClipboard = (hex: string) => {
    navigator.clipboard.writeText(hex);
    onCopy?.(hex);
  };

  const selectPalette = (index: number) => {
    setPalettes((prev) =>
      prev.map((p, i) => ({ ...p, active: i === index }))
    );
    const selected = palettes[index];
    if (selected.baseColor) {
      onColorChange(selected.baseColor);
      setInputValue(selected.baseColor.replace("#", ""));
    }
  };

  return (
    <div data-testid="color-palette-section">
      <div className="flex items-center gap-4 mb-6 flex-wrap">
        {palettes.map((palette, i) => (
          <button
            key={i}
            data-testid={`palette-tab-${i}`}
            onClick={() => selectPalette(i)}
            className="text-sm font-medium px-4 py-2 rounded-md transition-colors"
            style={{
              backgroundColor: palette.active ? "var(--foreground-color)" : "transparent",
              color: palette.active ? "var(--background-color)" : "var(--muted-fg)",
            }}
          >
            {palette.name}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3 mb-6 flex-wrap">
        <div className="flex items-center gap-2">
          <div
            className="w-10 h-10 rounded-md"
            style={{ backgroundColor: baseColor, border: "1px solid var(--border-color)" }}
            data-testid="color-preview-swatch"
          />
          <div
            className="flex items-center rounded-md"
            style={{
              backgroundColor: "var(--card-bg)",
              border: "1px solid var(--border-color)",
            }}
          >
            <span className="pl-3 text-sm" style={{ color: "var(--muted-fg)" }}>#</span>
            <input
              data-testid="input-hex-color"
              type="text"
              value={inputValue}
              onChange={(e) => handleInputChange(e.target.value)}
              maxLength={6}
              className="w-24 bg-transparent px-2 py-2 text-sm font-mono focus:outline-none"
              placeholder="2200FF"
            />
          </div>
        </div>
      </div>

      <div className="flex gap-0 rounded-lg overflow-hidden" data-testid="shade-swatches">
        {shades.map(({ shade, hex }) => {
          const contrast = getContrastColor(hex);
          return (
            <button
              key={shade}
              data-testid={`swatch-${shade}`}
              onClick={() => copyToClipboard(`#${hex}`)}
              className="flex-1 flex flex-col items-center justify-end py-3 px-1 min-h-[100px] transition-transform hover:scale-105 hover:z-10 cursor-pointer"
              style={{ backgroundColor: `#${hex}`, color: contrast }}
              title={`Click to copy #${hex}`}
            >
              <span className="text-[10px] font-mono opacity-80">{hex}</span>
              <span className="text-xs font-semibold mt-1">{shade}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
