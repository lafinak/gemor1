import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ProductGrid from "@/components/ProductGrid";
import TechnologySection from "@/components/TechnologySection";
import BrandStatement from "@/components/BrandStatement";
import Footer from "@/components/Footer";

import jacketBlack from "@assets/generated_images/black_tactical_gore-tex_jacket.png";
import jacketOlive from "@assets/generated_images/olive_tactical_softshell_jacket.png";
import backpack from "@assets/generated_images/grey_tactical_assault_backpack.png";
import pants from "@assets/generated_images/multicam_tactical_combat_pants.png";
import goretexImage from "@assets/generated_images/gore-tex_membrane_texture_closeup.png";

const mockProducts = [
  {
    id: "alpha-jacket",
    name: "Alpha Jacket Gen 2.2 Men's",
    description: "Durable waterproof/breathable shell jacket.",
    price: 1250,
    imageUrl: jacketBlack,
    colorSwatches: [jacketBlack, jacketOlive],
  },
  {
    id: "gamma-softshell",
    name: "Gamma Softshell LT",
    description: "Light and packable insulated jacket.",
    price: 549,
    imageUrl: jacketOlive,
    colorSwatches: [jacketOlive, jacketBlack],
  },
  {
    id: "assault-pack",
    name: "Assault Pack 30L",
    description: "Durable tactical backpack.",
    price: 399,
    imageUrl: backpack,
    colorSwatches: [backpack],
  },
  {
    id: "combat-pant",
    name: "Combat Pant AR",
    description: "Durable combat pant.",
    price: 349,
    imageUrl: pants,
    colorSwatches: [pants, jacketBlack],
  },
];

const mockTechnologies = [
  {
    id: "gore-tex",
    name: "GORE-TEX PRO",
    description:
      "The most rugged, breathable, durably waterproof protection for extended use in harsh conditions. Engineered for professionals who face the most demanding environments on Earth.",
    features: [
      "100% waterproof and windproof",
      "Optimized breathability for high-output activities",
      "Extreme durability for extended field use",
      "Lightweight construction without compromise",
    ],
    imageUrl: goretexImage,
  },
  {
    id: "cordura",
    name: "500D CORDURA",
    description:
      "Military-grade fabric known for its exceptional resistance to abrasions, tears, and scuffs. Trusted by armed forces worldwide for mission-critical applications.",
    features: [
      "Superior abrasion resistance",
      "High tear strength",
      "Lightweight for tactical mobility",
      "Quick-drying performance",
    ],
    imageUrl: goretexImage,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-background">
      <Header currentPath="/" />
      <main>
        <HeroSection />
        <ProductGrid
          title="Featured Products"
          subtitle="Mission-critical equipment for demanding environments"
          products={mockProducts}
        />
        <TechnologySection technologies={mockTechnologies} />
        <BrandStatement />
      </main>
      <Footer />
    </div>
  );
}
