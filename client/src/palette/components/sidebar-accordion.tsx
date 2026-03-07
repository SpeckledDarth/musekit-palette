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
        className="w-full flex items-center justify-between py-3 px-1 transition-colors hover:opacity-80"
        onClick={() => setOpen((v) => !v)}
        data-testid={testId ? `${testId}-toggle` : undefined}
      >
        <span
          className="text-[10px] font-semibold uppercase tracking-wider"
          style={{ color: "var(--muted-fg)" }}
        >
          {title}
        </span>
        <ChevronDown
          className="w-3.5 h-3.5 transition-transform duration-200"
          style={{
            color: "var(--muted-fg)",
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
        <div className="pb-4 px-1">
          {children}
        </div>
      </div>
    </div>
  );
}
