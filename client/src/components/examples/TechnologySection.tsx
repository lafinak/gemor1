import TechnologySection from "../TechnologySection";
import goretexImage from "@assets/generated_images/gore-tex_membrane_texture_closeup.png";

// todo: remove mock functionality
const mockTechnologies = [
  {
    id: "gore-tex",
    name: "GORE-TEX PRO",
    description:
      "The most rugged, breathable, durably waterproof protection for extended use in harsh conditions. Engineered for professionals who face the most demanding environments on Earth.",
    features: [
      "100% waterproof and windproof",
      "Optimized breathability for high-output activities",
      "Extreme durability for extended field use",
      "Lightweight construction without compromise",
    ],
    imageUrl: goretexImage,
  },
  {
    id: "cordura",
    name: "500D CORDURA",
    description:
      "Military-grade fabric known for its exceptional resistance to abrasions, tears, and scuffs. Trusted by armed forces worldwide for mission-critical applications.",
    features: [
      "Superior abrasion resistance",
      "High tear strength",
      "Lightweight for tactical mobility",
      "Quick-drying performance",
    ],
    imageUrl: goretexImage,
  },
];

export default function TechnologySectionExample() {
  return <TechnologySection technologies={mockTechnologies} />;
}
