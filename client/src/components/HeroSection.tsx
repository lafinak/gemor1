import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroImage from "@assets/generated_images/tactical_operator_mountain_hero.png";

interface HeroSectionProps {
  headline?: string;
  subheadline?: string;
  ctaText?: string;
}

export default function HeroSection({
  headline = "BUILT FOR PROFESSIONALS",
  subheadline = "Precision engineered tactical gear for those who demand uncompromising performance.",
  ctaText = "SHOP NOW",
}: HeroSectionProps) {
  return (
    <section className="relative h-[70vh] min-h-[500px] flex items-end overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pb-16">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-medium tracking-wide text-white mb-4">
          {headline}
        </h1>
        <p className="text-lg md:text-xl font-light text-white/80 mb-8 max-w-xl">
          {subheadline}
        </p>
        <Link href="/products">
          <Button
            size="lg"
            className="bg-white text-black hover:bg-gray-100 px-8 py-6 text-sm font-medium tracking-wider"
            data-testid="button-hero-cta"
          >
            {ctaText}
          </Button>
        </Link>
      </div>
    </section>
  );
}
