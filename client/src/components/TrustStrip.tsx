import aqapLogo from "@assets/V_GEMOR_Fashion_s.r.o._dodržiavame_najvyššie_štandardy_kvalit_1765843723521.webp";
import iso27001Logo from "@assets/V_GEMOR_Fashion_s.r.o._dodržiavame_najvyššie_štandardy_kvalit_1765843718973.webp";
import isoClusterLogo from "@assets/V_GEMOR_Fashion_s.r.o._dodržiavame_najvyššie_štandardy_kvalit_1765843711874.webp";
import goretexLogo from "@assets/Naša_spoločnosť_pracuje_s_materiálom_GORE-TEX_a_využíva_softv_1765837566942.webp";
import lectraLogo from "@assets/Naša_spoločnosť_pracuje_s_materiálom_GORE-TEX_a_využíva_softv_1765837566946.webp";

const trustLogos = [
  { id: "aqap", src: aqapLogo, alt: "AQAP 2110 Certified" },
  { id: "iso27001", src: iso27001Logo, alt: "ISO 27001 Information Security" },
  { id: "iso-cluster", src: isoClusterLogo, alt: "ISO 9001, ISO 14001, ISO 45001" },
  { id: "goretex", src: goretexLogo, alt: "GORE-TEX Partner" },
  { id: "lectra", src: lectraLogo, alt: "Lectra Technology Partner" },
];

export default function TrustStrip() {
  return (
    <section className="bg-gray-50 dark:bg-muted/30 py-8 px-6 border-b border-border">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-center items-center gap-8 md:gap-12 flex-wrap">
          {trustLogos.map((logo) => (
            <img
              key={logo.id}
              src={logo.src}
              alt={logo.alt}
              className="h-12 md:h-16 object-contain grayscale hover:grayscale-0 transition-all duration-300"
              data-testid={`trust-logo-${logo.id}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
