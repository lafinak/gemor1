import { useState } from "react";
import { useParams, Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ShoppingCart, FileText } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

import jacketsImage from "@assets/Snímka_obrazovky_2025-12-15_225041_1765837566945.png";
import aqapLogo from "@assets/V_GEMOR_Fashion_s.r.o._dodržiavame_najvyššie_štandardy_kvalit_1765843723521.webp";
import alpineJacketImage from "@assets/generated_images/black_hardshell_gore-tex_jacket.png";
import tatraPantsImage from "@assets/generated_images/black_waterproof_hiking_pants.png";
import hoodieImage from "@assets/generated_images/gray_technical_fleece_hoodie.png";

interface ProductSpec {
  label: string;
  value: string;
}

interface ColorOption {
  id: string;
  name: string;
  hex: string;
}

interface ProductData {
  id: string;
  name: string;
  category: string;
  categorySlug: string;
  price: string;
  status: string;
  statusType: "available" | "request" | "custom";
  description: string;
  imageUrl: string;
  colors: ColorOption[];
  sizes: string[];
  specs: ProductSpec[];
}

const defaultColors: ColorOption[] = [
  { id: "navy", name: "Navy Blue", hex: "#1e3a5f" },
  { id: "black", name: "Black", hex: "#1a1a1a" },
  { id: "olive", name: "Olive", hex: "#4a5320" },
];

const defaultSizes = ["S", "M", "L", "XL", "XXL"];

const productsData: Record<string, ProductData> = {
  "gemor-alpine-pro-jacket": {
    id: "gemor-alpine-pro-jacket",
    name: "GEMOR Alpine PRO Jacket",
    category: "OUTDOOR & GORE-TEX PROGRAM",
    categorySlug: "goretex-program",
    price: "450.00 €",
    status: "Skladom",
    statusType: "available",
    description: "Vlajková loď našej civilnej kolekcie. 3-vrstvový laminát do najťažších podmienok. Profesionálna bunda pre horských vodcov a záchranárov.",
    imageUrl: alpineJacketImage,
    colors: defaultColors,
    sizes: defaultSizes,
    specs: [
      { label: "Materiál", value: "GORE-TEX 3L Pro Shell" },
      { label: "Vodný stĺpec", value: "28,000 mm" },
      { label: "Priedušnosť (RET)", value: "< 6" },
      { label: "Váha", value: "450g" },
      { label: "Kapucňa", value: "Kompatibilná s prilbou" },
      { label: "Zipsy", value: "YKK Aquaguard" },
      { label: "Krajina výroby", value: "Slovensko" },
    ],
  },
  "tatra-storm-pants": {
    id: "tatra-storm-pants",
    name: "Tatra Storm Pants",
    category: "OUTDOOR & GORE-TEX PROGRAM",
    categorySlug: "goretex-program",
    price: "280.00 €",
    status: "Skladom",
    statusType: "available",
    description: "Ľahké a odolné nohavice pre náročné horské podmienky. Ideálne pre alpinizmus a skialpinizmus.",
    imageUrl: tatraPantsImage,
    colors: defaultColors,
    sizes: defaultSizes,
    specs: [
      { label: "Materiál", value: "GORE-TEX Paclite Plus" },
      { label: "Vodný stĺpec", value: "20,000 mm" },
      { label: "Váha", value: "320g" },
      { label: "Strih", value: "Anatomický, predtvarované kolená" },
      { label: "Bočné zipsy", value: "Celorozopínacie" },
      { label: "Krajina výroby", value: "Slovensko" },
    ],
  },
  "alpine-tech-hoodie": {
    id: "alpine-tech-hoodie",
    name: "Alpine Tech Hoodie",
    category: "OUTDOOR & GORE-TEX PROGRAM",
    categorySlug: "goretex-program",
    price: "189.00 €",
    status: "Skladom",
    statusType: "available",
    description: "Technická mikina s kapucňou pre aktívny pohyb v horách. Ideálna ako stredná vrstva.",
    imageUrl: hoodieImage,
    colors: [
      { id: "grey", name: "Grey", hex: "#4a4a4a" },
      { id: "black", name: "Black", hex: "#1a1a1a" },
      { id: "navy", name: "Navy Blue", hex: "#1e3a5f" },
    ],
    sizes: defaultSizes,
    specs: [
      { label: "Materiál", value: "Polartec Power Grid" },
      { label: "Váha", value: "280g" },
      { label: "Priedušnosť", value: "Vysoká" },
      { label: "Použitie", value: "Stredná vrstva" },
      { label: "Kapucňa", value: "Kompatibilná s prilbou" },
      { label: "Krajina výroby", value: "Slovensko" },
    ],
  },
  "combat-operator-shirt": {
    id: "combat-operator-shirt",
    name: "Combat Operator Shirt",
    category: "TAKTICKÁ VÝSTROJ (NATO)",
    categorySlug: "takticka-vystroj",
    price: "Cena na vyžiadanie",
    status: "Len pre ozbrojené zložky",
    statusType: "request",
    description: "Určené na nosenie pod balistickú vestu. Odvádza pot, chráni pred ohňom. Certifikované podľa NATO štandardov.",
    imageUrl: aqapLogo,
    colors: [
      { id: "olive", name: "Olive", hex: "#4a5320" },
      { id: "coyote", name: "Coyote", hex: "#8b7355" },
      { id: "black", name: "Black", hex: "#1a1a1a" },
    ],
    sizes: defaultSizes,
    specs: [
      { label: "Materiál", value: "No-Melt / No-Drip tkanina" },
      { label: "Certifikácia", value: "AQAP 2110 (NATO)" },
      { label: "Strih", value: "Anatomický" },
      { label: "Ochrana", value: "Ohňovzdorná" },
      { label: "Určenie", value: "Pod balistickú vestu" },
      { label: "Krajina výroby", value: "Slovensko" },
    ],
  },
  "zasahovy-komplet-hazz": {
    id: "zasahovy-komplet-hazz",
    name: "Zásahový Komplet HaZZ",
    category: "ZÁCHRANNÉ ZLOŽKY",
    categorySlug: "zachranne-zlozky",
    price: "Cena na vyžiadanie",
    status: "Výroba na zákazku",
    statusType: "custom",
    description: "Kompletný zásahový odev pre hasičov. Spĺňa najprísnejšie európske normy pre ochranu pred teplom a plameňom.",
    imageUrl: jacketsImage,
    colors: [
      { id: "navy", name: "Navy Blue", hex: "#1e3a5f" },
      { id: "black", name: "Black", hex: "#1a1a1a" },
    ],
    sizes: defaultSizes,
    specs: [
      { label: "Norma", value: "EN 469:2020" },
      { label: "Vrstvy", value: "Nomex® / Kevlar®" },
      { label: "Membrána", value: "GORE-TEX® CROSSTECH®" },
      { label: "Termálna bariéra", value: "Áno" },
      { label: "Reflex", value: "3M Scotchlite™" },
      { label: "Krajina výroby", value: "Slovensko" },
    ],
  },
};

export default function ProductDetail() {
  const params = useParams<{ id: string }>();
  const product = productsData[params.id || ""];
  const { toast } = useToast();
  
  const [selectedColor, setSelectedColor] = useState<string>(product?.colors[0]?.id || "");
  const [selectedSize, setSelectedSize] = useState<string>("");

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header currentPath="/products" />
        <main className="pt-24 px-6">
          <div className="max-w-7xl mx-auto text-center py-20">
            <h1 className="text-2xl font-bold text-foreground mb-4">Produkt nenájdený</h1>
            <p className="text-muted-foreground mb-8">Požadovaný produkt neexistuje.</p>
            <Link href="/products">
              <Button data-testid="button-back-to-products">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Späť na produkty
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const isB2C = product.statusType === "available";

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast({
        title: "Vyberte veľkosť",
        description: "Prosím, vyberte veľkosť pred pridaním do košíka.",
        variant: "destructive",
      });
      return;
    }
    
    const colorName = product.colors.find(c => c.id === selectedColor)?.name || "";
    toast({
      title: "Pridané do košíka",
      description: `${product.name} (${colorName}, ${selectedSize})`,
    });
  };

  const handleRequestQuote = () => {
    window.location.href = `/contact?product=${product.categorySlug}`;
  };

  return (
    <div className="min-h-screen bg-background">
      <Header currentPath="/products" />
      
      <main className="pt-14">
        <div className="bg-muted/30 border-b border-border">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Link href="/products" className="hover:text-foreground transition-colors">
                Produkty
              </Link>
              <span>/</span>
              <span className="text-foreground">{product.name}</span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="aspect-square bg-muted rounded-md overflow-hidden flex items-center justify-center p-8">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="max-w-full max-h-full object-contain"
                data-testid={`img-product-${product.id}`}
              />
            </div>

            <div className="space-y-6">
              <div>
                <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase mb-2">
                  {product.category}
                </p>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight" data-testid="text-product-name">
                  {product.name}
                </h1>
              </div>

              <div className="flex items-center gap-4 flex-wrap">
                <span className="text-2xl md:text-3xl font-bold text-foreground" data-testid="text-product-price">
                  {product.price}
                </span>
                <Badge 
                  variant={isB2C ? "default" : "secondary"} 
                  data-testid="badge-product-status"
                >
                  {product.status}
                </Badge>
              </div>

              <p className="text-muted-foreground leading-relaxed text-base" data-testid="text-product-description">
                {product.description}
              </p>

              <div className="pt-4 border-t border-border space-y-6">
                <div>
                  <label className="block text-sm font-semibold tracking-wider text-foreground uppercase mb-3">
                    Farba
                  </label>
                  <div className="flex items-center gap-3 flex-wrap">
                    {product.colors.map((color) => (
                      <button
                        key={color.id}
                        onClick={() => setSelectedColor(color.id)}
                        className={`group flex items-center gap-2 px-3 py-2 rounded-md border transition-all ${
                          selectedColor === color.id
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-muted-foreground"
                        }`}
                        data-testid={`button-color-${color.id}`}
                      >
                        <span
                          className="w-5 h-5 rounded-full border border-border"
                          style={{ backgroundColor: color.hex }}
                        />
                        <span className={`text-sm ${selectedColor === color.id ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                          {color.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold tracking-wider text-foreground uppercase mb-3">
                    Veľkosť
                  </label>
                  <div className="flex items-center gap-2 flex-wrap">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[48px] h-11 px-4 rounded-md border font-medium text-sm transition-all ${
                          selectedSize === size
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border text-foreground hover:border-muted-foreground hover:bg-muted/50"
                        }`}
                        data-testid={`button-size-${size}`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-6">
                {isB2C ? (
                  <Button 
                    size="lg" 
                    className="w-full h-14 text-base font-semibold tracking-wide"
                    onClick={handleAddToCart}
                    data-testid="button-add-to-cart"
                  >
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    Pridať do košíka
                  </Button>
                ) : (
                  <Button 
                    size="lg" 
                    variant="secondary"
                    className="w-full h-14 text-base font-semibold tracking-wide"
                    onClick={handleRequestQuote}
                    data-testid="button-request-quote"
                  >
                    <FileText className="w-5 h-5 mr-2" />
                    Vyžiadať cenovú ponuku
                  </Button>
                )}
              </div>
            </div>
          </div>

          <div className="mt-16 pt-12 border-t border-border">
            <h2 className="text-xl font-bold tracking-wide text-foreground uppercase mb-8">
              Technické Parametre
            </h2>
            <div className="bg-card rounded-md border border-border overflow-hidden">
              <table className="w-full" data-testid="table-tech-specs">
                <tbody>
                  {product.specs.map((spec, index) => (
                    <tr 
                      key={index} 
                      className={index % 2 === 0 ? "bg-muted/30" : "bg-card"}
                    >
                      <td className="px-6 py-4 text-sm font-medium text-muted-foreground w-1/3">
                        {spec.label}
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-foreground">
                        {spec.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-border">
            <Link href="/products">
              <Button variant="outline" data-testid="button-back-products">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Späť na produkty
              </Button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
