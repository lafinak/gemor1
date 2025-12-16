interface BrandStatementProps {
  title?: string;
  statement?: string;
  tagline?: string;
}

export default function BrandStatement({
  title = "NAŠA FILOZOFIA",
  statement = "Kvalita garantovaná tradíciou a certifikovanými procesmi.",
  tagline = "Precíznosť. Odolnosť. Excelentnosť.",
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
