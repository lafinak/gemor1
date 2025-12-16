import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { FileText, Download, ChevronDown } from "lucide-react";
import { useState } from "react";

import euFondsImage from "@assets/eurofondyobrazok_1765837566945.jpg";
import euFlagsImage from "@assets/unnamed_(1)_1765837566943.jpg";
import aqapLogo from "@assets/V_GEMOR_Fashion_s.r.o._dodržiavame_najvyššie_štandardy_kvalit_1765843723521.webp";
import iso27001Logo from "@assets/V_GEMOR_Fashion_s.r.o._dodržiavame_najvyššie_štandardy_kvalit_1765843718973.webp";
import isoClusterLogo from "@assets/V_GEMOR_Fashion_s.r.o._dodržiavame_najvyššie_štandardy_kvalit_1765843711874.webp";

const euInnovationText = `V roku 2019 sa naša spoločnosť rozhodla uchádzať o dotáciu z EU fondov v operačnom programe Výskum a inovácie.

Hlavným cieľom projektu je inovácia výrobného procesu výroby špeciálnych odevov pre políciu, železnice či pošty a tým zvýšenie konkurencieschopnosti spoločnosti GEMOR Fashion s.r.o. Špecifickými cieľmi projektu sú:

Zvyšovanie efektívnosti a kvality výroby – nové inovatívne strojno-technologické vybavenie zabezpečí vyššiu rýchlosť a kvalitu výroby špeciálnych odevov

Znižovanie energetickej náročnosti výroby – všetky zariadenia budú mať nízku spotrebu elektrickej energie, čím sa zníži aj celková energetická náročnosť celého výrobného procesu firmy

Rast pridanej hodnoty a tržieb za vlastné výrobky – zavedením novej technológie sa rozširuje výroba podniku, zvýši sa objem tržieb, budú sa vyrábať kvalitnejšie výrobky s vyššou pridanou hodnotou. Nárast tržieb zabezpečí rýchlu návratnosť investícií, čím sa zabezpečí aj efektívnosť a hospodárnosť využitia nenávratného finančného prostriedku.

Predmetom projektu je obstaranie dlhodobého hmotného a nehmotného majetku súvisiaceho s inováciou výrobného procesu výroby špeciálnych odevov.

Hlavným očakávaným prínosom projektu bude zvýšenie kvality a pridanej hodnoty vyrobených špeciálnych odevov. Vyššia kvalita produktov okamžite podnieti nárast objednávok a tým pádom aj nárast tržieb. Realizácia projektu bude mať aj ďalšie prínosy nielen pre žiadateľa, ale aj pre dodávateľov a pre región.`;

const qualityPolicyText = `GEMOR Fashion s.r.o. sa zaväzuje dodržiavať najvyššie štandardy kvality, bezpečnosti a ochrany životného prostredia pri výrobe profesionálnych odevov.

Naše záväzky:

• Neustále zlepšovanie systému manažérstva kvality
• Dodržiavanie všetkých platných zákonov a predpisov
• Minimalizácia environmentálnych dopadov výroby
• Bezpečné a zdravé pracovné prostredie pre zamestnancov
• Ochrana dôverných informácií zákazníkov a partnerov
• Splnenie požiadaviek obranného priemyslu (NATO AQAP)

Certifikácie:
- ISO 9001:2015 – Systém manažérstva kvality
- ISO 14001:2015 – Systém environmentálneho manažérstva  
- ISO 45001:2018 – Systém manažérstva BOZP
- ISO 27001 – Systém manažérstva informačnej bezpečnosti
- AQAP 2110 – Požiadavky NATO na zabezpečenie kvality

Vedenie spoločnosti sa zaväzuje poskytovať zdroje potrebné na udržiavanie a zlepšovanie týchto systémov.

V Prešove, aktualizované 01.01.2024
Ing. Matúš Murajda, konateľ spoločnosti`;

const transportRulesText = `PREPRAVNÝ PORIADOK CESTNEJ NÁKLADNEJ DOPRAVY

Gemor Fashion, s. r. o.
Košická 44, 080 01 Prešov
IČO: 36 XXX XXX

podľa § 4 zákona NR SR č. 56/2012 Z. z. o cestnej doprave

Platný od: 15.03.2013

---

ODDIEL I – ZÁKLADNÉ USTANOVENIA

Článok 1 – Úvodné ustanovenia

1.1 Tento prepravný poriadok obsahuje prepravné podmienky dopravcu potrebné na uzavretie prepravnej zmluvy v zmysle Obchodného zákonníka a Občianskeho zákonníka.

1.2 Dopravcom je Gemor Fashion, s. r. o. so sídlom Košická 44, 080 01 Prešov, podnikajúca v cestnej nákladnej doprave na základe povolenia OÚ pre cestnú dopravu v Prešove zo dňa 14.03.2013.

1.3 Prepravou sa rozumie premiestnenie vecí, nákladov a priemyselných tovarov vo vnútroštátnej a medzinárodnej cestnej nákladnej doprave.

Článok 2 – Rozsah služieb

Dopravca vykonáva:
a) vnútroštátnu cestnú nákladnú dopravu
b) medzinárodnú cestnú nákladnú dopravu

Charakter prepravy:
a) vozové zásielky (nad 2500 kg)
b) kusové zásielky

Článok 3 – Druhy prepráv

Dopravca prepravuje:
a) náklad na paletách
b) náklad na ramienkach
c) voľne uložený náklad
d) iné druhy podľa dohody

Článok 4 – Veci vylúčené z prepravy

Z prepravy sú vylúčené:
a) veci zakázané právnymi predpismi
b) nebezpečné veci podľa ADR bez povolenia
c) nadrozmerné zásielky bez špeciálneho povolenia
d) živé zvieratá
e) predmety vysokej hodnoty (umelecké zbierky, starožitnosti)

---

ODDIEL II – ZMLUVA O PREPRAVE

Článok 5 – Uzavretie zmluvy

5.1 Zmluva sa riadi §§ 610-629 Obchodného zákonníka (podnikatelia) alebo §§ 765-773 Občianskeho zákonníka (nepodnikatelia).

5.2 Objednávka prepravy môže byť podaná písomne, e-mailom, faxom alebo telefonicky s následným písomným potvrdením.

5.3 Zmluva vzniká prijatím objednávky alebo prevzatím zásielky.

Článok 6 – Zodpovednosť

6.1 Dopravca zodpovedá za škodu na zásielke od prevzatia do vydania príjemcovi.

6.2 Dopravca nezodpovedá za škodu spôsobenú:
- odosielateľom alebo príjemcom
- vadou alebo povahou zásielky
- vyššou mocou
- vadným obalom

---

ODDIEL III – ZÁVEREČNÉ USTANOVENIA

Článok 7 – Reklamácie

Reklamácie sa uplatňujú písomne do 6 mesiacov od vydania zásielky. Sťažnosti preskúmava Slovenská obchodná inšpekcia.

Článok 8 – Platnosť

Tento prepravný poriadok je platný od 15.03.2013 a je zverejnený na gemor.sk.

---

V Prešove, 15.03.2013
Ing. Matúš Murajda
konateľ spoločnosti

Schválené valným zhromaždením GEMOR Fashion s.r.o.`;

type DocumentSection = "eu-project" | "quality" | "transport" | null;

export default function Documents() {
  const [openSection, setOpenSection] = useState<DocumentSection>(null);

  const toggleSection = (section: DocumentSection) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-background">
      <Header currentPath="/documents" />
      <main className="pt-14">
        <div className="bg-black text-white py-10 px-6">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-xl md:text-2xl font-medium">
              Dokumenty a predpisy
            </h1>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-6 py-12">
          <div className="border-b border-border">
            <button
              onClick={() => toggleSection("eu-project")}
              className="w-full py-4 flex items-center justify-between text-left hover-elevate"
              data-testid="btn-eu-project"
            >
              <div className="flex items-center gap-3">
                <FileText className="w-4 h-4 text-muted-foreground" />
                <span className="font-medium text-foreground">Operačný program Výskum a inovácie</span>
              </div>
              <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${openSection === "eu-project" ? "rotate-180" : ""}`} />
            </button>
            
            {openSection === "eu-project" && (
              <div className="pb-6 pt-2">
                <div className="mb-6">
                  <img 
                    src={euFondsImage} 
                    alt="Eurofondy - Operačný program" 
                    className="max-w-md border border-border"
                    data-testid="img-eu-funds"
                  />
                </div>
                <div className="flex items-center gap-3 mb-6">
                  <img 
                    src={euFlagsImage} 
                    alt="EÚ a SR" 
                    className="h-8"
                  />
                </div>
                <div className="text-sm text-foreground leading-relaxed whitespace-pre-line max-w-3xl">
                  {euInnovationText}
                </div>
              </div>
            )}
          </div>

          <div className="border-b border-border">
            <button
              onClick={() => toggleSection("quality")}
              className="w-full py-4 flex items-center justify-between text-left hover-elevate"
              data-testid="btn-quality-policy"
            >
              <div className="flex items-center gap-3">
                <FileText className="w-4 h-4 text-muted-foreground" />
                <span className="font-medium text-foreground">Politika kvality, BOZP a environmentu</span>
              </div>
              <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${openSection === "quality" ? "rotate-180" : ""}`} />
            </button>
            
            {openSection === "quality" && (
              <div className="pb-6 pt-2">
                <div className="text-sm text-foreground leading-relaxed whitespace-pre-line max-w-3xl mb-8">
                  {qualityPolicyText}
                </div>
                <div className="flex items-center gap-6 flex-wrap">
                  <img 
                    src={isoClusterLogo} 
                    alt="ISO certifikáty" 
                    className="h-20"
                    data-testid="img-iso-cluster"
                  />
                  <img 
                    src={iso27001Logo} 
                    alt="ISO 27001" 
                    className="h-20"
                    data-testid="img-iso-27001"
                  />
                  <img 
                    src={aqapLogo} 
                    alt="AQAP 2110" 
                    className="h-20"
                    data-testid="img-aqap-2110"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="border-b border-border">
            <button
              onClick={() => toggleSection("transport")}
              className="w-full py-4 flex items-center justify-between text-left hover-elevate"
              data-testid="btn-transport-rules"
            >
              <div className="flex items-center gap-3">
                <FileText className="w-4 h-4 text-muted-foreground" />
                <span className="font-medium text-foreground">Prepravný poriadok</span>
              </div>
              <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${openSection === "transport" ? "rotate-180" : ""}`} />
            </button>
            
            {openSection === "transport" && (
              <div className="pb-6 pt-2">
                <div 
                  className="text-sm text-foreground leading-relaxed whitespace-pre-line max-w-3xl max-h-[500px] overflow-y-auto"
                  data-testid="transport-rules-content"
                >
                  {transportRulesText}
                </div>
              </div>
            )}
          </div>

          <div className="mt-10 pt-6 border-t border-border">
            <p className="text-xs text-muted-foreground">
              Dokumenty sú zverejnené v súlade so zákonom NR SR č. 56/2012 Z. z. o cestnej doprave a internými predpismi spoločnosti GEMOR Fashion s.r.o.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
