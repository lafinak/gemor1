import { Link } from "wouter";

const footerLinks = {
  produkty: [
    { label: "Pracovné odevy", href: "/products?category=workwear" },
    { label: "Ochranné odevy", href: "/products?category=protective" },
    { label: "Uniformy", href: "/products?category=uniforms" },
    { label: "Doplnky", href: "/products?category=accessories" },
  ],
  spolocnost: [
    { label: "O nás", href: "/about" },
    { label: "Referencie", href: "/history" },
    { label: "Kariéra", href: "/careers" },
    { label: "Kontakt", href: "/contact" },
  ],
  podpora: [
    { label: "Technológie", href: "/technology" },
    { label: "Dokumenty", href: "/documents" },
    { label: "Certifikáty", href: "/documents" },
    { label: "Podpora", href: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-muted border-t border-border py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <span className="text-xl font-bold tracking-widest text-foreground">
              GEMOR
            </span>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              GEMOR Fashion s.r.o. | Prešov, Slovakia
            </p>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Profesionálne pracovné odevy certifikované podľa najvyšších medzinárodných štandardov.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-wider text-foreground uppercase mb-4">
              Produkty
            </h4>
            <ul className="space-y-3">
              {footerLinks.produkty.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`footer-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-wider text-foreground uppercase mb-4">
              Spoločnosť
            </h4>
            <ul className="space-y-3">
              {footerLinks.spolocnost.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`footer-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-wider text-foreground uppercase mb-4">
              Podpora
            </h4>
            <ul className="space-y-3">
              {footerLinks.podpora.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`footer-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
          <p className="text-xs text-muted-foreground">
            Všetky práva vyhradené &copy; {new Date().getFullYear()} GEMOR Fashion s.r.o.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6">
            <Link
              href="/privacy"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors py-1"
              data-testid="footer-link-gdpr"
            >
              Ochrana osobných údajov (GDPR)
            </Link>
            <Link
              href="/terms"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors py-1"
              data-testid="footer-link-terms"
            >
              Obchodné podmienky
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
