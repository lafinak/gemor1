import { useState } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import jacketsImage from "@assets/Snímka_obrazovky_2025-12-15_225041_1765837566945.png";
import aqapLogo from "@assets/V_GEMOR_Fashion_s.r.o._dodržiavame_najvyššie_štandardy_kvalit_1765843723521.webp";
import alpineJacketImage from "@assets/generated_images/black_hardshell_gore-tex_jacket.png";
import tatraPantsImage from "@assets/generated_images/black_waterproof_hiking_pants.png";
import hoodieImage from "@assets/generated_images/gray_technical_fleece_hoodie.png";

type FilterCategory = "all" | "outdoor" | "profi";

interface ProductItem {
  id: string;
  name: string;
  price: string;
  status: string;
  statusType: "available" | "request" | "custom";
  category: string;
  filterGroup: "outdoor" | "profi";
  imageUrl: string;
}

const productItems: ProductItem[] = [
  {
    id: "gemor-alpine-pro-jacket",
    name: "GEMOR Alpine PRO Jacket",
    price: "450.00 €",
    status: "Skladom",
    statusType: "available",
    category: "Outdoor & Gore-Tex",
    filterGroup: "outdoor",
    imageUrl: alpineJacketImage,
  },
  {
    id: "tatra-storm-pants",
    name: "Tatra Storm Pants",
    price: "280.00 €",
    status: "Skladom",
    statusType: "available",
    category: "Outdoor & Gore-Tex",
    filterGroup: "outdoor",
    imageUrl: tatraPantsImage,
  },
  {
    id: "alpine-tech-hoodie",
    name: "Alpine Tech Hoodie",
    price: "189.00 €",
    status: "Skladom",
    statusType: "available",
    category: "Outdoor & Gore-Tex",
    filterGroup: "outdoor",
    imageUrl: hoodieImage,
  },
  {
    id: "combat-operator-shirt",
    name: "Combat Operator Shirt",
    price: "Cena na vyžiadanie",
    status: "Len pre ozbrojené zložky",
    statusType: "request",
    category: "Taktická Výstroj",
    filterGroup: "profi",
    imageUrl: aqapLogo,
  },
  {
    id: "zasahovy-komplet-hazz",
    name: "Zásahový Komplet HaZZ",
    price: "Cena na vyžiadanie",
    status: "Výroba na zákazku",
    statusType: "custom",
    category: "Záchranné Zložky",
    filterGroup: "profi",
    imageUrl: jacketsImage,
  },
];

const filterOptions: { id: FilterCategory; label: string }[] = [
  { id: "all", label: "Všetky" },
  { id: "outdoor", label: "Outdoor & Civil" },
  { id: "profi", label: "Profi & Taktika" },
];

function ProductCard({ product }: { product: ProductItem }) {
  const getStatusBadgeVariant = () => {
    switch (product.statusType) {
      case "available":
        return "default" as const;
      case "request":
        return "secondary" as const;
      case "custom":
        return "outline" as const;
      default:
        return "secondary" as const;
    }
  };

  return (
    <Link href={`/products/${product.id}`}>
      <Card className="group cursor-pointer hover-elevate transition-all duration-200">
        <div className="aspect-[4/3] bg-muted overflow-hidden flex items-center justify-center p-6">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <CardContent className="p-4 space-y-2">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">
            {product.category}
          </p>
          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors" data-testid={`text-product-name-${product.id}`}>
            {product.name}
          </h3>
          <div className="flex items-center justify-between gap-2 flex-wrap pt-2">
            <span className="text-sm font-medium text-foreground" data-testid={`text-price-${product.id}`}>
              {product.price}
            </span>
            <Badge variant={getStatusBadgeVariant()} className="text-xs" data-testid={`badge-status-${product.id}`}>
              {product.status}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

export default function Products() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");

  const filteredProducts = productItems.filter((product) => {
    if (activeFilter === "all") return true;
    return product.filterGroup === activeFilter;
  });

  return (
    <div className="min-h-screen bg-white dark:bg-background">
      <Header currentPath="/products" />
      
      <main className="pt-14">
        <div className="bg-black text-white py-12 px-6">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-3xl font-medium tracking-wide">
              PRODUKTY
            </h1>
            <p className="mt-2 text-gray-400">
              Katalóg produktov GEMOR Fashion
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center gap-2 flex-wrap">
            {filterOptions.map((filter) => (
              <Button
                key={filter.id}
                variant={activeFilter === filter.id ? "default" : "outline"}
                size="sm"
                className="rounded-full"
                onClick={() => setActiveFilter(filter.id)}
                data-testid={`filter-${filter.id}`}
              >
                {filter.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 pb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          {filteredProducts.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              Žiadne produkty v tejto kategórii.
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
