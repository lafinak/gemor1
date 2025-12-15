import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ProductGrid from "@/components/ProductGrid";
import TechnologySection from "@/components/TechnologySection";
import BrandStatement from "@/components/BrandStatement";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

import jacketBlack from "@assets/generated_images/black_tactical_gore-tex_jacket.png";
import jacketOlive from "@assets/generated_images/olive_tactical_softshell_jacket.png";
import backpack from "@assets/generated_images/grey_tactical_assault_backpack.png";
import pants from "@assets/generated_images/multicam_tactical_combat_pants.png";
import goretexImage from "@assets/generated_images/gore-tex_membrane_texture_closeup.png";

// todo: remove mock functionality
const mockProducts = [
  {
    id: "alpha-jacket",
    name: "ALPHA JACKET GEN 2",
    category: "Outerwear",
    price: 899,
    techSpec: "GORE-TEX PRO",
    imageUrl: jacketBlack,
    isNew: true,
  },
  {
    id: "gamma-softshell",
    name: "GAMMA SOFTSHELL LT",
    category: "Midlayer",
    price: 549,
    techSpec: "FORTIUS 2.0",
    imageUrl: jacketOlive,
  },
  {
    id: "assault-pack",
    name: "ASSAULT PACK 30L",
    category: "Packs",
    price: 399,
    techSpec: "500D CORDURA",
    imageUrl: backpack,
    isNew: true,
  },
  {
    id: "combat-pant",
    name: "COMBAT PANT AR",
    category: "Pants",
    price: 349,
    techSpec: "NYCO RIPSTOP",
    imageUrl: pants,
  },
];

// todo: remove mock functionality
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
    <div className="min-h-screen bg-background">
      <Header currentPath="/" />
      <main>
        <HeroSection />
        <ProductGrid
          title="FEATURED PRODUCTS"
          subtitle="Mission-critical equipment for demanding environments"
          products={mockProducts}
        />
        <TechnologySection technologies={mockTechnologies} />
        <BrandStatement />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
