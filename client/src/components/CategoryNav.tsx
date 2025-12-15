import { Button } from "@/components/ui/button";
import { Shirt, Package, Shield, Wrench } from "lucide-react";

interface Category {
  id: string;
  name: string;
  icon: "shirt" | "package" | "shield" | "wrench";
}

interface CategoryNavProps {
  categories?: Category[];
  activeCategory?: string;
  onCategoryChange?: (id: string) => void;
}

const iconMap = {
  shirt: Shirt,
  package: Package,
  shield: Shield,
  wrench: Wrench,
};

const defaultCategories: Category[] = [
  { id: "all", name: "ALL", icon: "shield" },
  { id: "outerwear", name: "OUTERWEAR", icon: "shirt" },
  { id: "midlayers", name: "MIDLAYERS", icon: "shirt" },
  { id: "packs", name: "PACKS", icon: "package" },
  { id: "accessories", name: "ACCESSORIES", icon: "wrench" },
];

export default function CategoryNav({
  categories = defaultCategories,
  activeCategory = "all",
  onCategoryChange,
}: CategoryNavProps) {
  const handleClick = (id: string) => {
    if (onCategoryChange) {
      onCategoryChange(id);
    } else {
      console.log(`Category selected: ${id}`);
    }
  };

  return (
    <div className="py-6 px-6 border-b border-border bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide flex-wrap">
          {categories.map((category) => {
            const Icon = iconMap[category.icon];
            const isActive = activeCategory === category.id;

            return (
              <Button
                key={category.id}
                variant={isActive ? "default" : "ghost"}
                size="sm"
                onClick={() => handleClick(category.id)}
                className={`shrink-0 gap-2 font-semibold ${
                  isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
                data-testid={`button-category-${category.id}`}
              >
                <Icon className="h-4 w-4" />
                <span className="text-xs font-medium tracking-wider">
                  {category.name}
                </span>
              </Button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
