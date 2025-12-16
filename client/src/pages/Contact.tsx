import { useSearch } from "wouter";
import Header from "@/components/Header";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
  const searchString = useSearch();
  const params = new URLSearchParams(searchString);
  const productInterest = params.get("product") || "";

  return (
    <div className="min-h-screen bg-background">
      <Header currentPath="/contact" />
      <main className="pt-16">
        <div className="py-16 px-6">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold tracking-wider text-foreground uppercase">
              KONTAKT
            </h1>
            <p className="mt-4 text-muted-foreground max-w-2xl">
              Máte záujem o výrobu pracovných odevov? Vyplňte formulár a náš obchodný tím vás bude kontaktovať.
            </p>
          </div>
        </div>

        <div className="py-12 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <ContactForm defaultInterest={productInterest} />
            </div>

            <div className="space-y-8">
              <div className="p-6 bg-card rounded-md">
                <h3 className="text-sm font-semibold tracking-wider text-foreground uppercase mb-6">
                  KONTAKTNÉ ÚDAJE
                </h3>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        Adresa
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        GEMOR Fashion s.r.o.
                        <br />
                        Košická 44
                        <br />
                        Prešov 080 01
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Mail className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        Email
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        info@gemor.sk
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        Telefón
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        +421 51 771 1234
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-card rounded-md">
                <h3 className="text-sm font-semibold tracking-wider text-foreground uppercase mb-4">
                  OTVÁRACIE HODINY
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-muted-foreground">Pondelok - Piatok</span>
                    <span className="text-foreground">8:00 - 16:00</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-muted-foreground">Sobota</span>
                    <span className="text-foreground">Zatvorené</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-muted-foreground">Nedeľa</span>
                    <span className="text-foreground">Zatvorené</span>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-card rounded-md">
                <h3 className="text-sm font-semibold tracking-wider text-foreground uppercase mb-4">
                  VEĽKOOBCHODNÉ DOPYTY
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Máte záujem stať sa distribútorom GEMOR?
                  Kontaktujte náš obchodný tím na{" "}
                  <span className="text-foreground">obchod@gemor.sk</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
