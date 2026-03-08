"use client";

import { generateTailwindShades, getContrastColor, hexToHSL } from "../lib/color-utils";

interface ColorPaletteProps {
  baseColor: string;
  onCopy?: (hex: string) => void;
}

export function findClosestShade(baseColor: string, shades: { shade: number; hex: string }[]): number {
  const baseLightness = hexToHSL(baseColor).l;
  let closest = shades[0].shade;
  let minDiff = Infinity;
  for (const { shade, hex } of shades) {
    const diff = Math.abs(hexToHSL(hex).l - baseLightness);
    if (diff < minDiff) {
      minDiff = diff;
      closest = shade;
    }
  }
  return closest;
}

export function ColorPalette({ baseColor, onCopy }: ColorPaletteProps) {
  const shades = generateTailwindShades(baseColor);
  const closestShade = findClosestShade(baseColor, shades);
  const baseHex = baseColor.replace("#", "").toUpperCase();

  const displayShades = shades.map((s) =>
    s.shade === closestShade ? { ...s, hex: baseHex } : s
  );

  const copyToClipboard = (hex: string) => {
    navigator.clipboard.writeText(hex);
    onCopy?.(hex);
  };

  return (
    <div data-testid="color-palette-section">
      <div className="flex gap-0 rounded-lg overflow-x-auto" data-testid="shade-swatches">
        {displayShades.map(({ shade, hex }) => {
          const contrast = getContrastColor(hex);
          const isPrimary = shade === closestShade;
          return (
            <button
              key={shade}
              data-testid={`swatch-${shade}`}
              onClick={() => copyToClipboard(`#${hex}`)}
              className="relative flex-1 flex flex-col items-center justify-end py-3 px-1 min-w-[28px] min-h-[80px] sm:min-h-[100px] transition-transform hover:scale-105 hover:z-10 cursor-pointer group"
              style={{ backgroundColor: `#${hex}`, color: contrast }}
              title={`Click to copy #${hex}`}
            >
              {isPrimary && (
                <span
                  className="absolute top-3 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full"
                  style={{
                    backgroundColor: contrast,
                    boxShadow: "0 0 0 2px rgba(0,0,0,0.15)",
                  }}
                  data-testid="indicator-primary-shade"
                />
              )}
              <span className="text-[10px] font-mono opacity-80 hidden sm:inline group-hover:inline">{hex}</span>
              <span className="text-[9px] sm:text-xs font-semibold mt-1">{shade}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
