import Header from "@/components/Header";
import BrandStatement from "@/components/BrandStatement";
import Footer from "@/components/Footer";

import heroImage from "@assets/generated_images/tactical_operator_mountain_hero.png";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Header currentPath="/about" />
      <main className="pt-16">
        <section className="relative py-32 px-6">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url(${heroImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <h1 className="text-3xl md:text-5xl font-bold tracking-wider text-foreground uppercase mb-8">
              DESIGNED FOR PURPOSE
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              VERTEX was founded on a single principle: build the best tactical
              equipment in the world, without compromise.
            </p>
          </div>
        </section>

        <section className="py-24 px-6 bg-card">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-12">
              <div>
                <h2 className="text-sm font-medium tracking-widest text-primary uppercase mb-4">
                  OUR MISSION
                </h2>
                <p className="text-lg text-foreground leading-relaxed">
                  We exist to equip those who operate in the world's most
                  demanding environments. From special operations forces to
                  search and rescue teams, our equipment is designed for
                  professionals who cannot afford failure.
                </p>
              </div>

              <div>
                <h2 className="text-sm font-medium tracking-widest text-primary uppercase mb-4">
                  ENGINEERING EXCELLENCE
                </h2>
                <p className="text-lg text-foreground leading-relaxed">
                  Every stitch, every material choice, every design decision is
                  driven by a singular focus: performance under pressure. We
                  work directly with operators in the field to understand their
                  needs, then engineer solutions that exceed their expectations.
                </p>
              </div>

              <div>
                <h2 className="text-sm font-medium tracking-widest text-primary uppercase mb-4">
                  TESTED IN THE FIELD
                </h2>
                <p className="text-lg text-foreground leading-relaxed">
                  Our products undergo rigorous testing in real-world
                  conditions. From arctic expeditions to desert operations, we
                  validate our equipment where it matters most—in the hands of
                  professionals doing extraordinary work.
                </p>
              </div>

              <div>
                <h2 className="text-sm font-medium tracking-widest text-primary uppercase mb-4">
                  BUILT TO LAST
                </h2>
                <p className="text-lg text-foreground leading-relaxed">
                  We stand behind every product we make. Our equipment is built
                  with premium materials and backed by our commitment to
                  quality. When you invest in VERTEX, you're investing in gear
                  that will perform for years to come.
                </p>
              </div>
            </div>
          </div>
        </section>

        <BrandStatement />

        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold tracking-wider text-foreground uppercase text-center mb-16">
              BY THE NUMBERS
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <p className="text-4xl md:text-5xl font-bold text-primary">
                  15+
                </p>
                <p className="mt-2 text-sm text-muted-foreground tracking-wider uppercase">
                  Years Experience
                </p>
              </div>
              <div className="text-center">
                <p className="text-4xl md:text-5xl font-bold text-primary">
                  50+
                </p>
                <p className="mt-2 text-sm text-muted-foreground tracking-wider uppercase">
                  Countries Served
                </p>
              </div>
              <div className="text-center">
                <p className="text-4xl md:text-5xl font-bold text-primary">
                  100K+
                </p>
                <p className="mt-2 text-sm text-muted-foreground tracking-wider uppercase">
                  Units Deployed
                </p>
              </div>
              <div className="text-center">
                <p className="text-4xl md:text-5xl font-bold text-primary">
                  99%
                </p>
                <p className="mt-2 text-sm text-muted-foreground tracking-wider uppercase">
                  Satisfaction Rate
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
