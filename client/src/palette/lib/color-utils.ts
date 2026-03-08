export function hexToHSL(hex: string): { h: number; s: number; l: number } {
  hex = hex.replace("#", "");
  if (hex.length === 3) {
    hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
  }
  const r = parseInt(hex.substring(0, 2), 16) / 255;
  const g = parseInt(hex.substring(2, 4), 16) / 255;
  const b = parseInt(hex.substring(4, 6), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      case b:
        h = ((r - g) / d + 4) / 6;
        break;
    }
  }

  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

export function hslToHex(h: number, s: number, l: number): string {
  s /= 100;
  l /= 100;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color)
      .toString(16)
      .padStart(2, "0");
  };
  return `${f(0)}${f(8)}${f(4)}`.toUpperCase();
}

export function generateTailwindShades(hex: string): { shade: number; hex: string }[] {
  const { h, s } = hexToHSL(hex);
  const shadeConfigs = [
    { shade: 50, l: 96 },
    { shade: 100, l: 90 },
    { shade: 200, l: 80 },
    { shade: 300, l: 68 },
    { shade: 400, l: 55 },
    { shade: 500, l: 45 },
    { shade: 600, l: 37 },
    { shade: 700, l: 29 },
    { shade: 800, l: 20 },
    { shade: 900, l: 12 },
    { shade: 950, l: 8 },
  ];

  return shadeConfigs.map(({ shade, l }) => ({
    shade,
    hex: hslToHex(h, Math.min(s, shade <= 100 ? s * 0.6 : shade >= 900 ? s * 0.7 : s), l),
  }));
}

export function isValidHex(hex: string): boolean {
  return /^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(hex);
}

export interface SemanticColors {
  success: string;
  warning: string;
  danger: string;
  info: string;
}

export function generateSemanticColors(primaryHex: string): SemanticColors {
  const { h, s, l } = hexToHSL(primaryHex);

  const clampedL = Math.max(35, Math.min(65, l));
  const clampedS = Math.max(40, Math.min(90, s));

  const successHue = 142;
  const warningHue = 38;
  const dangerHue = 4;

  const blendHue = (targetHue: number, weight: number) => {
    let diff = targetHue - h;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;
    return ((h + diff * weight) + 360) % 360;
  };

  const successH = blendHue(successHue, 0.85);
  const warningH = blendHue(warningHue, 0.85);
  const dangerH = blendHue(dangerHue, 0.85);
  const infoH = h;

  return {
    success: `#${hslToHex(Math.round(successH), clampedS, clampedL)}`,
    warning: `#${hslToHex(Math.round(warningH), clampedS, clampedL)}`,
    danger: `#${hslToHex(Math.round(dangerH), clampedS, clampedL)}`,
    info: `#${hslToHex(Math.round(infoH), clampedS, clampedL)}`,
  };
}

export function getContrastColor(hex: string): string {
  hex = hex.replace("#", "");
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? "#000000" : "#FFFFFF";
}
