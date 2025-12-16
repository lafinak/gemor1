import { useParams, Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Shield, Layers, Award, CheckCircle } from "lucide-react";

import jacketsImage from "@assets/Snímka_obrazovky_2025-12-15_225041_1765837566945.png";
import goretexLogo from "@assets/Naša_spoločnosť_pracuje_s_materiálom_GORE-TEX_a_využíva_softv_1765837566942.webp";
import aqapLogo from "@assets/V_GEMOR_Fashion_s.r.o._dodržiavame_najvyššie_štandardy_kvalit_1765843723521.webp";
import alpineJacketImage from "@assets/generated_images/black_hardshell_gore-tex_jacket.png";
import tatraPantsImage from "@assets/generated_images/black_waterproof_hiking_pants.png";
import hoodieImage from "@assets/generated_images/gray_technical_fleece_hoodie.png";

interface ProductSpec {
  label: string;
  value: string;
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
  material: string;
  certification?: string;
  features: string[];
  specs: ProductSpec[];
}

const productsData: Record<string, ProductData> = {
  "gemor-alpine-pro-jacket": {
    id: "gemor-alpine-pro-jacket",
    name: "GEMOR Alpine PRO Jacket",
    category: "OUTDOOR & GORE-TEX PROGRAM",
    categorySlug: "goretex-program",
    price: "450.00 €",
    status: "Skladom",
    statusType: "available",
    description: "Vlajková loď našej civilnej kolekcie. 3-vrstvový laminát do najťažších podmienok.",
    imageUrl: alpineJacketImage,
    material: "GORE-TEX 3L Pro Shell",
    certification: "Vodný stĺpec > 28,000 mm / RET < 6",
    features: [
      "Plne kompatibilná s prilbou",
      "Vodotesné zipsy YKK",
      "Zosilnené ramená",
      "Regulovateľná kapucňa",
      "Ventilácia pod pazuchami",
    ],
    specs: [
      { label: "Materiál", value: "GORE-TEX 3L Pro Shell" },
      { label: "Vodný stĺpec", value: "> 28,000 mm" },
      { label: "Priedušnosť (RET)", value: "< 6" },
      { label: "Hmotnosť", value: "~520g (veľkosť M)" },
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
    material: "GORE-TEX Paclite Plus",
    features: [
      "Ľahké a zbaliteľné",
      "Bočné celorozopínacie zipsy pre ľahké obliekanie",
      "Predtvarované kolená",
      "Zosilnený sed a kolená",
      "Integrované gamaše",
    ],
    specs: [
      { label: "Materiál", value: "GORE-TEX Paclite Plus" },
      { label: "Vodný stĺpec", value: "> 20,000 mm" },
      { label: "Hmotnosť", value: "~320g (veľkosť M)" },
      { label: "Zbaliteľnosť", value: "Áno (vlastné vrecko)" },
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
    description: "Určené na nosenie pod balistickú vestu. Odvádza pot, chráni pred ohňom.",
    imageUrl: aqapLogo,
    material: "No-Melt / No-Drip tkanina",
    certification: "AQAP 2110 (NATO)",
    features: [
      "No-Melt / No-Drip technológia",
      "Ochrana pred plameňom",
      "Odvod vlhkosti od tela",
      "Kompatibilné s balistickou vestou",
      "Zosilnené lakťové časti",
    ],
    specs: [
      { label: "Materiál", value: "No-Melt / No-Drip tkanina" },
      { label: "Certifikácia", value: "AQAP 2110 (NATO)" },
      { label: "Ochrana", value: "Ohňovzdorná, netopiaca sa" },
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
    material: "Vonkajšia vrstva Nomex®, membrána GORE-TEX®, termálna bariéra",
    certification: "EN 469:2020 (Ochranné odevy pre hasičov)",
    features: [
      "3-vrstvová konštrukcia",
      "Vonkajšia vrstva Nomex®",
      "Membrána GORE-TEX® CROSSTECH®",
      "Termálna bariéra",
      "Reflexné prvky 3M Scotchlite™",
    ],
    specs: [
      { label: "Norma", value: "EN 469:2020" },
      { label: "Vonkajšia vrstva", value: "Nomex®" },
      { label: "Membrána", value: "GORE-TEX® CROSSTECH®" },
      { label: "Termálna bariéra", value: "Áno" },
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
    material: "Polartec Power Grid",
    features: [
      "Rýchloschnúci materiál",
      "Výborná priedušnosť",
      "Elastické manžety",
      "Kapucňa kompatibilná s prilbou",
      "Vrecko na zips na hrudi",
    ],
    specs: [
      { label: "Materiál", value: "Polartec Power Grid" },
      { label: "Hmotnosť", value: "~280g (veľkosť M)" },
      { label: "Priedušnosť", value: "Vysoká" },
      { label: "Použitie", value: "Stredná vrstva" },
      { label: "Krajina výroby", value: "Slovensko" },
    ],
  },
};

export default function ProductDetail() {
  const params = useParams<{ id: string }>();
  const product = productsData[params.id || ""];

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

  const getStatusBadgeVariant = () => {
    switch (product.statusType) {
      case "available":
        return "default";
      case "request":
        return "secondary";
      case "custom":
        return "outline";
      default:
        return "secondary";
    }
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
                <h1 className="text-2xl md:text-3xl font-bold text-foreground tracking-wide" data-testid="text-product-name">
                  {product.name}
                </h1>
              </div>

              <div className="flex items-center gap-4 flex-wrap">
                <span className="text-xl font-semibold text-foreground" data-testid="text-product-price">
                  {product.price}
                </span>
                <Badge variant={getStatusBadgeVariant()} data-testid="badge-product-status">
                  {product.status}
                </Badge>
              </div>

              <p className="text-muted-foreground leading-relaxed" data-testid="text-product-description">
                {product.description}
              </p>

              <div className="pt-4 border-t border-border">
                <h3 className="text-sm font-semibold tracking-wider text-foreground uppercase mb-4 flex items-center gap-2">
                  <Layers className="w-4 h-4" />
                  Materiál
                </h3>
                <p className="text-foreground font-medium">{product.material}</p>
              </div>

              {product.certification && (
                <div className="pt-4 border-t border-border">
                  <h3 className="text-sm font-semibold tracking-wider text-foreground uppercase mb-4 flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    Certifikácia
                  </h3>
                  <p className="text-foreground font-medium">{product.certification}</p>
                </div>
              )}

              <div className="pt-6">
                {product.statusType === "available" ? (
                  <Link href={`/contact?product=${product.categorySlug}`}>
                    <Button size="lg" className="w-full" data-testid="button-order-product">
                      Objednať produkt
                    </Button>
                  </Link>
                ) : (
                  <Link href={`/contact?product=${product.categorySlug}`}>
                    <Button size="lg" className="w-full" data-testid="button-request-quote">
                      Požiadať o cenovú ponuku
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-sm font-semibold tracking-wider text-foreground uppercase mb-6 flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  Vlastnosti
                </h3>
                <ul className="space-y-3">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-sm font-semibold tracking-wider text-foreground uppercase mb-6 flex items-center gap-2">
                  <Layers className="w-4 h-4" />
                  Technické špecifikácie
                </h3>
                <div className="space-y-3">
                  {product.specs.map((spec, index) => (
                    <div key={index} className="flex justify-between gap-4 py-2 border-b border-border last:border-0">
                      <span className="text-sm text-muted-foreground">{spec.label}</span>
                      <span className="text-sm font-medium text-foreground text-right">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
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
