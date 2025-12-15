import ProductDetail from "../ProductDetail";
import jacketImage from "@assets/generated_images/black_tactical_gore-tex_jacket.png";

export default function ProductDetailExample() {
  return (
    <ProductDetail
      id="alpha-jacket"
      name="ALPHA JACKET GEN 2"
      category="Outerwear"
      price={899}
      description="The Alpha Jacket Gen 2 is our most advanced hardshell, engineered for extreme conditions and extended field use. Built with GORE-TEX PRO for uncompromising waterproof protection and optimal breathability during high-output activities."
      techSpecs={[
        { label: "Weight", value: "485g" },
        { label: "Waterproof Rating", value: "28,000mm" },
        { label: "Breathability", value: "25,000g/m²/24h" },
        { label: "Fit", value: "Athletic" },
      ]}
      materials={[
        "GORE-TEX PRO 3-layer construction",
        "70D face fabric for durability",
        "Reinforced shoulders and elbows",
        "YKK AquaGuard zippers",
      ]}
      imageUrl={jacketImage}
      isNew={true}
    />
  );
}
