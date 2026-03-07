import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface HeroSectionProps {
  primaryColor: string;
}

export function HeroSection({ primaryColor }: HeroSectionProps) {
  return (
    <div
      className="rounded-lg p-8 flex flex-col justify-between min-h-[200px]"
      style={{ backgroundColor: primaryColor }}
      data-testid="example-hero-section"
    >
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">
          Increase your revenue by 3x
        </h2>
        <p className="text-white/80 text-sm max-w-[280px]">
          Our platform helps you close more deals and scale faster than ever.
        </p>
      </div>
      <div className="mt-6">
        <button
          className="inline-flex items-center gap-2 bg-white text-gray-900 px-5 py-2.5 rounded-md text-sm font-medium"
          data-testid="button-hero-cta"
        >
          Start growing
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
