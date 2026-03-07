"use client";

import { useState, useCallback } from "react";

export function usePalette(initialColor: string = "#2200FF") {
  const [baseColor, setBaseColor] = useState(initialColor);

  const updateColor = useCallback((color: string) => {
    const normalized = color.startsWith("#") ? color.toUpperCase() : `#${color.toUpperCase()}`;
    setBaseColor(normalized);
  }, []);

  return { baseColor, updateColor };
}
