import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { FileText, ChevronDown, Globe, Shield, Truck } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import euFondsImage from "@assets/eurofondyobrazok_1765837566945.jpg";
import euFlagsImage from "@assets/unnamed_(1)_1765837566943.jpg";

const euInnovationText = `V roku 2019 sa naša spoločnosť rozhodla uchádzať o dotáciu z EU fondov v operačnom programe Výskum a inovácie.

Hlavným cieľom projektu je inovácia výrobného procesu výroby špeciálnych odevov pre políciu, železnice či pošty a tým zvýšenie konkurencieschopnosti spoločnosti GEMOR Fashion s.r.o. Špecifickými cieľmi projektu sú:

• Zvyšovanie efektívnosti a kvality výroby – nové inovatívne strojno-technologické vybavenie zabezpečí vyššiu rýchlosť a kvalitu výroby špeciálnych odevov

• Znižovanie energetickej náročnosti výroby – všetky zariadenia budú mať nízku spotrebu elektrickej energie, čím sa zníži aj celková energetická náročnosť celého výrobného procesu firmy

• Rast pridanej hodnoty a tržieb za vlastné výrobky – zavedením novej technológie sa rozširuje výroba podniku, zvýši sa objem tržieb, budú sa vyrábať kvalitnejšie výrobky s vyššou pridanou hodnotou`;

const qualityPolicyText = `Poslanie spoločnosti
Poslaním spoločnosti GEMOR FASHION, s.r.o. je stať sa spoločnosťou profesionálne zabezpečujúcou komplexné činnosti (vývoj, výroba a servis) v oblasti produkcie konfekcie tak pre zahraničné trhy, ako aj pre domáci trh.

Hodnoty spoločnosti
• Čestnosť a morálnosť v podnikaní
• Orientácia na potreby zákazníka – neustále zvyšovanie spokojnosti
• Vysoká odbornosť a profesionalita
• Lojalita
• Kontinuálne zlepšovanie v oblasti kvality, environmentu, BOZP a informačnej bezpečnosti
• Priateľské správanie sa k životnému prostrediu
• Dodržiavanie zásad BOZP – prevenciou predchádzať úrazom a poškodeniu zdravia
• Zabezpečenie dostupnosti, integrity a dôvernosti údajov a informácií`;

const transportRulesText = `Prepravný poriadok cestnej nákladnej dopravy

Gemor Fashion, s. r. o., so sídlom na Košickej 44, 08001 Prešov, podľa § 4 zákona Národnej rady Slovenskej republiky č. 56/2012 Z. z. o cestnej doprave v znení neskorších predpisov.

Základné ustanovenia:
• Tento prepravný poriadok obsahuje prepravné podmienky dopravcu potrebné na uzavretie prepravnej zmluvy v zmysle Obchodného zákonníka a občianskeho zákonníka v platnom znení.

• Prepravou podľa tohto prepravného poriadku je premiestnenie vecí, nákladov, priemyselných tovarov a iných požadovaných druhov tovarov v medzinárodnej a vnútroštátnej cestnej nákladnej doprave.

• Dopravca vykonáva nákladnú cestnú dopravu:
  - vnútroštátna cestná nákladná doprava
  - medzinárodná cestná nákladná doprava`;

export default function Documents() {
  return (
    <div className="min-h-screen bg-white dark:bg-background">
      <Header currentPath="/documents" />
      <main className="pt-14">
        <div className="bg-black text-white py-12 px-6">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-3xl font-medium tracking-wide">
              DOCUMENTS
            </h1>
            <p className="mt-2 text-gray-400">
              Legal documents, certifications, and company resources
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-6 py-16">
          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="eu-innovation" className="border border-border rounded-md px-6">
              <AccordionTrigger className="py-6" data-testid="accordion-eu-innovation">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-md bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                    <Globe className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-foreground">EU Innovation Project</h3>
                    <p className="text-sm text-muted-foreground">Operačný program Výskum a inovácie</p>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-6">
                <div className="space-y-6">
                  <img 
                    src={euFondsImage} 
                    alt="EU Innovation Project Details" 
                    className="w-full max-w-2xl rounded-md border border-border"
                    data-testid="img-eu-funds"
                  />
                  <div className="flex items-center gap-4">
                    <img 
                      src={euFlagsImage} 
                      alt="EU and Slovakia Flags" 
                      className="h-12 object-contain"
                    />
                  </div>
                  <div className="text-foreground whitespace-pre-line leading-relaxed">
                    {euInnovationText}
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="quality-policy" className="border border-border rounded-md px-6">
              <AccordionTrigger className="py-6" data-testid="accordion-quality-policy">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-md bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-foreground">Quality Policy</h3>
                    <p className="text-sm text-muted-foreground">Internal Quality & Safety Directive</p>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-6">
                <div className="text-foreground whitespace-pre-line leading-relaxed">
                  {qualityPolicyText}
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="transport-rules" className="border border-border rounded-md px-6">
              <AccordionTrigger className="py-6" data-testid="accordion-transport-rules">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-md bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                    <Truck className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-foreground">Prepravný Poriadok / Transport Rules</h3>
                    <p className="text-sm text-muted-foreground">Mandatory legal disclosure</p>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-6">
                <div className="text-foreground whitespace-pre-line leading-relaxed">
                  {transportRulesText}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </main>
      <Footer />
    </div>
  );
}
