interface CategoriesGridProps {
  primaryColor: string;
}

const categories = [
  "Grocery Stores",
  "Cafe and Restaurants",
  "Utilities",
  "Sport",
  "Taxi",
  "Pharmacies",
  "Telecom service",
  "Gadgets",
];

export function CategoriesGrid({ primaryColor }: CategoriesGridProps) {
  return (
    <div className="rounded-lg bg-card border border-card-border p-5" data-testid="example-categories">
      <h3 className="text-sm font-semibold mb-4">Categories</h3>
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <span
            key={cat}
            className="px-3 py-1.5 rounded-md text-xs font-medium text-white cursor-pointer transition-opacity hover:opacity-90"
            style={{ backgroundColor: primaryColor }}
            data-testid={`category-${cat.toLowerCase().replace(/\s+/g, "-")}`}
          >
            {cat}
          </span>
        ))}
      </div>
    </div>
  );
}
