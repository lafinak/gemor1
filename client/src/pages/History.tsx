import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Truck, Mountain } from "lucide-react";

import jacketsImage from "@assets/Snímka_obrazovky_2025-12-15_225041_1765837566945.png";

const sectors = [
  {
    id: "emergency",
    icon: Shield,
    image: jacketsImage,
    sector: "SEKTOR: ZÁCHRANNÉ ZLOŽKY",
    headline: "Integrovaný záchranný systém",
    description: "Dlhodobý dodávateľ špeciálnych ochranných odevov pre Hasičský a záchranný zbor (HaZZ), Políciu a Záchranné zdravotné služby.",
    hasImage: true,
  },
  {
    id: "logistics",
    icon: Truck,
    sector: "SEKTOR: LOGISTIKA A ŠTÁTNA SPRÁVA",
    headline: "Zahraničné trhy & Logistika",
    description: "Výroba uniforiem a pracovných odevov pre veľké logistické subjekty, vrátane Rakúskej pošty (Österreichische Post) a železničných spoločností.",
    hasImage: false,
  },
  {
    id: "outdoor",
    icon: Mountain,
    sector: "SEKTOR: OUTDOOR & PERFORMANCE",
    headline: "Civilný a Outdoor sektor",
    description: "Vývoj a výroba technického oblečenia pre prémiové outdoorové značky s využitím membrán GORE-TEX.",
    hasImage: false,
  },
];

export default function History() {
  return (
    <div className="min-h-screen bg-white dark:bg-background">
      <Header currentPath="/history" />
      <main className="pt-14">
        <div className="bg-black text-white py-12 px-6">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-3xl font-medium tracking-wide">
              REALIZOVANÉ PROJEKTY A REFERENCIE
            </h1>
            <p className="mt-2 text-gray-400">
              Portfólio projektov a kľúčové sektory pôsobenia
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {sectors.map((sector) => (
              <Card 
                key={sector.id} 
                className="overflow-hidden"
                data-testid={`card-sector-${sector.id}`}
              >
                <div className="aspect-[4/3] bg-muted relative overflow-hidden">
                  {sector.hasImage && sector.image ? (
                    <img 
                      src={sector.image} 
                      alt={sector.headline}
                      className="w-full h-full object-cover"
                      data-testid={`img-sector-${sector.id}`}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900">
                      <sector.icon className="w-16 h-16 text-gray-400 dark:text-gray-600" />
                    </div>
                  )}
                </div>
                <CardContent className="p-6">
                  <p className="text-xs font-medium text-muted-foreground tracking-wider mb-2">
                    {sector.sector}
                  </p>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    {sector.headline}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {sector.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
