import { useState } from "react";
import Header from "@/components/Header";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import { ChevronDown } from "lucide-react";

import jacketBlack from "@assets/generated_images/black_tactical_gore-tex_jacket.png";
import jacketOlive from "@assets/generated_images/olive_tactical_softshell_jacket.png";
import backpack from "@assets/generated_images/grey_tactical_assault_backpack.png";
import pants from "@assets/generated_images/multicam_tactical_combat_pants.png";

const allProducts = [
  {
    id: "alpha-jacket-gen2",
    name: "Alpha Jacket Gen 2.2 Men's",
    description: "Durable waterproof/breathable shell jacket.",
    price: 1250,
    imageUrl: jacketBlack,
    colorSwatches: [jacketBlack, jacketOlive, pants],
  },
  {
    id: "alpha-lt-jacket",
    name: "Alpha LT Jacket Gen 2.2 Men's",
    description: "Light and packable waterproof/breathable shell jacket.",
    price: 1040,
    imageUrl: jacketOlive,
    colorSwatches: [jacketOlive, jacketBlack],
  },
  {
    id: "alpha-jacket-multicam",
    name: "Alpha Jacket Gen 2.1 MultiCam Men's",
    description: "Durable waterproof/breathable shell jacket.",
    price: 1550,
    imageUrl: pants,
    colorSwatches: [pants, jacketBlack],
  },
  {
    id: "alpha-lt-multicam",
    name: "Alpha LT Jacket Gen 2.1 MultiCam Men's",
    description: "Light and packable waterproof/breathable shell jacket.",
    price: 1370,
    imageUrl: pants,
    colorSwatches: [pants],
  },
  {
    id: "alpha-pant-gen2",
    name: "Alpha Pant Gen 2 Men's",
    description: "Durable waterproof/breathable shell pant.",
    price: 990,
    imageUrl: jacketBlack,
    colorSwatches: [jacketBlack, jacketOlive, pants],
  },
  {
    id: "alpha-lt-pant",
    name: "Alpha LT Pant Gen 2.2 Men's",
    description: "Light and packable shell pant.",
    price: 870,
    imageUrl: jacketOlive,
    colorSwatches: [jacketOlive, jacketBlack, pants],
  },
  {
    id: "alpha-bib-pant",
    name: "Alpha Bib Pant Gen 2 Men's",
    description: "Durable waterproof/breathable bib shell pant.",
    price: 1040,
    imageUrl: backpack,
    colorSwatches: [backpack, jacketBlack],
  },
  {
    id: "alpha-pant-multicam",
    name: "Alpha Pant Gen 2 MultiCam Men's",
    description: "Durable waterproof/breathable shell pant.",
    price: 1160,
    imageUrl: pants,
    colorSwatches: [pants],
  },
];

export default function Products() {
  const [sortOpen, setSortOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white dark:bg-background">
      <Header currentPath="/products" />
      
      <main className="pt-14">
        <div className="relative bg-black text-white">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-40"
            style={{
              backgroundImage: `url(${jacketBlack})`,
            }}
          />
          <div className="relative max-w-7xl mx-auto px-6 py-12">
            <p className="text-sm text-gray-400 mb-2">Vertex PRO &gt;</p>
            <h1 className="text-2xl md:text-3xl font-medium tracking-wide">
              WET WEATHER PROTECTION
            </h1>
          </div>
        </div>

        <div className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-background">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-6 text-sm">
              <span className="text-muted-foreground">
                {allProducts.length} Items
              </span>
              <button className="flex items-center gap-1 text-foreground hover:text-muted-foreground transition-colors">
                Properties <ChevronDown className="w-4 h-4" />
              </button>
              <button className="flex items-center gap-1 text-foreground hover:text-muted-foreground transition-colors">
                Colours <ChevronDown className="w-4 h-4" />
              </button>
            </div>
            <div className="relative">
              <button 
                className="flex items-center gap-1 text-sm text-foreground hover:text-muted-foreground transition-colors"
                onClick={() => setSortOpen(!sortOpen)}
              >
                Sort <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-background">
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
              {allProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  description={product.description}
                  price={product.price}
                  imageUrl={product.imageUrl}
                  colorSwatches={product.colorSwatches}
                />
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
