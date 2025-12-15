import Header from "@/components/Header";
import Footer from "@/components/Footer";

import isoLogos from "@assets/V_GEMOR_Fashion_s.r.o._dodržiavame_najvyššie_štandardy_kvalit_1765837566942.webp";
import jacketsPhoto from "@assets/Snímka_obrazovky_2025-12-15_225041_1765837566945.png";
import euFlagsImage from "@assets/GEMOR_Fashion_s.r.o._pôsobí_v_oblasti_pracovných_odevov_od_ro_1765837566946.webp";
import awardPhoto from "@assets/OIP_1765837566945.webp";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Header currentPath="/about" />
      <main className="pt-14">
        <div className="bg-black text-white py-16 px-6">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-4xl font-medium tracking-wide">
              ABOUT GEMOR FASHION
            </h1>
            <p className="mt-4 text-gray-400 max-w-3xl leading-relaxed">
              Professional workwear manufacturer serving police, rescue services, railways, and postal services across Europe.
            </p>
          </div>
        </div>

        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-sm font-medium tracking-widest text-muted-foreground uppercase mb-4">
                  Our Mission
                </h2>
                <p className="text-lg text-foreground leading-relaxed mb-6">
                  GEMOR Fashion s.r.o. is dedicated to providing comprehensive services in the development, production, and maintenance of professional apparel for both international and domestic markets.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We specialize in producing high-quality workwear for demanding professions including law enforcement, emergency services, transportation, and industrial sectors. Our commitment to excellence drives every aspect of our manufacturing process.
                </p>
              </div>
              <div className="flex justify-center">
                <img 
                  src={euFlagsImage} 
                  alt="GEMOR Fashion - European Quality" 
                  className="max-w-sm w-full"
                  data-testid="img-gemor-flags"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 px-6 bg-card">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-sm font-medium tracking-widest text-muted-foreground uppercase mb-8 text-center">
              Certifications & Standards
            </h2>
            <div className="flex flex-col items-center">
              <img 
                src={isoLogos} 
                alt="ISO Certifications - 9001:2015, 14001:2015, 45001:2018" 
                className="max-w-md w-full mb-8"
                data-testid="img-iso-certifications"
              />
              <p className="text-center text-foreground max-w-2xl leading-relaxed">
                Certified by the highest international standards for defense and quality management (AQAP 2110, ISO Series).
              </p>
              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-3xl">
                <div className="text-center p-4">
                  <p className="text-2xl font-bold text-foreground">ISO 9001</p>
                  <p className="text-sm text-muted-foreground">Quality Management</p>
                </div>
                <div className="text-center p-4">
                  <p className="text-2xl font-bold text-foreground">ISO 14001</p>
                  <p className="text-sm text-muted-foreground">Environmental Management</p>
                </div>
                <div className="text-center p-4">
                  <p className="text-2xl font-bold text-foreground">ISO 45001</p>
                  <p className="text-sm text-muted-foreground">Occupational Health & Safety</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative py-32 px-6">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${jacketsPhoto})` }}
          />
          <div className="absolute inset-0 bg-black/70" />
          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <h2 className="text-sm font-medium tracking-widest text-gray-400 uppercase mb-4">
              Our History
            </h2>
            <h3 className="text-2xl md:text-4xl font-medium text-white mb-6">
              Manufacturing Excellence Since 1995
            </h3>
            <p className="text-gray-300 leading-relaxed max-w-2xl mx-auto">
              For nearly three decades, GEMOR Fashion has been at the forefront of professional workwear manufacturing in Central Europe. Our state-of-the-art production facilities in Slovakia manufacture specialized uniforms and protective gear for police forces, rescue services, railways, and postal services. Each garment is crafted with precision using the highest quality materials.
            </p>
          </div>
        </section>

        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-sm font-medium tracking-widest text-muted-foreground uppercase mb-8 text-center">
              Recognition & Awards
            </h2>
            <div className="flex flex-col md:flex-row items-center gap-8 justify-center">
              <img 
                src={awardPhoto} 
                alt="GEMOR Fashion Award-Winning Product" 
                className="max-w-sm w-full rounded-md"
                data-testid="img-award"
              />
              <div className="max-w-md">
                <h3 className="text-xl font-semibold text-foreground mb-4">Industry Recognition</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our products have received recognition at international trade shows and exhibitions, demonstrating our commitment to innovation and quality in professional workwear manufacturing.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 px-6 bg-card">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-sm font-medium tracking-widest text-muted-foreground uppercase mb-8 text-center">
              Company Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-6 border border-border rounded-md">
                <h3 className="font-semibold text-foreground mb-2">Quality & Integrity</h3>
                <p className="text-muted-foreground text-sm">Honesty and morality in business, continuous improvement in quality, environment, and safety.</p>
              </div>
              <div className="p-6 border border-border rounded-md">
                <h3 className="font-semibold text-foreground mb-2">Customer Focus</h3>
                <p className="text-muted-foreground text-sm">Orientation to customer needs with continuous efforts to increase satisfaction.</p>
              </div>
              <div className="p-6 border border-border rounded-md">
                <h3 className="font-semibold text-foreground mb-2">Environmental Responsibility</h3>
                <p className="text-muted-foreground text-sm">Friendly behavior towards the environment, minimizing negative environmental impacts.</p>
              </div>
              <div className="p-6 border border-border rounded-md">
                <h3 className="font-semibold text-foreground mb-2">Professional Excellence</h3>
                <p className="text-muted-foreground text-sm">High expertise and professionalism, loyalty to our partners and customers.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
