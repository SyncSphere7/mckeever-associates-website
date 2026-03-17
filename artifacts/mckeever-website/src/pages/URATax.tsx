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
      "Individual TIN registration with URA",
      "Non-Individual (company / partnership) TIN registration",
      "Adding tax types to your taxpayer account — VAT, PAYE, Withholding Tax, Income Tax and more",
      "EFRIS first-time registration and product/service data entry",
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

const PRICING = [
  {
    service: "Individual TIN Registration",
    price: "From 50,000/=",
    note: "For individuals and sole traders",
  },
  {
    service: "Non-Individual TIN Registration",
    price: "From 150,000/=",
    note: "For companies, partnerships and NGOs",
  },
  {
    service: "EFRIS First-time Registration",
    price: "From 200,000/=",
    note: "Includes account setup and product/service data entry",
  },
  {
    service: "EFRIS Receipt / Invoice Issuance",
    price: "From 100,000/=",
    note: "Per issuance — price increases with transaction complexity",
  },
  {
    service: "Tax Returns (PAYE / VAT / Income Tax)",
    price: "From 100,000/=",
    note: "Per return — price increases depending on employees, transactions and data volume",
  },
];

const URATax = () => {
  useSEO({
    title: "URA Tax & Compliance — TIN Registration, Returns Filing & Tax Clearance",
    description:
      "We handle URA TIN registration, VAT, PAYE, income tax returns, EFRIS registration and clearing outstanding tax liabilities for Ugandan businesses. Get expert help today.",
    path: "/ura-tax",
  });

  return (
  <Layout>
    <section className="py-16">
      <ScrollReveal>
        <div className="container mx-auto max-w-3xl text-center">
          <h1 className="font-display text-4xl font-bold">URA Tax & Compliance</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            We help businesses stay compliant with the Uganda Revenue Authority — from initial TIN registration and EFRIS setup through ongoing returns filing and clearing outstanding liabilities.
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

    {/* Pricing */}
    <section className="border-t border-border bg-card py-16">
      <div className="container">
        <ScrollReveal>
          <h2 className="mb-2 font-display text-2xl font-bold text-center">Pricing</h2>
          <p className="mb-10 text-center text-muted-foreground">
            Starting prices — all fees increase depending on workload and complexity.
          </p>
        </ScrollReveal>
        <div className="mx-auto max-w-2xl space-y-4">
          {PRICING.map((item, i) => (
            <ScrollReveal key={item.service} delay={i * 0.1}>
              <div
                data-testid={`card-pricing-${i}`}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-background px-6 py-4"
              >
                <div>
                  <p className="font-semibold">{item.service}</p>
                  <p className="text-sm text-muted-foreground">{item.note}</p>
                </div>
                <p className="text-xl font-bold text-primary whitespace-nowrap">{item.price}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal delay={0.5}>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Not sure what your returns will cost? WhatsApp us with your details and we'll give you a clear quote.
          </p>
        </ScrollReveal>
      </div>
    </section>

    {/* CTA */}
    <section className="bg-primary py-12">
      <ScrollReveal>
        <div className="container text-center">
          <h2 className="font-display text-2xl font-bold text-primary-foreground">
            Need help with your URA obligations?
          </h2>
          <p className="mt-2 text-primary-foreground/80">Talk to us today — we'll assess your situation and give you a clear plan.</p>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              className="mt-6 gap-2 bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              data-testid="button-whatsapp-ura"
            >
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
