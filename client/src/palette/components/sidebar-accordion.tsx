"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface SidebarAccordionProps {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
  testId?: string;
}

export function SidebarAccordion({ title, defaultOpen = false, children, testId }: SidebarAccordionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div
      style={{ borderBottom: "1px solid var(--border-color)" }}
      data-testid={testId}
    >
      <button
        className="w-full flex items-center justify-between py-3.5 px-2 rounded-md transition-colors"
        onClick={() => setOpen((v) => !v)}
        style={{ color: "var(--muted-fg)" }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "var(--secondary-bg)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "transparent";
        }}
        data-testid={testId ? `${testId}-toggle` : undefined}
      >
        <span className="text-[10px] font-semibold uppercase tracking-wider">
          {title}
        </span>
        <ChevronDown
          className="w-3.5 h-3.5 transition-transform duration-200"
          style={{
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
          }}
        />
      </button>
      <div
        className="overflow-hidden transition-all duration-200 ease-in-out"
        style={{
          maxHeight: open ? "1000px" : "0px",
          opacity: open ? 1 : 0,
        }}
      >
        <div className="pb-4 px-2">
          {children}
        </div>
      </div>
    </div>
  );
}
