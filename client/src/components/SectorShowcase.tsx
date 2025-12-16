import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

import jacketsImage from "@assets/Snímka_obrazovky_2025-12-15_225041_1765837566945.png";
import productionImage from "@assets/presov-gemor_fashion-grand_prix4_1765837566944.jpg";
import companyImage from "@assets/GEMOR_Fashion_s.r.o._pôsobí_v_oblasti_pracovných_odevov_od_ro_1765837566946.webp";

const sectors = [
  {
    id: "zachranne-zlozky",
    title: "Záchranné Zložky",
    description: "Hasičský a záchranný zbor, Polícia, Záchranné zdravotné služby",
    image: jacketsImage,
    href: "/products",
  },
  {
    id: "ozbrojene-zlozky",
    title: "Ozbrojené Zložky",
    description: "Armáda, Colná správa, Bezpečnostné služby",
    image: productionImage,
    href: "/products",
  },
  {
    id: "priemysel-logistika",
    title: "Priemysel & Logistika",
    description: "Železnice, Pošta, Priemyselné podniky",
    image: companyImage,
    href: "/products",
  },
];

export default function SectorShowcase() {
  return (
    <section className="py-20 px-6 bg-white dark:bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-sm font-medium tracking-widest text-muted-foreground uppercase mb-4">
            Naše Zameranie
          </h2>
          <p className="text-2xl md:text-3xl font-medium text-foreground">
            Špecializované riešenia pre kľúčové sektory
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {sectors.map((sector) => (
            <Link key={sector.id} href={sector.href}>
              <Card 
                className="group overflow-hidden cursor-pointer hover-elevate"
                data-testid={`sector-card-${sector.id}`}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={sector.image}
                    alt={sector.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-1">
                        {sector.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {sector.description}
                      </p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors flex-shrink-0" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
