import Header from "@/components/Header";
import B2BProductCard from "@/components/B2BProductCard";
import Footer from "@/components/Footer";

import jacketsImage from "@assets/Snímka_obrazovky_2025-12-15_225041_1765837566945.png";
import goretexLogo from "@assets/Naša_spoločnosť_pracuje_s_materiálom_GORE-TEX_a_využíva_softv_1765837566942.webp";
import aqapLogo from "@assets/V_GEMOR_Fashion_s.r.o._dodržiavame_najvyššie_štandardy_kvalit_1765843723521.webp";

const products = [
  {
    id: "zachranne-zlozky",
    category: "VÝROBA PRE ZÁCHRANNÉ ZLOŽKY",
    title: "Zásahové a Služobné Odevy",
    description: "Komplexná výroba uniforiem pre HaZZ, Políciu a Záchranné služby.",
    imageUrl: jacketsImage,
    tag: "B2B Kontrakt",
    buttonText: "Mám záujem o výrobu",
  },
  {
    id: "goretex-program",
    category: "OUTDOOR & GORE-TEX PROGRAM",
    title: "Outdoor Civilná Kolekcia",
    description: "Špičkové membránové bundy dostupné aj pre verejnosť (B2C).",
    imageUrl: goretexLogo,
    tag: "Predaj pre verejnosť",
    buttonText: "Zobraziť ponuku",
  },
  {
    id: "takticka-vystroj",
    category: "TAKTICKÁ VÝSTROJ (NATO)",
    title: "Bojové Uniformy (Combat)",
    description: "Výroba podľa vojenských špecifikácií a noriem AQAP 2110.",
    imageUrl: aqapLogo,
    tag: "B2B Kontrakt",
    buttonText: "Mám záujem o výrobu",
  },
];

export default function Products() {
  return (
    <div className="min-h-screen bg-white dark:bg-background">
      <Header currentPath="/products" />
      
      <main className="pt-14">
        <div className="relative bg-black text-white">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{
              backgroundImage: `url(${jacketsImage})`,
            }}
          />
          <div className="relative max-w-7xl mx-auto px-6 py-16">
            <p className="text-sm text-gray-400 mb-2 tracking-wider">GEMOR FASHION</p>
            <h1 className="text-2xl md:text-4xl font-medium tracking-wide mb-4">
              VÝROBNÝ PROGRAM
            </h1>
            <p className="text-gray-300 max-w-xl">
              Profesionálna konfekcia pre ozbrojené zložky, záchranné služby a priemysel. 
              Certifikovaná výroba podľa NATO a ISO noriem.
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-background">
          <div className="max-w-7xl mx-auto px-6 py-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {products.map((product) => (
                <B2BProductCard
                  key={product.id}
                  id={product.id}
                  category={product.category}
                  title={product.title}
                  description={product.description}
                  imageUrl={product.imageUrl}
                  tag={product.tag}
                  buttonText={product.buttonText}
                />
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
