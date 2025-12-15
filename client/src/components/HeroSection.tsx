import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import heroImage from "@assets/generated_images/tactical_operator_mountain_hero.png";

interface HeroSectionProps {
  headline?: string;
  subheadline?: string;
  ctaText?: string;
  onCtaClick?: () => void;
}

export default function HeroSection({
  headline = "UNCOMPROMISING PERFORMANCE",
  subheadline = "Precision Engineered.",
  ctaText = "EXPLORE COLLECTION",
  onCtaClick,
}: HeroSectionProps) {
  const handleClick = () => {
    if (onCtaClick) {
      onCtaClick();
    } else {
      console.log("CTA clicked");
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
      
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-wider text-white mb-4">
          {headline}
        </h1>
        <p className="text-xl md:text-2xl font-light tracking-widest text-white/80 mb-12">
          {subheadline}
        </p>
        <Button
          size="lg"
          onClick={handleClick}
          className="px-10 py-6 text-sm font-semibold tracking-widest"
          data-testid="button-hero-cta"
        >
          {ctaText}
        </Button>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="h-8 w-8 text-white/60" />
      </div>
    </section>
  );
}
