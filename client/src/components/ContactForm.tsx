import { useState } from "react";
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
}

interface FormData {
  name: string;
  email: string;
  interest: string;
  message: string;
}

export default function ContactForm({ onSubmit }: ContactFormProps) {
  const { toast } = useToast();
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    interest: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (onSubmit) {
      onSubmit(formData);
    } else {
      console.log("Form submitted:", formData);
    }

    toast({
      title: "Message Sent",
      description: "We'll get back to you within 24-48 hours.",
    });

    setFormData({ name: "", email: "", interest: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <section className="py-24 px-6 bg-muted border border-border rounded-md">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold tracking-wider text-foreground uppercase">
            GET IN TOUCH
          </h2>
          <p className="mt-4 text-muted-foreground">
            Interested in our products or have questions? We're here to help.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium tracking-wider text-muted-foreground uppercase mb-2"
              >
                Name
              </label>
              <Input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
                className="bg-muted border-border focus:border-primary focus:ring-2 focus:ring-primary/30"
                data-testid="input-name"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium tracking-wider text-muted-foreground uppercase mb-2"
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
                className="bg-muted border-border focus:border-primary focus:ring-2 focus:ring-primary/30"
                data-testid="input-email"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="interest"
              className="block text-sm font-medium tracking-wider text-muted-foreground uppercase mb-2"
            >
              Area of Interest
            </label>
            <Select
              value={formData.interest}
              onValueChange={(value) =>
                setFormData({ ...formData, interest: value })
              }
            >
              <SelectTrigger
                className="bg-muted border-border focus:border-primary focus:ring-2 focus:ring-primary/30"
                data-testid="select-interest"
              >
                <SelectValue placeholder="Select an option" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="outerwear">Outerwear</SelectItem>
                <SelectItem value="midlayers">Midlayers</SelectItem>
                <SelectItem value="packs">Packs & Bags</SelectItem>
                <SelectItem value="accessories">Accessories</SelectItem>
                <SelectItem value="wholesale">Wholesale Inquiry</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium tracking-wider text-muted-foreground uppercase mb-2"
            >
              Message
            </label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              rows={5}
              required
              className="bg-muted border-border focus:border-primary focus:ring-2 focus:ring-primary/30 resize-none"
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
            {isSubmitting ? "SENDING..." : "SEND MESSAGE"}
          </Button>
        </form>
      </div>
    </section>
  );
}
