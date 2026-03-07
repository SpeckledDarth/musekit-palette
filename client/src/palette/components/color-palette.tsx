"use client";

import { generateTailwindShades, getContrastColor } from "../lib/color-utils";

interface ColorPaletteProps {
  baseColor: string;
  onCopy?: (hex: string) => void;
}

export function ColorPalette({ baseColor, onCopy }: ColorPaletteProps) {
  const shades = generateTailwindShades(baseColor);

  const copyToClipboard = (hex: string) => {
    navigator.clipboard.writeText(hex);
    onCopy?.(hex);
  };

  return (
    <div data-testid="color-palette-section">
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
