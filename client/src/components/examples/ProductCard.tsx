import ProductCard from "../ProductCard";
import jacketImage from "@assets/generated_images/black_tactical_gore-tex_jacket.png";

export default function ProductCardExample() {
  return (
    <div className="w-72">
      <ProductCard
        id="alpha-jacket"
        name="ALPHA JACKET GEN 2"
        category="Outerwear"
        price={899}
        techSpec="GORE-TEX PRO"
        imageUrl={jacketImage}
        isNew={true}
      />
    </div>
  );
}
