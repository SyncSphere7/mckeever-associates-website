import { CheckCircle, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { WHATSAPP_LINK } from "@/constants/contact";
import { useSEO } from "@/hooks/use-seo";

const SECTIONS = [
  {
    title: "Registrations",
    items: [
      "Company TIN registration with URA",
      "Adding tax types to your taxpayer account — VAT, PAYE, Withholding Tax, Income Tax and more",
    ],
  },
  {
    title: "Returns We Help File",
    items: [
      "Income Tax returns (provisional and final)",
      "VAT returns",
      "PAYE returns",
      "Withholding Tax returns",
      "Rental income returns",
      "Any other related online tax returns",
    ],
  },
  {
    title: "Clearing Tax Liabilities",
    items: [
      "Reconciling returns and payments",
      "Correcting and amending returns",
      "Back-filling missing returns",
      "Bringing tax balances to zero or into an agreed payment plan",
    ],
  },
  {
    title: "Certificates & Proof",
    items: [
      "Tax Clearance Certificates (TCC)",
      "VAT registration certificates",
      "Withholding Tax certificates and statements",
    ],
  },
];

const URATax = () => {
  useSEO({
    title: "URA Tax & Compliance — TIN Registration, Returns Filing & Tax Clearance",
    description:
      "We handle URA TIN registration, VAT, PAYE, income tax returns, and clearing outstanding tax liabilities for Ugandan businesses. Get expert help today.",
    path: "/ura-tax",
  });

  return (
  <Layout>
    <section className="py-16">
      <ScrollReveal>
        <div className="container mx-auto max-w-3xl text-center">
          <h1 className="font-display text-4xl font-bold">URA Tax & Compliance</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            We help businesses stay compliant with the Uganda Revenue Authority using the online portal — from initial registration through ongoing returns filing and clearing outstanding liabilities.
          </p>
        </div>
      </ScrollReveal>
    </section>

    {SECTIONS.map((section, idx) => (
      <section key={section.title} className={`border-t border-border py-16 ${idx % 2 === 1 ? "bg-card" : ""}`}>
        <div className="container">
          <ScrollReveal>
            <h2 className="mb-6 font-display text-2xl font-bold">{section.title}</h2>
          </ScrollReveal>
          <div className="grid gap-3 sm:grid-cols-2">
            {section.items.map((item, i) => (
              <ScrollReveal key={item} delay={i * 0.05}>
                <div className="flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <p>{item}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    ))}

    {/* CTA */}
    <section className="bg-primary py-12">
      <ScrollReveal>
        <div className="container text-center">
          <h2 className="font-display text-2xl font-bold text-primary-foreground">
            Need help clearing your URA tax account?
          </h2>
          <p className="mt-2 text-primary-foreground/80">Talk to us today — we'll assess your situation and give you a clear plan.</p>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="mt-6 gap-2 bg-primary-foreground text-primary hover:bg-primary-foreground/90">
              <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
            </Button>
          </a>
        </div>
      </ScrollReveal>
    </section>
  </Layout>
  );
};

export default URATax;
