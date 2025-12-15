import Header from "@/components/Header";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background">
      <Header currentPath="/contact" />
      <main className="pt-16">
        <div className="py-16 px-6">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold tracking-wider text-foreground uppercase">
              CONTACT US
            </h1>
            <p className="mt-4 text-muted-foreground max-w-2xl">
              Have questions about our products or interested in wholesale
              partnerships? We're here to help.
            </p>
          </div>
        </div>

        <div className="py-12 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <ContactForm />
            </div>

            <div className="space-y-8">
              <div className="p-6 bg-card rounded-md">
                <h3 className="text-sm font-semibold tracking-wider text-foreground uppercase mb-6">
                  CONTACT INFORMATION
                </h3>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        Headquarters
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        1234 Industrial Way
                        <br />
                        Vancouver, BC V6B 2R3
                        <br />
                        Canada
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
                        info@vertex-tactical.com
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        Phone
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        +1 (604) 555-0199
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-card rounded-md">
                <h3 className="text-sm font-semibold tracking-wider text-foreground uppercase mb-4">
                  BUSINESS HOURS
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-muted-foreground">Monday - Friday</span>
                    <span className="text-foreground">9:00 AM - 6:00 PM PST</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-muted-foreground">Saturday</span>
                    <span className="text-foreground">10:00 AM - 4:00 PM PST</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-muted-foreground">Sunday</span>
                    <span className="text-foreground">Closed</span>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-card rounded-md">
                <h3 className="text-sm font-semibold tracking-wider text-foreground uppercase mb-4">
                  WHOLESALE INQUIRIES
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Interested in becoming a VERTEX dealer or distributor?
                  Contact our wholesale team at{" "}
                  <span className="text-foreground">wholesale@vertex-tactical.com</span>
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
