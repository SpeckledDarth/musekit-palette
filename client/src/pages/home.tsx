import { useState } from "react";
import { Moon, Sun, Palette } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { ColorPalette } from "@/components/color-palette";
import { HeroSection } from "@/components/examples/hero-section";
import { CategoriesGrid } from "@/components/examples/categories-grid";
import { FinanceCards } from "@/components/examples/finance-cards";
import { NewsletterList } from "@/components/examples/newsletter-list";
import { ScheduleTimeline } from "@/components/examples/schedule-timeline";
import { ProfileCard } from "@/components/examples/profile-card";
import { RevenueChart } from "@/components/examples/revenue-chart";
import { PricingPlans } from "@/components/examples/pricing-plans";
import { TicketList } from "@/components/examples/ticket-list";
import { CourseCards } from "@/components/examples/course-cards";
import { StatsCards } from "@/components/examples/stats-cards";
import { SettingsCards } from "@/components/examples/settings-cards";
import { ButtonStates } from "@/components/examples/button-states";
import { CalendarWidget } from "@/components/examples/calendar-widget";
import { PaginationPreview } from "@/components/examples/pagination-preview";
import { BookPreview } from "@/components/examples/book-preview";
import { StatsChart } from "@/components/examples/stats-chart";

export default function Home() {
  const [baseColor, setBaseColor] = useState("#2200FF");
  const { theme, toggleTheme } = useTheme();
  const [previewTheme, setPreviewTheme] = useState<"light" | "dark">("light");

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Palette className="w-5 h-5" style={{ color: baseColor }} />
            <h1 className="text-lg font-semibold">Tailwind Colors</h1>
          </div>
          <p className="hidden sm:block text-sm text-muted-foreground">
            Create, preview and export your Tailwind CSS palette
          </p>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-md hover:bg-accent/50 transition-colors"
            data-testid="button-theme-toggle"
          >
            {theme === "light" ? (
              <Moon className="w-5 h-5" />
            ) : (
              <Sun className="w-5 h-5" />
            )}
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <section className="mb-12">
          <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
            <div />
            <div className="flex items-center gap-2 bg-muted rounded-lg p-1">
              <button
                onClick={() => setPreviewTheme("light")}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  previewTheme === "light"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground"
                }`}
                data-testid="button-preview-light"
              >
                Light
              </button>
              <button
                onClick={() => setPreviewTheme("dark")}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  previewTheme === "dark"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground"
                }`}
                data-testid="button-preview-dark"
              >
                Dark
              </button>
            </div>
          </div>

          <ColorPalette baseColor={baseColor} onColorChange={setBaseColor} />
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-6">Examples</h2>

          <div
            className={`rounded-xl border border-border p-6 ${
              previewTheme === "dark" ? "bg-[#0a0a0a] text-white" : "bg-white text-gray-900"
            }`}
            style={{
              colorScheme: previewTheme,
            }}
            data-testid="examples-preview-area"
          >
            <div
              className={previewTheme === "dark" ? "dark-preview" : "light-preview"}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                <div className="lg:col-span-2">
                  <HeroSection primaryColor={baseColor} />
                </div>
                <div>
                  <ProfileCard primaryColor={baseColor} />
                </div>

                <div>
                  <CategoriesGrid primaryColor={baseColor} />
                </div>
                <div>
                  <NewsletterList primaryColor={baseColor} />
                </div>
                <div>
                  <ScheduleTimeline primaryColor={baseColor} />
                </div>

                <div>
                  <FinanceCards primaryColor={baseColor} />
                </div>
                <div className="lg:col-span-2">
                  <RevenueChart primaryColor={baseColor} />
                </div>

                <div className="lg:col-span-3">
                  <PricingPlans primaryColor={baseColor} />
                </div>

                <div>
                  <TicketList primaryColor={baseColor} />
                </div>
                <div className="lg:col-span-2">
                  <CourseCards primaryColor={baseColor} />
                </div>

                <div className="lg:col-span-3">
                  <StatsCards primaryColor={baseColor} />
                </div>

                <div className="lg:col-span-2">
                  <SettingsCards primaryColor={baseColor} />
                </div>
                <div>
                  <ButtonStates primaryColor={baseColor} />
                </div>

                <div>
                  <CalendarWidget primaryColor={baseColor} />
                </div>
                <div>
                  <BookPreview primaryColor={baseColor} />
                </div>
                <div>
                  <PaginationPreview primaryColor={baseColor} />
                </div>

                <div className="lg:col-span-3">
                  <StatsChart primaryColor={baseColor} />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="sticky bottom-0 z-50 border-t border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-md cursor-pointer relative"
              style={{ backgroundColor: baseColor }}
              data-testid="footer-color-swatch"
            >
              <input
                type="color"
                value={baseColor}
                onChange={(e) => setBaseColor(e.target.value.toUpperCase())}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                data-testid="input-color-picker"
              />
            </div>
            <span className="font-mono text-sm font-medium" data-testid="text-current-hex">
              {baseColor.replace("#", "").toUpperCase()}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              className="px-4 py-1.5 rounded-md text-xs font-medium text-white"
              style={{ backgroundColor: baseColor }}
              data-testid="button-generate"
            >
              Generate
            </button>
            <button
              className="px-4 py-1.5 rounded-md text-xs font-medium border border-border"
              data-testid="button-explore"
            >
              Explore
            </button>
            <button
              className="px-4 py-1.5 rounded-md text-xs font-medium border border-border"
              data-testid="button-export"
            >
              Export
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
