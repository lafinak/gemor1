import ProductGrid from "../ProductGrid";
import jacketBlack from "@assets/generated_images/black_tactical_gore-tex_jacket.png";
import jacketOlive from "@assets/generated_images/olive_tactical_softshell_jacket.png";
import backpack from "@assets/generated_images/grey_tactical_assault_backpack.png";
import pants from "@assets/generated_images/multicam_tactical_combat_pants.png";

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

export default function ProductGridExample() {
  return (
    <ProductGrid
      title="FEATURED PRODUCTS"
      subtitle="Mission-critical equipment for demanding environments"
      products={mockProducts}
    />
  );
}
