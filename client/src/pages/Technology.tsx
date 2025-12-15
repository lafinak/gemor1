import Header from "@/components/Header";
import Footer from "@/components/Footer";

import goretexLogo from "@assets/Naša_spoločnosť_pracuje_s_materiálom_GORE-TEX_a_využíva_softv_1765837566942.webp";
import lectraLogo from "@assets/Naša_spoločnosť_pracuje_s_materiálom_GORE-TEX_a_využíva_softv_1765837566946.webp";
import windstopperLogo from "@assets/e7cd9f38-dc05-4b04-8a0c-0951a8ded2e5_1765837566943.png";
import goretexDiamondLogo from "@assets/Gemini_Generated_Image_6d9poz6d9poz6d9p_1765837566943.png";

export default function Technology() {
  return (
    <div className="min-h-screen bg-background">
      <Header currentPath="/technology" />
      <main className="pt-14">
        <div className="bg-black text-white py-16 px-6">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-4xl font-medium tracking-wide">
              MATERIALS & ENGINEERING
            </h1>
            <p className="mt-4 text-gray-400 max-w-3xl leading-relaxed">
              We utilize industry-leading technology and materials for mission-critical performance.
            </p>
          </div>
        </div>

        <section className="py-20 px-6 bg-card">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-sm font-medium tracking-widest text-muted-foreground uppercase mb-8">
              Strategic Partners
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="flex flex-col items-center p-8 bg-white dark:bg-gray-900 rounded-md border border-border">
                <img 
                  src={goretexLogo} 
                  alt="GORE-TEX Products" 
                  className="h-48 object-contain mb-6"
                  data-testid="img-goretex-logo"
                />
                <h3 className="text-lg font-semibold text-foreground mb-2">GORE-TEX</h3>
                <p className="text-center text-muted-foreground text-sm">
                  Industry-leading waterproof, windproof, and breathable membrane technology
                </p>
              </div>
              <div className="flex flex-col items-center p-8 bg-white dark:bg-gray-900 rounded-md border border-border">
                <img 
                  src={lectraLogo} 
                  alt="Lectra" 
                  className="h-48 object-contain mb-6"
                  data-testid="img-lectra-logo"
                />
                <h3 className="text-lg font-semibold text-foreground mb-2">LECTRA</h3>
                <p className="text-center text-muted-foreground text-sm">
                  Advanced cutting and design software for precision manufacturing
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-sm font-medium tracking-widest text-muted-foreground uppercase mb-8">
              Material Technologies
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 border border-border rounded-md">
                <div className="flex items-start gap-6">
                  <img 
                    src={goretexDiamondLogo} 
                    alt="GORE-TEX Pro" 
                    className="w-24 h-24 object-contain"
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">GORE-TEX PRO</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      The most rugged, breathable, durably waterproof protection for extended use in harsh conditions. Engineered for professionals who face the most demanding environments.
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-8 border border-border rounded-md">
                <div className="flex items-start gap-6">
                  <img 
                    src={windstopperLogo} 
                    alt="WINDSTOPPER" 
                    className="w-24 h-24 object-contain"
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">WINDSTOPPER</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Total windproof protection with maximum breathability. Ideal for high-activity use where wind protection is essential without sacrificing comfort.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 px-6 bg-card">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl font-medium text-foreground mb-6">
              Mission-Critical Performance
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Every piece of GEMOR equipment is built with industry-leading materials engineered for extreme conditions. We partner with the world's most advanced textile manufacturers to deliver uncompromising performance for police, rescue services, railways, and postal services across Europe.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
