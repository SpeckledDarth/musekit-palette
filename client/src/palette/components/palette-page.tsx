"use client";

import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { Moon, Sun, Palette, PanelLeftClose, PanelLeft } from "lucide-react";
import { ThemeContext, useThemeState, useTheme } from "../hooks/useTheme";
import { usePalette } from "../hooks/usePalette";
import { generateTailwindShades, isValidHex, generateSemanticColors, getContrastColor } from "../lib/color-utils";
import { useSettings } from "../hooks/useSettings";
import { useGradientConfig } from "../hooks/useGradientConfig";
import { useStylePreset } from "../hooks/useStylePreset";
import type { DesignTokens } from "../types";
import { defaultDesignTokens, SHADOW_MAP } from "../types";
import { loadGoogleFont } from "../lib/font-loader";
import { ColorPalette, findClosestShade } from "./color-palette";
import { TokenControls } from "./token-controls";
import { SidebarAccordion } from "./sidebar-accordion";
import { GradientControls } from "./gradient-controls";
import { StylePresetGrid } from "./style-preset-grid";
import { FontSelector } from "./font-selector";
import { ExportImport } from "./export-import";
import { AccentRangeControl } from "./accent-range-control";
import { CssOutput } from "./css-output";
import { SelectControl, ToggleControl, RangeControl, TextInputControl } from "./setting-controls";
import { HeroSection } from "./examples/hero-section";
import { CategoriesGrid } from "./examples/categories-grid";
import { FinanceCards } from "./examples/finance-cards";
import { NewsletterList } from "./examples/newsletter-list";
import { ScheduleTimeline } from "./examples/schedule-timeline";
import { ProfileCard } from "./examples/profile-card";
import { RevenueChart } from "./examples/revenue-chart";
import { PricingPlans } from "./examples/pricing-plans";
import { TicketList } from "./examples/ticket-list";
import { CourseCards } from "./examples/course-cards";
import { StatsCards } from "./examples/stats-cards";
import { SettingsCards } from "./examples/settings-cards";
import { ButtonStates } from "./examples/button-states";
import { CalendarWidget } from "./examples/calendar-widget";
import { BookPreview } from "./examples/book-preview";
import { StatsChart } from "./examples/stats-chart";
import { TrendChart } from "./examples/trend-chart";
import { SvgIllustration } from "./examples/svg-illustration";
import { SemanticColors } from "./examples/semantic-colors";

const SIDEBAR_WIDTH = 300;


const MOBILE_TOKEN_DEFAULTS: Partial<Record<keyof DesignTokens, string>> = {
  cardPadding: "16px",
  cardRadius: "14px",
  h1FontSize: "28px",
  h2FontSize: "22px",
  h3FontSize: "14px",
  bodyFontSize: "14px",
  smallFontSize: "11px",
  spacingUnit: "12px",
  buttonPaddingX: "12px",
  buttonPaddingY: "6px",
  buttonFontSize: "13px",
  inputPaddingX: "10px",
  inputPaddingY: "6px",
  badgePaddingX: "8px",
};

function PalettePageInner({ embedded = false }: { embedded?: boolean }) {
  const { theme, toggleTheme } = useTheme();
  const { baseColor, updateColor } = usePalette("#2200FF");
  const { tokens, updateToken, resetTokens } = useSettings();
  const { gradientConfig, updateGradientConfig, resetGradientConfig } = useGradientConfig();
  const { activePresetId, applyPreset, clearPreset } = useStylePreset(updateToken, resetTokens);
  const [previewTheme, setPreviewTheme] = useState<"light" | "dark">("light");
  const [copyMessage, setCopyMessage] = useState<string | null>(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 1024 : true
  );
  const [sidebarOpen, setSidebarOpen] = useState(isDesktop);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 640 : false
  );
  const previewRef = useRef<HTMLDivElement>(null);
  const [hexInput, setHexInput] = useState(baseColor.replace("#", ""));

  const semanticColors = useMemo(() => generateSemanticColors(baseColor), [baseColor]);

  useEffect(() => {
    setHexInput(baseColor.replace("#", ""));
  }, [baseColor]);

  useEffect(() => {
    loadGoogleFont(tokens.bodyFont);
    loadGoogleFont(tokens.headingFont);
  }, [tokens.bodyFont, tokens.headingFont]);

  const handleHexInput = useCallback(
    (value: string) => {
      const cleaned = value.replace(/[^0-9A-Fa-f]/g, "").slice(0, 6);
      setHexInput(cleaned);
      const hex = `#${cleaned}`;
      if (cleaned.length === 6 && isValidHex(hex)) {
        updateColor(hex);
      }
    },
    [updateColor]
  );

  const handleColorPicker = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      updateColor(e.target.value);
    },
    [updateColor]
  );

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const handler = (e: MediaQueryListEvent) => {
      setIsDesktop(e.matches);
      if (!e.matches) setSidebarOpen(false);
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--palette-primary", baseColor);

    const r = (key: keyof DesignTokens): string => {
      const val = tokens[key] as string;
      if (isMobile && val === defaultDesignTokens[key] && key in MOBILE_TOKEN_DEFAULTS) {
        return MOBILE_TOKEN_DEFAULTS[key as keyof typeof MOBILE_TOKEN_DEFAULTS]!;
      }
      return val;
    };

    root.style.setProperty("--card-padding", r("cardPadding"));
    root.style.setProperty("--card-radius", r("cardRadius"));
    root.style.setProperty("--h1-font-size", r("h1FontSize"));
    root.style.setProperty("--h2-font-size", r("h2FontSize"));
    root.style.setProperty("--h3-font-size", r("h3FontSize"));
    root.style.setProperty("--body-font-size", r("bodyFontSize"));
    root.style.setProperty("--small-font-size", r("smallFontSize"));
    root.style.setProperty("--spacing-unit", r("spacingUnit"));
    root.style.setProperty("--border-width", tokens.borderWidth);
    root.style.setProperty("--body-font", `'${tokens.bodyFont}', sans-serif`);
    root.style.setProperty("--heading-font", `'${tokens.headingFont}', sans-serif`);
    root.style.setProperty("--shadow-style", SHADOW_MAP[tokens.shadowStyle] || SHADOW_MAP.subtle);
    root.style.setProperty("--letter-spacing", tokens.letterSpacing);
    root.style.setProperty("--line-height", tokens.lineHeight);

    root.style.setProperty("--button-radius", tokens.buttonRadius);
    root.style.setProperty("--button-padding-x", r("buttonPaddingX"));
    root.style.setProperty("--button-padding-y", r("buttonPaddingY"));
    root.style.setProperty("--button-font-size", r("buttonFontSize"));
    root.style.setProperty("--input-radius", tokens.inputRadius);
    root.style.setProperty("--input-border-width", tokens.inputBorderWidth);
    root.style.setProperty("--input-padding-x", r("inputPaddingX"));
    root.style.setProperty("--input-padding-y", r("inputPaddingY"));
    root.style.setProperty("--input-font-size", tokens.inputFontSize);
    root.style.setProperty("--badge-radius", tokens.badgeRadius);
    root.style.setProperty("--badge-padding-x", r("badgePaddingX"));
    root.style.setProperty("--badge-padding-y", tokens.badgePaddingY);
    root.style.setProperty("--transition-duration", tokens.transitionDuration);
    root.style.setProperty("--transition-easing", tokens.transitionEasing);

    root.style.setProperty("--status-success", semanticColors.success);
    root.style.setProperty("--status-warning", semanticColors.warning);
    root.style.setProperty("--status-danger", semanticColors.danger);
    root.style.setProperty("--status-info", semanticColors.info);

    const shades = generateTailwindShades(baseColor);
    const closest = findClosestShade(baseColor, shades);
    shades.forEach(({ shade, hex }) => {
      const value = shade === closest ? baseColor : `#${hex}`;
      root.style.setProperty(`--palette-${shade}`, value);
    });

    const primaryIsBright = getContrastColor(baseColor) === "#000000";
    root.style.setProperty("--text-on-primary", primaryIsBright ? "var(--palette-950)" : "var(--palette-50)");
    root.style.setProperty("--icon-on-primary", primaryIsBright ? "var(--palette-950)" : "var(--palette-50)");
    root.style.setProperty("--text-heading-primary", primaryIsBright ? "var(--palette-50)" : "var(--palette-900)");

    const VALID_SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
    const nearestShade = (n: number) => VALID_SHADES.reduce((prev, curr) =>
      Math.abs(curr - n) < Math.abs(prev - n) ? curr : prev
    );
    const rangeMin = Math.max(50, Number(tokens.accentRangeMin) || 300);
    const rangeMax = Math.min(950, Math.max(rangeMin, Number(tokens.accentRangeMax) || 700));
    const rangeSpan = rangeMax - rangeMin;
    for (let i = 0; i < 5; i++) {
      const target = rangeMin + (rangeSpan * i) / 4;
      const shade = nearestShade(target);
      root.style.setProperty(`--accent-rand-${i + 1}`, `var(--palette-${shade})`);
    }
    const chartPrimary = nearestShade(rangeMin + rangeSpan * 0.75);
    const chartSecondary = nearestShade(rangeMin + rangeSpan * 0.5);
    const chartTertiary = nearestShade(rangeMin + rangeSpan * 0.25);
    root.style.setProperty("--chart-primary", `var(--palette-${chartPrimary})`);
    root.style.setProperty("--chart-secondary", `var(--palette-${chartSecondary})`);
    root.style.setProperty("--chart-tertiary", `var(--palette-${chartTertiary})`);

    if (previewRef.current) {
      for (let i = 0; i < 5; i++) {
        const target = rangeMin + (rangeSpan * i) / 4;
        const shade = nearestShade(target);
        previewRef.current.style.setProperty(`--accent-rand-${i + 1}`, `var(--palette-${shade})`);
      }
      previewRef.current.style.setProperty("--chart-primary", `var(--palette-${chartPrimary})`);
      previewRef.current.style.setProperty("--chart-secondary", `var(--palette-${chartSecondary})`);
      previewRef.current.style.setProperty("--chart-tertiary", `var(--palette-${chartTertiary})`);
    }

    const shiftStopLighter = (shade: number, minStepFromPrev?: number): number => {
      const idx = VALID_SHADES.indexOf(nearestShade(shade));
      if (idx <= 0) return VALID_SHADES[0];
      let lighterIdx = Math.max(0, idx - 2);
      if (minStepFromPrev !== undefined) {
        const prevIdx = VALID_SHADES.indexOf(minStepFromPrev);
        if (prevIdx >= 0 && lighterIdx <= prevIdx) {
          lighterIdx = Math.min(prevIdx + 1, VALID_SHADES.length - 1);
        }
      }
      return VALID_SHADES[lighterIdx];
    };

    let gradFill: string;
    let gradFillText: string;
    let gradFillDark: string;
    let gradFillTextDark: string;
    if (gradientConfig.enabled && gradientConfig.stops.length >= 2) {
      const gradStops = gradientConfig.stops.map((s) => `var(--palette-${s})`).join(", ");
      gradFill = `linear-gradient(${gradientConfig.angle}deg, ${gradStops})`;
      gradFillText = `linear-gradient(90deg, ${gradStops})`;
      let prevShade: number | undefined;
      const darkShades = gradientConfig.stops.map((s) => {
        const shifted = shiftStopLighter(s, prevShade);
        prevShade = shifted;
        return shifted;
      });
      const darkStops = darkShades.map((s) => `var(--palette-${s})`).join(", ");
      gradFillDark = `linear-gradient(${gradientConfig.angle}deg, ${darkStops})`;
      gradFillTextDark = `linear-gradient(90deg, ${darkStops})`;
    } else {
      gradFill = "var(--surface-primary-strong)";
      gradFillText = "var(--surface-primary-strong)";
      gradFillDark = "var(--surface-primary-strong)";
      gradFillTextDark = "var(--surface-primary-strong)";
    }

    const isRootDark = theme === "dark";
    root.style.setProperty("--gradient-fill", isRootDark ? gradFillDark : gradFill);
    root.style.setProperty("--gradient-fill-text", isRootDark ? gradFillTextDark : gradFillText);

    const rootBg = isRootDark ? tokens.bgDark : tokens.bgLight;
    root.style.setProperty("--background-color", rootBg);

    if (previewRef.current) {
      const isPreviewDark = previewTheme === "dark";
      previewRef.current.style.setProperty("--gradient-fill", isPreviewDark ? gradFillDark : gradFill);
      previewRef.current.style.setProperty("--gradient-fill-text", isPreviewDark ? gradFillTextDark : gradFillText);
      const previewBg = isPreviewDark ? tokens.bgDark : tokens.bgLight;
      previewRef.current.style.setProperty("--background-color", previewBg);
      previewRef.current.style.setProperty("--text-on-primary", primaryIsBright ? "var(--palette-950)" : "var(--palette-50)");
      previewRef.current.style.setProperty("--icon-on-primary", primaryIsBright ? "var(--palette-950)" : "var(--palette-50)");
      previewRef.current.style.setProperty("--text-heading-primary", primaryIsBright ? "var(--palette-50)" : "var(--palette-900)");
    }

    const hoverTransformMap: Record<string, string> = {
      lift: "translateY(-2px)",
      glow: "none",
      scale: "scale(1.02)",
      none: "none",
    };
    const hoverShadowMap: Record<string, string> = {
      lift: "0 4px 12px rgba(0,0,0,0.1)",
      glow: `0 0 12px ${baseColor}40`,
      scale: "none",
      none: "none",
    };
    root.style.setProperty("--hover-transform", hoverTransformMap[tokens.hoverEffect] || "none");
    root.style.setProperty("--hover-shadow", hoverShadowMap[tokens.hoverEffect] || "none");
    root.style.setProperty("--focus-ring-width", `${tokens.focusRingWidth}px`);
    root.style.setProperty("--click-scale", tokens.buttonClickFeedback ? "0.97" : "1");

    const densityGapMap: Record<string, string> = { compact: "0.5rem", default: "1rem", spacious: "1.5rem" };
    const sectionSpacingMap: Record<string, string> = { compact: "2rem", default: "3.5rem", spacious: "5rem" };
    root.style.setProperty("--content-density-gap", densityGapMap[tokens.contentDensity] || "1rem");
    root.style.setProperty("--section-spacing-val", sectionSpacingMap[tokens.sectionSpacing] || "3.5rem");
    root.style.setProperty("--container-max-width", tokens.containerMaxWidth);

    root.style.setProperty("--table-stripe-opacity", tokens.tableStyle === "striped" ? "0.04" : "0");
    root.style.setProperty("--table-border-opacity", tokens.tableRowBorders ? "1" : "0");

    const depthMap: Record<string, string> = { subtle: "2%", default: "4%", deep: "8%" };
    const accentSatMap: Record<string, string> = { muted: "70%", default: "100%", vivid: "130%" };
    root.style.setProperty("--dark-depth-offset", depthMap[tokens.darkCardDepth] || "4%");
    root.style.setProperty("--dark-accent-saturation", accentSatMap[tokens.darkAccentBrightness] || "100%");

    const chartBarSizeMap: Record<string, string> = { thin: "12", default: "20", thick: "32" };
    const chartBarRadiusMap: Record<string, string> = { none: "0", sm: "2", md: "4" };
    root.style.setProperty("--chart-bar-size", chartBarSizeMap[tokens.chartBarThickness] || "20");
    root.style.setProperty("--chart-bar-radius", chartBarRadiusMap[tokens.chartBarRadius] || "2");
    root.style.setProperty("--chart-line-width", tokens.chartLineWidth);

    const dividerMap: Record<string, string> = { line: "solid", gradient: "none", none: "none" };
    root.style.setProperty("--divider-style", dividerMap[tokens.dividerStyle] || "solid");
    if (tokens.dividerStyle === "gradient") {
      root.style.setProperty("--divider-color", "transparent");
    } else if (tokens.dividerStyle === "none") {
      root.style.setProperty("--divider-color", "transparent");
    } else {
      root.style.setProperty("--divider-color", "var(--border-color)");
    }

    root.style.setProperty("--skeleton-animation", tokens.skeletonStyle);

    if (tokens.smoothScroll) {
      document.documentElement.classList.add("smooth-scroll");
    } else {
      document.documentElement.classList.remove("smooth-scroll");
    }

    document.body.classList.add('ready');
  }, [tokens, baseColor, gradientConfig, theme, previewTheme, semanticColors, isMobile]);

  const handleCopy = (hex: string) => {
    setCopyMessage(`${hex} copied!`);
    setTimeout(() => setCopyMessage(null), 2000);
  };

  const handleImport = (config: {
    tokens?: Partial<typeof tokens>;
    gradientConfig?: Partial<typeof gradientConfig>;
    baseColor?: string;
    presetId?: string | null;
  }) => {
    if (config.tokens) {
      (Object.keys(config.tokens) as (keyof typeof tokens)[]).forEach((key) => {
        const val = config.tokens![key];
        if (val !== undefined) updateToken(key, val as string);
      });
    }
    if (config.gradientConfig) {
      updateGradientConfig(config.gradientConfig);
    }
    if (config.baseColor && isValidHex(config.baseColor)) {
      updateColor(config.baseColor);
    }
    if (config.presetId) {
      applyPreset(config.presetId);
    }
  };

  const handleReset = () => {
    clearPreset();
    resetGradientConfig();
  };

  const renderControls = () => (
    <>
      <div
        className="px-4 py-3.5 shrink-0"
        style={{ borderBottom: "1px solid var(--border-color)" }}
      >
        <p
          className="text-[10px] font-semibold uppercase tracking-wider mb-1"
          style={{ color: "var(--muted-fg)" }}
        >
          1. Brand Colors
        </p>
        <p
          className="text-[10px] mb-2.5"
          style={{ color: "var(--muted-fg)" }}
        >
          Primary Color
        </p>
        <div className="flex items-center gap-2.5" data-testid="accordion-color">
          <div
            className="w-10 h-10 rounded-md cursor-pointer relative flex-shrink-0"
            style={{ backgroundColor: baseColor, border: "1px solid var(--border-color)" }}
            data-testid="color-preview-swatch"
          >
            <input
              type="color"
              value={baseColor}
              onChange={handleColorPicker}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
              data-testid="input-color-picker"
            />
          </div>
          <div
            className="flex items-center rounded-md flex-1"
            style={{
              backgroundColor: "var(--card-bg)",
              border: "1px solid var(--border-color)",
            }}
          >
            <span className="pl-3 text-sm" style={{ color: "var(--muted-fg)" }}>#</span>
            <input
              data-testid="input-hex-color"
              type="text"
              value={hexInput}
              onChange={(e) => handleHexInput(e.target.value)}
              onPaste={(e) => {
                e.preventDefault();
                const pasted = e.clipboardData.getData("text").replace("#", "").trim();
                handleHexInput(pasted);
              }}
              maxLength={6}
              className="w-full bg-transparent px-2 py-2 text-sm font-mono focus:outline-none"
              style={{ color: "var(--foreground-color)" }}
              placeholder="2200FF"
            />
          </div>
        </div>
      </div>

      <div className="px-2">
        <SidebarAccordion title="Gradients" testId="accordion-gradient">
          <GradientControls
            gradientConfig={gradientConfig}
            onUpdate={updateGradientConfig}
            baseColor={baseColor}
          />
        </SidebarAccordion>

        <SidebarAccordion title="Style Preset" testId="accordion-style-preset">
          <p
            className="text-[10px] mb-3"
            style={{ color: "var(--muted-fg)" }}
          >
            Choose the visual identity that matches your brand.
          </p>
          <StylePresetGrid
            activePresetId={activePresetId}
            onSelectPreset={applyPreset}
          />
        </SidebarAccordion>

        <SidebarAccordion title="Fonts" testId="accordion-fonts">
          <FontSelector
            bodyFont={tokens.bodyFont}
            headingFont={tokens.headingFont}
            onUpdateBodyFont={(v) => updateToken("bodyFont", v)}
            onUpdateHeadingFont={(v) => updateToken("headingFont", v)}
          />
        </SidebarAccordion>

        <SidebarAccordion title="Status Colors" testId="accordion-status-colors">
          <p
            className="text-[10px] mb-3"
            style={{ color: "var(--muted-fg)" }}
          >
            Auto-generated from your primary color for visual harmony.
          </p>
          <div className="grid grid-cols-2 gap-2">
            {([
              { label: "Success", color: semanticColors.success },
              { label: "Warning", color: semanticColors.warning },
              { label: "Danger", color: semanticColors.danger },
              { label: "Info", color: semanticColors.info },
            ] as const).map((item) => (
              <div key={item.label} className="flex items-center gap-2" data-testid={`swatch-status-${item.label.toLowerCase()}`}>
                <div
                  className="w-6 h-6 rounded-md flex-shrink-0"
                  style={{ backgroundColor: item.color, border: "1px solid var(--border-color)" }}
                />
                <div className="min-w-0">
                  <p className="text-[10px] font-medium" style={{ color: "var(--foreground-color)" }}>
                    {item.label}
                  </p>
                  <p className="text-[9px] font-mono" style={{ color: "var(--muted-fg)" }}>
                    {item.color}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </SidebarAccordion>

        <SidebarAccordion title="Advanced Overrides" testId="accordion-overrides">
          <p
            className="text-[10px] mb-3"
            style={{ color: "var(--muted-fg)" }}
          >
            Fine-tune individual settings. These override the values set by your style preset.
          </p>

          <SidebarAccordion title="Accent Colors" testId="accordion-accent-colors">
            <AccentRangeControl
              min={tokens.accentRangeMin}
              max={tokens.accentRangeMax}
              baseColor={baseColor}
              onUpdate={(newMin, newMax) => {
                updateToken("accentRangeMin", newMin);
                updateToken("accentRangeMax", newMax);
              }}
            />
          </SidebarAccordion>

          <SidebarAccordion title="Typography Scale" testId="accordion-typography">
            <TokenControls
              tokens={tokens}
              onUpdateToken={updateToken}
              section="typography"
            />
          </SidebarAccordion>

          <SidebarAccordion title="Cards & Containers" testId="accordion-cards">
            <TokenControls
              tokens={tokens}
              onUpdateToken={updateToken}
              section="cards"
            />
          </SidebarAccordion>

          <SidebarAccordion title="Buttons" testId="accordion-buttons">
            <TokenControls
              tokens={tokens}
              onUpdateToken={updateToken}
              section="buttons"
            />
          </SidebarAccordion>

          <SidebarAccordion title="Inputs" testId="accordion-inputs">
            <TokenControls
              tokens={tokens}
              onUpdateToken={updateToken}
              section="inputs"
            />
          </SidebarAccordion>

          <SidebarAccordion title="Badges" testId="accordion-badges">
            <TokenControls
              tokens={tokens}
              onUpdateToken={updateToken}
              section="badges"
            />
          </SidebarAccordion>

          <SidebarAccordion title="Transitions" testId="accordion-transitions">
            <TokenControls
              tokens={tokens}
              onUpdateToken={updateToken}
              section="transitions"
            />
          </SidebarAccordion>

          <SidebarAccordion title="Surfaces & Backgrounds" testId="accordion-surfaces">
            <div className="flex flex-col gap-3">
              <div>
                <p
                  className="text-[10px] font-medium uppercase tracking-wider mb-1.5"
                  style={{ color: "var(--muted-fg)" }}
                >
                  Light Background
                </p>
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-8 h-8 rounded-md cursor-pointer relative flex-shrink-0"
                    style={{ backgroundColor: tokens.bgLight, border: "1px solid var(--border-color)" }}
                    data-testid="bg-light-swatch"
                  >
                    <input
                      type="color"
                      value={tokens.bgLight}
                      onChange={(e) => updateToken("bgLight", e.target.value)}
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                      data-testid="input-bg-light-picker"
                    />
                  </div>
                  <div
                    className="flex items-center rounded-md flex-1"
                    style={{
                      backgroundColor: "var(--card-bg)",
                      border: "1px solid var(--border-color)",
                    }}
                  >
                    <span className="pl-2.5 text-xs" style={{ color: "var(--muted-fg)" }}>#</span>
                    <input
                      data-testid="input-bg-light-hex"
                      type="text"
                      value={tokens.bgLight.replace("#", "").toUpperCase()}
                      onChange={(e) => {
                        const cleaned = e.target.value.replace(/[^0-9A-Fa-f]/g, "").slice(0, 6);
                        if (cleaned.length === 6) {
                          updateToken("bgLight", `#${cleaned}`);
                        }
                      }}
                      maxLength={6}
                      className="w-full bg-transparent px-1.5 py-1.5 text-xs font-mono focus:outline-none"
                      style={{ color: "var(--foreground-color)" }}
                      placeholder="FFFFFF"
                    />
                  </div>
                </div>
              </div>
              <div>
                <p
                  className="text-[10px] font-medium uppercase tracking-wider mb-1.5"
                  style={{ color: "var(--muted-fg)" }}
                >
                  Dark Background
                </p>
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-8 h-8 rounded-md cursor-pointer relative flex-shrink-0"
                    style={{ backgroundColor: tokens.bgDark, border: "1px solid var(--border-color)" }}
                    data-testid="bg-dark-swatch"
                  >
                    <input
                      type="color"
                      value={tokens.bgDark}
                      onChange={(e) => updateToken("bgDark", e.target.value)}
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                      data-testid="input-bg-dark-picker"
                    />
                  </div>
                  <div
                    className="flex items-center rounded-md flex-1"
                    style={{
                      backgroundColor: "var(--card-bg)",
                      border: "1px solid var(--border-color)",
                    }}
                  >
                    <span className="pl-2.5 text-xs" style={{ color: "var(--muted-fg)" }}>#</span>
                    <input
                      data-testid="input-bg-dark-hex"
                      type="text"
                      value={tokens.bgDark.replace("#", "").toUpperCase()}
                      onChange={(e) => {
                        const cleaned = e.target.value.replace(/[^0-9A-Fa-f]/g, "").slice(0, 6);
                        if (cleaned.length === 6) {
                          updateToken("bgDark", `#${cleaned}`);
                        }
                      }}
                      maxLength={6}
                      className="w-full bg-transparent px-1.5 py-1.5 text-xs font-mono focus:outline-none"
                      style={{ color: "var(--foreground-color)" }}
                      placeholder="000000"
                    />
                  </div>
                </div>
              </div>
            </div>
          </SidebarAccordion>

          <SidebarAccordion title="Spacing" testId="accordion-spacing">
            <TokenControls
              tokens={tokens}
              onUpdateToken={updateToken}
              section="spacing"
            />
          </SidebarAccordion>
        </SidebarAccordion>

        <SidebarAccordion title="CSS Output" testId="accordion-css-output">
          <CssOutput
            tokens={tokens}
            baseColor={baseColor}
            semanticColors={semanticColors}
          />
        </SidebarAccordion>

        <SidebarAccordion title="Interactive States" testId="section-interactive">
          <SelectControl
            label="Hover Effect"
            tokenKey="hoverEffect"
            value={tokens.hoverEffect}
            options={[
              { value: "lift", label: "Lift" },
              { value: "glow", label: "Glow" },
              { value: "scale", label: "Scale" },
              { value: "none", label: "None" },
            ]}
            onChange={updateToken}
          />
          <SelectControl
            label="Focus Ring Width"
            tokenKey="focusRingWidth"
            value={tokens.focusRingWidth}
            options={[
              { value: "1", label: "1px" },
              { value: "2", label: "2px" },
              { value: "3", label: "3px" },
            ]}
            onChange={updateToken}
          />
          <ToggleControl label="Button Click Feedback" tokenKey="buttonClickFeedback" checked={tokens.buttonClickFeedback} onChange={updateToken} />
          <ToggleControl label="Card Click Feedback" tokenKey="cardClickFeedback" checked={tokens.cardClickFeedback} onChange={updateToken} />
          <ToggleControl label="Page Transition Fade" tokenKey="pageTransitionFade" checked={tokens.pageTransitionFade} onChange={updateToken} />
        </SidebarAccordion>

        <SidebarAccordion title="Dark Mode" testId="section-dark-mode">
          <SelectControl
            label="Dark Mode"
            tokenKey="darkModeOption"
            value={tokens.darkModeOption}
            options={[
              { value: "user-choice", label: "User Choice" },
              { value: "force-light", label: "Force Light" },
              { value: "force-dark", label: "Force Dark" },
            ]}
            onChange={updateToken}
          />
          <SelectControl
            label="Card Depth"
            tokenKey="darkCardDepth"
            value={tokens.darkCardDepth}
            options={[
              { value: "subtle", label: "Subtle" },
              { value: "default", label: "Default" },
              { value: "deep", label: "Deep" },
            ]}
            onChange={updateToken}
          />
          <SelectControl
            label="Accent Brightness"
            tokenKey="darkAccentBrightness"
            value={tokens.darkAccentBrightness}
            options={[
              { value: "muted", label: "Muted" },
              { value: "default", label: "Default" },
              { value: "vivid", label: "Vivid" },
            ]}
            onChange={updateToken}
          />
        </SidebarAccordion>

        <SidebarAccordion title="Data Visualization" testId="section-charts">
          <SelectControl
            label="Bar Thickness"
            tokenKey="chartBarThickness"
            value={tokens.chartBarThickness}
            options={[
              { value: "thin", label: "Thin" },
              { value: "default", label: "Default" },
              { value: "thick", label: "Thick" },
            ]}
            onChange={updateToken}
          />
          <SelectControl
            label="Bar Radius"
            tokenKey="chartBarRadius"
            value={tokens.chartBarRadius}
            options={[
              { value: "none", label: "None" },
              { value: "sm", label: "Small" },
              { value: "md", label: "Medium" },
            ]}
            onChange={updateToken}
          />
          <SelectControl
            label="Line Width"
            tokenKey="chartLineWidth"
            value={tokens.chartLineWidth}
            options={[
              { value: "1", label: "1px" },
              { value: "2", label: "2px" },
              { value: "3", label: "3px" },
            ]}
            onChange={updateToken}
          />
          <SelectControl
            label="Line Curve"
            tokenKey="chartLineCurve"
            value={tokens.chartLineCurve}
            options={[
              { value: "monotone", label: "Smooth" },
              { value: "linear", label: "Linear" },
              { value: "step", label: "Step" },
            ]}
            onChange={updateToken}
          />
          <ToggleControl label="Show Dots" tokenKey="chartDots" checked={tokens.chartDots} onChange={updateToken} />
          <SelectControl
            label="Grid Lines"
            tokenKey="chartGridLines"
            value={tokens.chartGridLines}
            options={[
              { value: "visible", label: "Visible" },
              { value: "hidden", label: "Hidden" },
            ]}
            onChange={updateToken}
          />
          <SelectControl
            label="Grid Style"
            tokenKey="chartGridStyle"
            value={tokens.chartGridStyle}
            options={[
              { value: "dashed", label: "Dashed" },
              { value: "solid", label: "Solid" },
            ]}
            onChange={updateToken}
          />
          <ToggleControl label="Area Fill" tokenKey="chartAreaFill" checked={tokens.chartAreaFill} onChange={updateToken} />
          <RangeControl
            label="Area Opacity"
            tokenKey="chartAreaOpacity"
            value={tokens.chartAreaOpacity}
            min={0}
            max={1}
            step={0.1}
            onChange={updateToken}
          />
          <SelectControl
            label="Color Strategy"
            tokenKey="chartColorStrategy"
            value={tokens.chartColorStrategy}
            options={[
              { value: "monochromatic", label: "Monochromatic" },
              { value: "complementary", label: "Complementary" },
              { value: "multi", label: "Multi-color" },
            ]}
            onChange={updateToken}
          />
        </SidebarAccordion>

        <SidebarAccordion title="Tables" testId="section-tables">
          <SelectControl
            label="Table Style"
            tokenKey="tableStyle"
            value={tokens.tableStyle}
            options={[
              { value: "striped", label: "Striped" },
              { value: "clean", label: "Clean" },
            ]}
            onChange={updateToken}
          />
          <ToggleControl label="Row Borders" tokenKey="tableRowBorders" checked={tokens.tableRowBorders} onChange={updateToken} />
          <SelectControl
            label="Header Style"
            tokenKey="tableHeaderStyle"
            value={tokens.tableHeaderStyle}
            options={[
              { value: "bold", label: "Bold" },
              { value: "subtle", label: "Subtle" },
            ]}
            onChange={updateToken}
          />
        </SidebarAccordion>

        <SidebarAccordion title="Forms" testId="section-forms">
          <SelectControl
            label="Label Position"
            tokenKey="labelPosition"
            value={tokens.labelPosition}
            options={[
              { value: "above", label: "Above" },
              { value: "floating", label: "Floating" },
            ]}
            onChange={updateToken}
          />
          <SelectControl
            label="Required Indicator"
            tokenKey="requiredFieldIndicator"
            value={tokens.requiredFieldIndicator}
            options={[
              { value: "asterisk", label: "Asterisk (*)" },
              { value: "text", label: "Text (Required)" },
              { value: "border", label: "Border" },
            ]}
            onChange={updateToken}
          />
          <SelectControl
            label="Error Style"
            tokenKey="errorMessageStyle"
            value={tokens.errorMessageStyle}
            options={[
              { value: "inline", label: "Inline" },
              { value: "tooltip", label: "Tooltip" },
            ]}
            onChange={updateToken}
          />
        </SidebarAccordion>

        <SidebarAccordion title="Loading States" testId="section-loading">
          <SelectControl
            label="Skeleton Style"
            tokenKey="skeletonStyle"
            value={tokens.skeletonStyle}
            options={[
              { value: "pulse", label: "Pulse" },
              { value: "shimmer", label: "Shimmer" },
              { value: "static", label: "Static" },
            ]}
            onChange={updateToken}
          />
          <SelectControl
            label="Empty State"
            tokenKey="emptyStateStyle"
            value={tokens.emptyStateStyle}
            options={[
              { value: "illustration", label: "Illustration" },
              { value: "icon-only", label: "Icon Only" },
            ]}
            onChange={updateToken}
          />
        </SidebarAccordion>

        <SidebarAccordion title="Notifications" testId="section-notifications">
          <SelectControl
            label="Toast Position"
            tokenKey="toastPosition"
            value={tokens.toastPosition}
            options={[
              { value: "top-right", label: "Top Right" },
              { value: "top-center", label: "Top Center" },
              { value: "bottom-right", label: "Bottom Right" },
              { value: "bottom-center", label: "Bottom Center" },
            ]}
            onChange={updateToken}
          />
        </SidebarAccordion>

        <SidebarAccordion title="Accessibility" testId="section-a11y">
          <ToggleControl label="Contrast Enforcement" tokenKey="contrastEnforcement" checked={tokens.contrastEnforcement} onChange={updateToken} />
          <ToggleControl label="Respect Reduced Motion" tokenKey="respectReducedMotion" checked={tokens.respectReducedMotion} onChange={updateToken} />
        </SidebarAccordion>

        <SidebarAccordion title="Print" testId="section-print">
          <ToggleControl label="Print Styles" tokenKey="printStyles" checked={tokens.printStyles} onChange={updateToken} />
        </SidebarAccordion>

        <SidebarAccordion title="Scroll & Page" testId="section-scroll">
          <ToggleControl label="Smooth Scroll" tokenKey="smoothScroll" checked={tokens.smoothScroll} onChange={updateToken} />
          <ToggleControl label="Scroll to Top Button" tokenKey="scrollToTopButton" checked={tokens.scrollToTopButton} onChange={updateToken} />
        </SidebarAccordion>

        <SidebarAccordion title="Layout" testId="section-layout">
          <SelectControl
            label="Content Density"
            tokenKey="contentDensity"
            value={tokens.contentDensity}
            options={[
              { value: "compact", label: "Compact" },
              { value: "default", label: "Default" },
              { value: "spacious", label: "Spacious" },
            ]}
            onChange={updateToken}
          />
          <SelectControl
            label="Section Spacing"
            tokenKey="sectionSpacing"
            value={tokens.sectionSpacing}
            options={[
              { value: "compact", label: "Compact" },
              { value: "default", label: "Default" },
              { value: "spacious", label: "Spacious" },
            ]}
            onChange={updateToken}
          />
          <TextInputControl
            label="Max Width"
            tokenKey="containerMaxWidth"
            value={tokens.containerMaxWidth}
            placeholder="e.g. 1280px"
            onChange={updateToken}
          />
          <SelectControl
            label="Page Header"
            tokenKey="pageHeaderStyle"
            value={tokens.pageHeaderStyle}
            options={[
              { value: "large", label: "Large" },
              { value: "compact", label: "Compact" },
            ]}
            onChange={updateToken}
          />
          <ToggleControl label="Sticky Header" tokenKey="stickyHeader" checked={tokens.stickyHeader} onChange={updateToken} />
        </SidebarAccordion>

        <SidebarAccordion title="Divider" testId="section-divider">
          <SelectControl
            label="Divider Style"
            tokenKey="dividerStyle"
            value={tokens.dividerStyle}
            options={[
              { value: "line", label: "Line" },
              { value: "gradient", label: "Gradient" },
              { value: "none", label: "None" },
            ]}
            onChange={updateToken}
          />
        </SidebarAccordion>
      </div>
    </>
  );

  const renderExportImport = () => (
    <ExportImport
      tokens={tokens}
      gradientConfig={gradientConfig}
      baseColor={baseColor}
      activePresetId={activePresetId}
      onImport={handleImport}
      onReset={handleReset}
    />
  );

  const renderPreviewThemeToggle = () => (
    <div className="flex items-center justify-end gap-4 mb-6 flex-wrap">
      <div
        className="flex items-center gap-0 rounded-lg p-1"
        role="group"
        aria-label="Preview theme"
        style={{ backgroundColor: "var(--secondary-bg)" }}
      >
        <button
          onClick={() => setPreviewTheme("light")}
          className="px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer"
          style={{
            backgroundColor: previewTheme === "light" ? "var(--background-color)" : "transparent",
            color: previewTheme === "light" ? "var(--foreground-color)" : "var(--muted-fg)",
            boxShadow: previewTheme === "light" ? "0 1px 2px rgba(0,0,0,0.05)" : "none",
          }}
          data-testid="button-preview-light"
        >
          Light
        </button>
        <button
          onClick={() => setPreviewTheme("dark")}
          className="px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer"
          style={{
            backgroundColor: previewTheme === "dark" ? "var(--background-color)" : "transparent",
            color: previewTheme === "dark" ? "var(--foreground-color)" : "var(--muted-fg)",
            boxShadow: previewTheme === "dark" ? "0 1px 2px rgba(0,0,0,0.05)" : "none",
          }}
          data-testid="button-preview-dark"
        >
          Dark
        </button>
      </div>
    </div>
  );

  const renderExamples = () => (
    <div
      ref={previewRef}
      className={`rounded-xl ${previewTheme === "dark" ? "palette-preview-dark" : "palette-preview-light"}`}
      style={{
        border: "1px solid var(--border-color)",
        backgroundColor: "var(--background-color)",
        fontFamily: "var(--body-font)",
        letterSpacing: "var(--letter-spacing)",
        lineHeight: "var(--line-height)",
        padding: "var(--card-padding, 24px)",
      }}
      data-testid="examples-preview-area"
    >
      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 [&>div>*]:h-full"
        style={{ gap: "var(--spacing-unit, 16px)" }}
      >
        <div>
          <HeroSection primaryColor={baseColor} />
        </div>
        <div>
          <CategoriesGrid primaryColor={baseColor} />
        </div>
        <div>
          <FinanceCards primaryColor={baseColor} />
        </div>
        <div>
          <NewsletterList primaryColor={baseColor} />
        </div>
        <div>
          <ScheduleTimeline primaryColor={baseColor} />
        </div>
        <div>
          <ProfileCard primaryColor={baseColor} />
        </div>
        <div>
          <RevenueChart primaryColor={baseColor} />
        </div>
        <div className="md:col-span-2">
          <PricingPlans primaryColor={baseColor} />
        </div>
        <div>
          <TicketList primaryColor={baseColor} />
        </div>
        <div className="md:col-span-2">
          <CourseCards primaryColor={baseColor} />
        </div>
        <div className="md:col-span-2 lg:col-span-3">
          <StatsCards primaryColor={baseColor} />
        </div>
        <div className="md:col-span-2">
          <SettingsCards primaryColor={baseColor} />
        </div>
        <div>
          <SemanticColors primaryColor={baseColor} />
        </div>
        <div>
          <ButtonStates primaryColor={baseColor} />
        </div>
        <div className="md:col-span-2">
          <CalendarWidget primaryColor={baseColor} />
        </div>
        <div>
          <TrendChart primaryColor={baseColor} />
        </div>
        <div>
          <SvgIllustration primaryColor={baseColor} />
        </div>
        <div>
          <BookPreview primaryColor={baseColor} />
        </div>
        <div>
          <StatsChart primaryColor={baseColor} />
        </div>
      </div>
    </div>
  );

  if (embedded) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            {!sidebarOpen && (
              <button
                onClick={() => setSidebarOpen(true)}
                className="chrome-btn chrome-btn-icon"
                aria-label="Open sidebar"
                data-testid="button-sidebar-open"
              >
                <PanelLeft className="w-5 h-5" />
              </button>
            )}
            <Palette className="h-6 w-6 flex-shrink-0" style={{ color: baseColor }} />
            <div className="min-w-0">
              <h1 className="text-2xl font-bold">CSS Dashboard</h1>
              <p className="text-muted-foreground text-sm">
                Design system settings — single source of truth
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="chrome-btn chrome-btn-icon"
              aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
              data-testid="button-theme-toggle"
            >
              {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>
            {renderExportImport()}
          </div>
        </div>

        <div className="flex gap-6">
          {sidebarOpen && (
            <aside
              className="flex-shrink-0 flex flex-col"
              style={{
                width: SIDEBAR_WIDTH,
                borderRight: "1px solid var(--border-color)",
              }}
              data-testid="sidebar-tokens"
            >
              <div
                className="h-10 flex items-center justify-between px-4 shrink-0"
                style={{ borderBottom: "1px solid var(--border-color)" }}
              >
                <span className="text-xs font-semibold" style={{ color: "var(--foreground-color)" }}>
                  Settings
                </span>
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="chrome-btn chrome-btn-icon"
                  aria-label="Close sidebar"
                  data-testid="button-sidebar-close"
                >
                  <PanelLeftClose className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto" style={{ maxHeight: "calc(100vh - 220px)" }}>
                {renderControls()}
                <div className="px-4 pb-4">
                  {renderExportImport()}
                </div>
              </div>
            </aside>
          )}

          <div className="flex-1 min-w-0">
            <div className="space-y-8">
              <section>
                {renderPreviewThemeToggle()}
                <ColorPalette baseColor={baseColor} onCopy={handleCopy} />
              </section>
              <section>
                <h2 className="text-lg font-semibold mb-6" style={{ color: "var(--foreground-color)" }}>
                  Examples
                </h2>
                {renderExamples()}
              </section>
            </div>
          </div>
        </div>

        {copyMessage && (
          <div
            className="fixed top-20 right-4 z-50 px-4 py-2 rounded-md font-medium text-sm shadow-lg"
            style={{ backgroundColor: baseColor, color: "var(--contrast-high)" }}
            data-testid="toast-copy"
          >
            {copyMessage}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: "var(--background-color)" }}>
      <aside
        className="fixed top-0 left-0 h-full z-40 flex flex-col transition-transform duration-200 ease-in-out"
        style={{
          width: SIDEBAR_WIDTH,
          backgroundColor: "var(--background-color)",
          borderRight: "1px solid var(--border-color)",
          transform: sidebarOpen ? "translateX(0)" : `translateX(-${SIDEBAR_WIDTH}px)`,
        }}
        data-testid="sidebar-tokens"
      >
        <div
          className="h-14 flex items-center justify-between px-4 shrink-0"
          style={{ borderBottom: "1px solid var(--border-color)" }}
        >
          <span className="text-sm font-semibold" style={{ color: "var(--foreground-color)" }}>
            Palette Pipeline
          </span>
          <button
            onClick={() => setSidebarOpen(false)}
            className="chrome-btn chrome-btn-icon"
            aria-label="Close sidebar"
            data-testid="button-sidebar-close"
          >
            <PanelLeftClose className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {renderControls()}

          <div className="px-4 pb-4">
            {renderExportImport()}
          </div>
        </div>
      </aside>

      {sidebarOpen && !isDesktop && (
        <div
          className="fixed inset-0 z-30 bg-black/30"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div
        className="flex-1 min-w-0 flex flex-col transition-[margin] duration-200 ease-in-out"
        style={{
          marginLeft: sidebarOpen && isDesktop ? SIDEBAR_WIDTH : 0,
        }}
      >
        <header
          className="sticky top-0 z-20"
          style={{
            backgroundColor: "var(--background-color)",
            borderBottom: "1px solid var(--border-color)",
            backdropFilter: "blur(8px)",
          }}
        >
          <div className="px-4 sm:px-6 h-14 flex items-center justify-between gap-2 sm:gap-4">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              {!sidebarOpen && (
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="chrome-btn chrome-btn-icon"
                  aria-label="Open sidebar"
                  data-testid="button-sidebar-open"
                >
                  <PanelLeft className="w-5 h-5" />
                </button>
              )}
              <div className="flex items-center gap-2 min-w-0">
                <Palette className="w-5 h-5 flex-shrink-0" style={{ color: baseColor }} />
                <h1 className="text-base font-semibold truncate" style={{ color: "var(--foreground-color)" }}>
                  Palette Pipeline
                </h1>
              </div>
            </div>
            <p className="hidden md:block text-xs flex-shrink-0" style={{ color: "var(--muted-fg)" }}>
              Design system settings — single source of truth
            </p>
            <button
              onClick={toggleTheme}
              className="chrome-btn chrome-btn-icon"
              aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
              data-testid="button-theme-toggle"
            >
              {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>
          </div>
        </header>

        {copyMessage && (
          <div
            className="fixed top-20 right-4 z-50 px-4 py-2 rounded-md font-medium text-sm shadow-lg"
            style={{ backgroundColor: baseColor, color: "var(--contrast-high)" }}
            data-testid="toast-copy"
          >
            {copyMessage}
          </div>
        )}

        <main className="flex-1 w-full px-4 sm:px-6 py-4 sm:py-8">
          <section className="mb-12">
            {renderPreviewThemeToggle()}
            <ColorPalette baseColor={baseColor} onCopy={handleCopy} />
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-6" style={{ color: "var(--foreground-color)" }}>
              Examples
            </h2>
            {renderExamples()}
          </section>
        </main>

      </div>
    </div>
  );
}

interface PalettePageProps {
  embedded?: boolean;
}

export function PalettePage({ embedded = false }: PalettePageProps) {
  const themeState = useThemeState();

  return (
    <ThemeContext.Provider value={themeState}>
      <PalettePageInner embedded={embedded} />
    </ThemeContext.Provider>
  );
}
