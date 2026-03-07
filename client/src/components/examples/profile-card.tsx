interface ProfileCardProps {
  primaryColor: string;
}

export function ProfileCard({ primaryColor }: ProfileCardProps) {
  return (
    <div className="rounded-lg bg-card border border-card-border p-5 flex flex-col items-center text-center" data-testid="example-profile">
      <div className="relative mb-3">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center text-xl font-bold text-muted-foreground">
          SJ
        </div>
        <div
          className="absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-card"
          style={{ backgroundColor: "#22c55e" }}
        />
      </div>
      <h3 className="text-sm font-semibold">Sarah Jones</h3>
      <p className="text-xs text-muted-foreground mt-0.5">Product designer</p>
      <span
        className="text-[10px] font-medium mt-2 px-2 py-0.5 rounded-full"
        style={{ backgroundColor: `${primaryColor}15`, color: primaryColor }}
      >
        Online
      </span>
    </div>
  );
}
