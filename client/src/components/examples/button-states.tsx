interface ButtonStatesProps {
  primaryColor: string;
}

export function ButtonStates({ primaryColor }: ButtonStatesProps) {
  const states = ["Default", "Hover", "Active", "Disabled"];
  const variants = [
    { name: "Primary", bgColor: primaryColor, textColor: "white" },
    { name: "Secondary", bgColor: "hsl(var(--secondary))", textColor: "hsl(var(--secondary-foreground))" },
    { name: "Tertiary", bgColor: "transparent", textColor: "hsl(var(--foreground))", border: true },
  ];

  return (
    <div className="rounded-lg bg-card border border-card-border p-5" data-testid="example-button-states">
      <div className="grid grid-cols-4 gap-2 mb-3">
        {states.map((state) => (
          <div key={state} className="text-center text-[10px] text-muted-foreground font-medium">
            {state}
          </div>
        ))}
      </div>
      {variants.map((variant) => (
        <div key={variant.name} className="grid grid-cols-4 gap-2 mb-2">
          {states.map((state) => {
            const isDisabled = state === "Disabled";
            const isHover = state === "Hover";
            const isActive = state === "Active";
            return (
              <button
                key={state}
                disabled={isDisabled}
                className={`py-2 px-3 rounded-md text-xs font-medium transition-all ${
                  isDisabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                } ${isHover ? "brightness-110" : ""} ${isActive ? "brightness-90 scale-[0.98]" : ""} ${
                  variant.border ? "border border-border" : ""
                }`}
                style={{
                  backgroundColor: variant.bgColor,
                  color: variant.textColor,
                }}
                data-testid={`button-${variant.name.toLowerCase()}-${state.toLowerCase()}`}
              >
                {variant.name}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
