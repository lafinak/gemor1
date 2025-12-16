import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import TrustStrip from "@/components/TrustStrip";
import SectorShowcase from "@/components/SectorShowcase";
import BrandStatement from "@/components/BrandStatement";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-background">
      <Header currentPath="/" />
      <main>
        <HeroSection />
        <TrustStrip />
        <SectorShowcase />
        <BrandStatement />
      </main>
      <Footer />
    </div>
  );
}
