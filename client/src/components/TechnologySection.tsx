import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface Technology {
  id: string;
  name: string;
  description: string;
  features: string[];
  imageUrl: string;
}

interface TechnologySectionProps {
  technologies: Technology[];
  onLearnMore?: (id: string) => void;
}

export default function TechnologySection({
  technologies,
  onLearnMore,
}: TechnologySectionProps) {
  return (
    <section className="py-24 px-6 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold tracking-wider text-foreground uppercase">
            CORE TECHNOLOGIES
          </h2>
          <p className="mt-2 text-muted-foreground tracking-wide max-w-2xl">
            Every piece of equipment is built with industry-leading materials engineered for extreme conditions.
          </p>
        </div>

        <div className="space-y-24">
          {technologies.map((tech, index) => (
            <div
              key={tech.id}
              className={`flex flex-col ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } gap-12 items-center`}
              data-testid={`tech-section-${tech.id}`}
            >
              <div className="w-full lg:w-1/2">
                <div className="aspect-video rounded-md overflow-hidden bg-muted">
                  <img
                    src={tech.imageUrl}
                    alt={tech.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="w-full lg:w-1/2 space-y-6">
                <h3 className="text-xl md:text-2xl font-bold tracking-wider text-foreground uppercase">
                  {tech.name}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {tech.description}
                </p>
                <ul className="space-y-2">
                  {tech.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-3 text-sm text-foreground"
                    >
                      <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  variant="outline"
                  onClick={() => {
                    if (onLearnMore) {
                      onLearnMore(tech.id);
                    } else {
                      console.log(`Learn more: ${tech.name}`);
                    }
                  }}
                  className="mt-4"
                  data-testid={`button-learn-more-${tech.id}`}
                >
                  LEARN MORE
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
