import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

import jacketsImage from "@assets/Snímka_obrazovky_2025-12-15_225041_1765837566945.png";
import goretexLogo from "@assets/Naša_spoločnosť_pracuje_s_materiálom_GORE-TEX_a_využíva_softv_1765837566942.webp";
import aqapLogo from "@assets/V_GEMOR_Fashion_s.r.o._dodržiavame_najvyššie_štandardy_kvalit_1765843723521.webp";

const capabilities = [
  {
    id: "zachranne-zlozky",
    category: "VÝROBA PRE ZÁCHRANNÉ ZLOŽKY",
    title: "Zásahové a Služobné Odevy",
    description: "Komplexná výroba uniforiem pre HaZZ, Políciu a Záchranné služby.",
    imageUrl: jacketsImage,
    tag: "B2B Kontrakt",
    referenceText: `Integrovaný záchranný systém

Dlhodobý dodávateľ špeciálnych ochranných odevov pre Hasičský a záchranný zbor (HaZZ), Políciu SR a Záchranné zdravotné služby.

Naše produkty spĺňajú najprísnejšie bezpečnostné normy vrátane EN 469 pre zásahové odevy hasičov. Spolupracujeme priamo s veliteľstvom HaZZ na vývoji nových riešení pre extrémne podmienky.

Kľúčové referencie:
• Hasičský a záchranný zbor SR - komplexné vybavenie
• Polícia Slovenskej republiky - služobné uniformy
• Záchranná zdravotná služba - pracovné odevy
• Horská záchranná služba - technické odevy`,
  },
  {
    id: "takticka-vystroj",
    category: "TAKTICKÁ VÝSTROJ (NATO)",
    title: "Bojové Uniformy (Combat)",
    description: "Výroba podľa vojenských špecifikácií a noriem AQAP 2110.",
    imageUrl: aqapLogo,
    tag: "B2B Kontrakt",
    referenceText: `Výroba podľa vojenských špecifikácií

Certifikovaný dodávateľ pre ozbrojené sily podľa normy AQAP 2110 (NATO). Naše výrobky spĺňajú najvyššie štandardy kvality požadované pre obranný priemysel.

Špecializujeme sa na výrobu bojových uniforiem s použitím materiálov No-Melt / No-Drip, ktoré poskytujú ochranu pred tepelným žiarením a plameňom.

Kľúčové referencie:
• Ozbrojené sily Slovenskej republiky
• Colná správa SR
• Väzenská služba SR
• Bezpečnostné zložky členských štátov NATO`,
  },
  {
    id: "goretex-program",
    category: "OUTDOOR & GORE-TEX PROGRAM",
    title: "Outdoor Civilná Kolekcia",
    description: "Špičkové membránové bundy dostupné aj pre verejnosť (B2C).",
    imageUrl: goretexLogo,
    tag: "Predaj pre verejnosť",
    referenceText: `Civilný a Outdoor sektor

Výroba uniforiem pre logistiku a civilný trh s využitím najmodernejších materiálov a technológií. Sme oficiálnym partnerom GORE-TEX pre strednú Európu.

Naše technické odevy využívajú 3-vrstvový GORE-TEX Pro Shell laminát, ktorý poskytuje maximálnu ochranu pred počasím pri zachovaní priedušnosti.

Kľúčové referencie:
• Österreichische Post (Rakúska pošta)
• ÖBB (Rakúske železnice)
• ZSSK (Železničná spoločnosť Slovensko)
• Prémiové outdoorové značky (OEM výroba)`,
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
              VÝROBNÉ KAPACITY & REFERENCIE
            </h1>
            <p className="mt-2 text-gray-400">
              Čo vyrábame a pre koho
            </p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-6 py-16 space-y-16">
          {capabilities.map((cap, index) => (
            <div 
              key={cap.id} 
              className={`${index > 0 ? "pt-16 border-t border-border" : ""}`}
              data-testid={`capability-block-${cap.id}`}
            >
              <Card className="overflow-hidden mb-8">
                <div className="md:flex">
                  <div className="md:w-1/3 aspect-[4/3] md:aspect-auto bg-muted flex items-center justify-center p-8">
                    <img
                      src={cap.imageUrl}
                      alt={cap.title}
                      className="max-w-full max-h-32 object-contain"
                      data-testid={`img-capability-${cap.id}`}
                    />
                  </div>
                  <CardContent className="md:w-2/3 p-6 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <p className="text-xs font-medium text-muted-foreground tracking-wider uppercase">
                        {cap.category}
                      </p>
                      <Badge variant={cap.tag === "Predaj pre verejnosť" ? "default" : "secondary"} className="text-xs">
                        {cap.tag}
                      </Badge>
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {cap.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {cap.description}
                    </p>
                  </CardContent>
                </div>
              </Card>

              <div className="prose prose-sm dark:prose-invert max-w-none">
                <div className="text-foreground whitespace-pre-line leading-relaxed">
                  {cap.referenceText}
                </div>
              </div>

              <div className="mt-6">
                <Link href={`/contact?interest=${cap.id}`}>
                  <Button variant="outline" data-testid={`btn-contact-${cap.id}`}>
                    Kontaktovať pre ponuku
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
