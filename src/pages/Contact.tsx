import { useState } from "react";
import { MessageCircle, Phone, MapPin, Clock, Mail, Facebook, Instagram, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { WHATSAPP_LINK, PHONE_NUMBER, LOCATION, OPENING_HOURS, EMAIL, SOCIAL_LINKS } from "@/constants/contact";
import { useSEO } from "@/hooks/use-seo";

const XIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const SERVICES = [
  "Business Name Registration",
  "Company Registration",
  "URA TIN Registration",
  "URA Tax Returns Filing",
  "Clearing Tax Liabilities",
  "KCCA Trading Licence",
  "Other",
];

const Contact = () => {
  useSEO({
    title: "Contact Us — Get Help with Business Registration & Tax Compliance",
    description:
      "Reach Mckeever & Associates by WhatsApp, phone, or email. Based at Padre Pio House, Kampala. We're happy to help with URSB registrations, URA taxes, and KCCA licences.",
    path: "/contact",
  });

  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const subject = encodeURIComponent(`New enquiry: ${formData.get("service") || "General"}`);
    const body = encodeURIComponent(
      `Name: ${formData.get("name")}\nPhone: ${formData.get("phone")}\nEmail: ${formData.get("email") || "N/A"}\nService: ${formData.get("service") || "N/A"}\n\nMessage:\n${formData.get("message")}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setTimeout(() => {
      toast({ title: "Opening your email client", description: "Your message details have been pre-filled. Just hit send!" });
      form.reset();
      setSubmitting(false);
    }, 800);
  };

  return (
    <Layout>
      <section className="py-16">
        <ScrollReveal>
          <div className="container mx-auto max-w-3xl text-center">
            <h1 className="font-display text-4xl font-bold">Contact Us</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Get in touch — we'd love to help with your business registration, taxes or licences.
            </p>
          </div>
        </ScrollReveal>
      </section>

      <section className="border-t border-border py-16">
        <div className="container">
          <div className="grid gap-12 md:grid-cols-2">
            {/* Form */}
            <ScrollReveal>
              <div>
                <h2 className="mb-6 font-display text-2xl font-bold">Send Us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" name="name" required maxLength={100} placeholder="Your full name" className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" name="phone" type="tel" required maxLength={20} placeholder="+256 7XX XXX XXX" className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" name="email" type="email" maxLength={255} placeholder="you@example.com" className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="service">Preferred Service</Label>
                    <Select name="service">
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        {SERVICES.map((s) => (
                          <SelectItem key={s} value={s}>{s}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea id="message" name="message" required maxLength={1000} rows={4} placeholder="How can we help you?" className="mt-1" />
                  </div>
                  <Button type="submit" disabled={submitting} className="w-full">
                    {submitting ? "Sending…" : "Send Message"}
                  </Button>
                </form>
              </div>
            </ScrollReveal>

            {/* Contact Info */}
            <ScrollReveal delay={0.15}>
              <div>
                <h2 className="mb-6 font-display text-2xl font-bold">Other Ways to Reach Us</h2>
                <div className="space-y-6">
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 rounded-lg border border-border bg-card p-4 transition-shadow hover:shadow-md"
                  >
                    <MessageCircle className="h-8 w-8 text-primary" />
                    <div>
                      <p className="font-semibold">WhatsApp</p>
                      <p className="text-sm text-muted-foreground">Chat with us instantly</p>
                    </div>
                  </a>

                  <div className="flex items-center gap-4 rounded-lg border border-border bg-card p-4">
                    <Phone className="h-8 w-8 text-primary" />
                    <div>
                      <p className="font-semibold">Phone</p>
                      <p className="text-sm text-muted-foreground">{PHONE_NUMBER}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 rounded-lg border border-border bg-card p-4">
                    <MapPin className="h-8 w-8 text-primary" />
                    <div>
                      <p className="font-semibold">Location</p>
                      <p className="text-sm text-muted-foreground">{LOCATION}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 rounded-lg border border-border bg-card p-4">
                    <Clock className="h-8 w-8 text-primary" />
                    <div>
                      <p className="font-semibold">Opening Hours</p>
                      <p className="text-sm text-muted-foreground">{OPENING_HOURS}</p>
                    </div>
                </div>

                  <a href={`mailto:${EMAIL}`} className="flex items-center gap-4 rounded-lg border border-border bg-card p-4 transition-shadow hover:shadow-md">
                    <Mail className="h-8 w-8 text-primary" />
                    <div>
                      <p className="font-semibold">Email</p>
                      <p className="text-sm text-muted-foreground">{EMAIL}</p>
                    </div>
                  </a>

                  <div className="rounded-lg border border-border bg-card p-4">
                    <p className="mb-3 font-semibold">Follow Us</p>
                    <div className="flex gap-3">
                      <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-primary" aria-label="Facebook">
                        <Facebook className="h-6 w-6" />
                      </a>
                      <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-primary" aria-label="Instagram">
                        <Instagram className="h-6 w-6" />
                      </a>
                      <a href={SOCIAL_LINKS.twitter} target="_blank" rel="noopener noreferrer" className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-primary" aria-label="X (Twitter)">
                        <XIcon className="h-6 w-6" />
                      </a>
                      <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-primary" aria-label="LinkedIn">
                        <Linkedin className="h-6 w-6" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
