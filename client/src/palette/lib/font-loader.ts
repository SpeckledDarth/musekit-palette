"use client";

export const CURATED_FONTS = [
  "Inter",
  "Plus Jakarta Sans",
  "DM Sans",
  "Poppins",
  "Nunito",
  "Lato",
  "Merriweather",
  "Playfair Display",
  "Source Serif 4",
  "JetBrains Mono",
  "Space Grotesk",
  "Outfit",
] as const;

export type CuratedFont = (typeof CURATED_FONTS)[number];

const loadedFonts = new Set<string>();

export function loadGoogleFont(fontName: string): void {
  if (typeof document === "undefined") return;
  if (loadedFonts.has(fontName)) return;

  const linkId = `google-font-${fontName.replace(/\s+/g, "-").toLowerCase()}`;
  if (document.getElementById(linkId)) {
    loadedFonts.add(fontName);
    return;
  }

  const encoded = fontName.replace(/\s+/g, "+");
  const link = document.createElement("link");
  link.id = linkId;
  link.rel = "stylesheet";
  link.href = `https://fonts.googleapis.com/css2?family=${encoded}:wght@300;400;500;600;700&display=swap`;
  document.head.appendChild(link);
  loadedFonts.add(fontName);
}

export function loadMultipleFonts(fonts: string[]): void {
  fonts.forEach(loadGoogleFont);
}
