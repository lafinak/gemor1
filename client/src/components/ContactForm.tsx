import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

interface ContactFormProps {
  onSubmit?: (data: FormData) => void;
  defaultInterest?: string;
}

interface FormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
}

const interestOptions = [
  { value: "zachranne-zlozky", label: "Zásahové a Služobné Odevy (Záchranné zložky)" },
  { value: "goretex-program", label: "Membránové Odevy - GORE-TEX Program" },
  { value: "takticka-vystroj", label: "Bojové Uniformy - Taktická výstroj (NATO)" },
  { value: "velkoobchod", label: "Veľkoobchodná spolupráca" },
  { value: "ine", label: "Iné" },
];

export default function ContactForm({ onSubmit, defaultInterest }: ContactFormProps) {
  const { toast } = useToast();
  const [formData, setFormData] = useState<FormData>({
    name: "",
    company: "",
    email: "",
    phone: "",
    interest: defaultInterest || "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (defaultInterest) {
      setFormData(prev => ({ ...prev, interest: defaultInterest }));
    }
  }, [defaultInterest]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (onSubmit) {
      onSubmit(formData);
    } else {
      console.log("Form submitted:", formData);
    }

    toast({
      title: "Správa odoslaná",
      description: "Ozveme sa vám do 24-48 hodín.",
    });

    setFormData({ name: "", company: "", email: "", phone: "", interest: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <section className="py-12 px-6 bg-muted border border-border rounded-md">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-xl md:text-2xl font-bold tracking-wider text-foreground uppercase">
            MÁM ZÁUJEM O VÝROBU
          </h2>
          <p className="mt-3 text-muted-foreground text-sm">
            Vyplňte formulár a náš obchodný tím vás bude kontaktovať.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="name"
                className="block text-xs font-medium tracking-wider text-muted-foreground uppercase mb-2"
              >
                Meno a priezvisko
              </label>
              <Input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
                className="bg-background border-border"
                data-testid="input-name"
              />
            </div>

            <div>
              <label
                htmlFor="company"
                className="block text-xs font-medium tracking-wider text-muted-foreground uppercase mb-2"
              >
                Spoločnosť / Organizácia
              </label>
              <Input
                id="company"
                type="text"
                value={formData.company}
                onChange={(e) =>
                  setFormData({ ...formData, company: e.target.value })
                }
                required
                className="bg-background border-border"
                data-testid="input-company"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-medium tracking-wider text-muted-foreground uppercase mb-2"
              >
                Email
              </label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
                className="bg-background border-border"
                data-testid="input-email"
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="block text-xs font-medium tracking-wider text-muted-foreground uppercase mb-2"
              >
                Telefón
              </label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="bg-background border-border"
                data-testid="input-phone"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="interest"
              className="block text-xs font-medium tracking-wider text-muted-foreground uppercase mb-2"
            >
              Záujem o výrobu
            </label>
            <Select
              value={formData.interest}
              onValueChange={(value) =>
                setFormData({ ...formData, interest: value })
              }
            >
              <SelectTrigger
                className="bg-background border-border"
                data-testid="select-interest"
              >
                <SelectValue placeholder="Vyberte kategóriu produktov" />
              </SelectTrigger>
              <SelectContent>
                {interestOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-xs font-medium tracking-wider text-muted-foreground uppercase mb-2"
            >
              Správa
            </label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              rows={4}
              placeholder="Opíšte vaše požiadavky na výrobu..."
              className="bg-background border-border resize-none"
              data-testid="textarea-message"
            />
          </div>

          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            className="w-full py-6 text-sm font-semibold tracking-widest"
            data-testid="button-submit-contact"
          >
            {isSubmitting ? "ODOSIELAM..." : "ODOSLAŤ DOPYT"}
          </Button>
        </form>
      </div>
    </section>
  );
}
