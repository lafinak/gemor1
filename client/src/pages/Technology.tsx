import Header from "@/components/Header";
import TechnologySection from "@/components/TechnologySection";
import Footer from "@/components/Footer";

import goretexImage from "@assets/generated_images/gore-tex_membrane_texture_closeup.png";

// todo: remove mock functionality
const technologies = [
  {
    id: "gore-tex-pro",
    name: "GORE-TEX PRO",
    description:
      "The most rugged, breathable, durably waterproof protection for extended use in harsh conditions. Engineered for professionals who face the most demanding environments on Earth. This next-generation membrane technology provides exceptional waterproofing while maintaining optimal breathability during high-output activities.",
    features: [
      "100% waterproof and windproof protection",
      "Optimized breathability for extreme conditions",
      "Enhanced durability for extended field operations",
      "Lightweight construction without compromising performance",
      "Improved membrane technology for faster moisture transfer",
    ],
    imageUrl: goretexImage,
  },
  {
    id: "cordura-500d",
    name: "500D CORDURA",
    description:
      "Military-grade fabric known for its exceptional resistance to abrasions, tears, and scuffs. Trusted by armed forces worldwide for mission-critical applications. CORDURA fabric is the gold standard in tactical textiles, offering unmatched durability without excessive weight.",
    features: [
      "Superior abrasion resistance (4x more durable than standard nylon)",
      "High tear strength for demanding environments",
      "Lightweight for tactical mobility",
      "Quick-drying performance in wet conditions",
      "IR-compliant options available for military applications",
    ],
    imageUrl: goretexImage,
  },
  {
    id: "fortius",
    name: "FORTIUS 2.0",
    description:
      "Our proprietary softshell fabric engineered for the perfect balance of protection, stretch, and breathability. Fortius 2.0 features a DWR finish for light weather protection while maintaining exceptional four-way stretch for unrestricted movement.",
    features: [
      "Four-way stretch for unrestricted mobility",
      "DWR finish for water resistance",
      "Wind-resistant face fabric",
      "Highly breathable for active use",
      "Durable yet lightweight construction",
    ],
    imageUrl: goretexImage,
  },
  {
    id: "coreloft",
    name: "CORELOFT INSULATION",
    description:
      "Multi-denier siliconized polyester staple fibre insulation designed for VERTEX applications. Lightweight, highly compressible synthetic insulation that retains warmth even when wet, making it ideal for unpredictable conditions.",
    features: [
      "Superior warmth-to-weight ratio",
      "Highly compressible for packability",
      "Retains insulating properties when wet",
      "Quick-drying performance",
      "Maintains loft through repeated compression cycles",
    ],
    imageUrl: goretexImage,
  },
];

export default function Technology() {
  return (
    <div className="min-h-screen bg-background">
      <Header currentPath="/technology" />
      <main className="pt-16">
        <div className="py-16 px-6 bg-card">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold tracking-wider text-foreground uppercase">
              CORE TECHNOLOGIES
            </h1>
            <p className="mt-4 text-muted-foreground max-w-3xl leading-relaxed">
              Every piece of VERTEX equipment is built with industry-leading
              materials engineered for extreme conditions. We partner with the
              world's most advanced textile manufacturers to deliver
              uncompromising performance.
            </p>
          </div>
        </div>

        <TechnologySection technologies={technologies} />
      </main>
      <Footer />
    </div>
  );
}
