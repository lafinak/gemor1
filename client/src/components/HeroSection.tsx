import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroImage from "@assets/generated_images/tactical_operator_mountain_hero.png";
import gemorlFashionLogo from "@assets/77462223-14a5-483d-870b-7252324d940a_1768230896495.jpg";

interface HeroSectionProps {
  headline?: string;
  subheadline?: string;
  primaryButtonText?: string;
  secondaryButtonText?: string;
}

export default function HeroSection({
  headline = "GEMOR FASHION - Špeciálna konfekcia pre ozbrojené zložky a priemysel.",
  subheadline = "Vývoj a výroba certifikovaných ochranných odevov podľa noriem NATO (AQAP 2110) a ISO.",
  primaryButtonText = "Prehliadnuť Produkty",
  secondaryButtonText = "Certifikáty",
}: HeroSectionProps) {
  return (
    <section className="relative h-[70vh] min-h-[500px] flex items-end overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pb-16">
        <div className="mb-4">
          <img 
            src={gemorlFashionLogo} 
            alt="GEMOR Fashion" 
            className="h-12 md:h-16 lg:h-20 w-auto bg-white px-3 py-2"
          />
        </div>
        <p className="text-lg md:text-xl lg:text-2xl font-medium tracking-wide text-white mb-2 max-w-2xl">
          Špeciálna konfekcia pre ozbrojené zložky a priemysel
        </p>
        <p className="text-base md:text-lg font-light text-white/80 mb-8 max-w-xl">
          {subheadline}
        </p>
        <div className="flex flex-wrap gap-4">
          <Link href="/products">
            <Button
              size="lg"
              className="bg-white text-black hover:bg-gray-100 px-8 py-6 text-sm font-medium tracking-wider"
              data-testid="button-hero-products"
            >
              {primaryButtonText}
            </Button>
          </Link>
          <Link href="/documents">
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white backdrop-blur-sm bg-white/10 px-8 py-6 text-sm font-medium tracking-wider"
              data-testid="button-hero-certificates"
            >
              {secondaryButtonText}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
