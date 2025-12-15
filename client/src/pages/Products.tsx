import { useState } from "react";
import Header from "@/components/Header";
import CategoryNav from "@/components/CategoryNav";
import ProductGrid from "@/components/ProductGrid";
import Footer from "@/components/Footer";

import jacketBlack from "@assets/generated_images/black_tactical_gore-tex_jacket.png";
import jacketOlive from "@assets/generated_images/olive_tactical_softshell_jacket.png";
import backpack from "@assets/generated_images/grey_tactical_assault_backpack.png";
import pants from "@assets/generated_images/multicam_tactical_combat_pants.png";

// todo: remove mock functionality
const allProducts = [
  {
    id: "alpha-jacket",
    name: "ALPHA JACKET GEN 2",
    category: "Outerwear",
    categoryId: "outerwear",
    price: 899,
    techSpec: "GORE-TEX PRO",
    imageUrl: jacketBlack,
    isNew: true,
  },
  {
    id: "beta-sv",
    name: "BETA SV JACKET",
    category: "Outerwear",
    categoryId: "outerwear",
    price: 749,
    techSpec: "GORE-TEX",
    imageUrl: jacketBlack,
  },
  {
    id: "gamma-softshell",
    name: "GAMMA SOFTSHELL LT",
    category: "Midlayer",
    categoryId: "midlayers",
    price: 549,
    techSpec: "FORTIUS 2.0",
    imageUrl: jacketOlive,
  },
  {
    id: "atom-lt",
    name: "ATOM LT HOODY",
    category: "Midlayer",
    categoryId: "midlayers",
    price: 399,
    techSpec: "CORELOFT",
    imageUrl: jacketOlive,
    isNew: true,
  },
  {
    id: "assault-pack",
    name: "ASSAULT PACK 30L",
    category: "Packs",
    categoryId: "packs",
    price: 399,
    techSpec: "500D CORDURA",
    imageUrl: backpack,
    isNew: true,
  },
  {
    id: "dry-pack",
    name: "DRY PACK 45L",
    category: "Packs",
    categoryId: "packs",
    price: 449,
    techSpec: "RIPSTOP NYLON",
    imageUrl: backpack,
  },
  {
    id: "combat-pant",
    name: "COMBAT PANT AR",
    category: "Pants",
    categoryId: "outerwear",
    price: 349,
    techSpec: "NYCO RIPSTOP",
    imageUrl: pants,
  },
  {
    id: "assault-pant",
    name: "ASSAULT PANT SV",
    category: "Pants",
    categoryId: "outerwear",
    price: 449,
    techSpec: "GORE-TEX PRO",
    imageUrl: pants,
    isNew: true,
  },
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProducts =
    activeCategory === "all"
      ? allProducts
      : allProducts.filter((p) => p.categoryId === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      <Header currentPath="/products" />
      <main className="pt-16">
        <div className="py-16 px-6 border-b border-border">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold tracking-wider text-foreground uppercase">
              ALL PRODUCTS
            </h1>
            <p className="mt-4 text-muted-foreground max-w-2xl">
              Precision-engineered tactical gear built for professionals who
              demand uncompromising performance in the field.
            </p>
          </div>
        </div>

        <CategoryNav
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        <ProductGrid
          title={
            activeCategory === "all"
              ? "ALL PRODUCTS"
              : activeCategory.toUpperCase()
          }
          products={filteredProducts}
        />
      </main>
      <Footer />
    </div>
  );
}
