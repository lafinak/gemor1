interface BrandStatementProps {
  title?: string;
  statement?: string;
  tagline?: string;
}

export default function BrandStatement({
  title = "DESIGNED FOR PURPOSE",
  statement = "We build equipment for those who operate in the world's most demanding environments. Every stitch, every material choice, every design decision is driven by a singular focus: uncompromising performance when failure is not an option.",
  tagline = "Precision. Durability. Excellence.",
}: BrandStatementProps) {
  return (
    <section className="py-32 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-sm font-medium tracking-widest text-primary uppercase mb-8">
          {title}
        </h2>
        <blockquote className="text-2xl md:text-3xl lg:text-4xl font-light leading-relaxed text-foreground">
          "{statement}"
        </blockquote>
        <p className="mt-12 text-lg tracking-widest text-muted-foreground uppercase">
          {tagline}
        </p>
      </div>
    </section>
  );
}
