import { CheckCircle, MessageCircle, Building2, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { WHATSAPP_LINK } from "@/constants/contact";
import { useSEO } from "@/hooks/use-seo";

const SERVICES = [
  {
    title: "Company Registration (Limited Company)",
    price: "700,000/=",
    highlight: true,
    items: [
      "Name search and reservation with URSB",
      "Preparation of all incorporation documents",
      "Filing with the URSB online portal",
      "Follow-up until certificate of incorporation is issued",
      "Director resolutions and statutory forms",
      "Registered office address guidance",
      "Basic post-incorporation compliance guidance",
    ],
  },
  {
    title: "Business Name Registration (Sole Trader / Partnership)",
    price: "From 250,000/=",
    highlight: false,
    items: [
      "Business name search at URSB",
      "Name reservation",
      "Final registration and certificate of registration",
      "Basic compliance guidance",
    ],
  },
];

const DOCUMENTS = [
  "National IDs of all directors / shareholders",
  "Proposed company name (and 1–2 alternatives)",
  "Proposed company address (physical)",
  "Details of share allocation between directors",
  "Nature and description of business activities",
];

const SECTIONS = [
  {
    title: "What We Handle",
    items: [
      "Name availability search and reservation",
      "Preparation of all statutory incorporation documents",
      "Submission through the URSB Online Business Registration System",
      "Following up with URSB until your certificate is issued",
      "Guidance on post-incorporation requirements (TIN, VAT, KCCA)",
    ],
  },
  {
    title: "Post-Incorporation Support",
    items: [
      "URA TIN and tax type registration after incorporation",
      "KCCA trading licence application for Kampala-based businesses",
      "Annual return filing with URSB to keep your company in good standing",
      "Advice on company secretarial obligations",
    ],
  },
];

const CompanyRegistration = () => {
  useSEO({
    title: "Company Registration Uganda — URSB Incorporation & Business Name Registration",
    description:
      "Register a limited company or business name in Uganda with Mckeever & Associates. We handle all URSB paperwork, submissions and follow-up. Clear pricing, fast turnaround.",
    path: "/company-registration",
    structuredData: {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Company Registration Uganda",
      provider: {
        "@type": "ProfessionalService",
        name: "Mckeever & Associates Consultancy",
      },
      areaServed: "Uganda",
      description:
        "URSB company incorporation and business name registration services for Ugandan entrepreneurs. Full end-to-end service with clear pricing.",
      offers: [
        {
          "@type": "Offer",
          name: "Company Registration (Limited Company)",
          price: "700000",
          priceCurrency: "UGX",
        },
        {
          "@type": "Offer",
          name: "Business Name Registration",
          price: "250000",
          priceCurrency: "UGX",
        },
      ],
    },
  });

  return (
    <Layout>
      {/* Hero */}
      <section className="py-16">
        <ScrollReveal>
          <div className="container mx-auto max-w-3xl text-center">
            <h1 className="font-display text-4xl font-bold">Company Registration</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              We register limited companies and business names with URSB — handling all the paperwork,
              portal submissions and follow-up so you can focus on building your business.
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* Who We Help */}
      <section className="border-t border-border bg-card py-16">
        <div className="container">
          <ScrollReveal>
            <h2 className="mb-6 font-display text-2xl font-bold">Who We Help</h2>
          </ScrollReveal>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            {[
              "Entrepreneurs starting a new business",
              "Existing sole traders formalising to a limited company",
              "Foreign nationals registering in Uganda",
              "Companies adding new directors or restructuring",
            ].map((item, i) => (
              <ScrollReveal key={item} delay={i * 0.1}>
                <div className="flex items-center gap-3 rounded-lg border border-border bg-background p-4">
                  <Building2 className="h-5 w-5 shrink-0 text-primary" />
                  <p className="text-sm font-medium">{item}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* What We Handle */}
      {SECTIONS.map((section, idx) => (
        <section
          key={section.title}
          className={`border-t border-border py-16 ${idx % 2 === 0 ? "" : "bg-card"}`}
        >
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

      {/* Documents Required */}
      <section className="border-t border-border bg-card py-16">
        <div className="container">
          <ScrollReveal>
            <h2 className="mb-6 font-display text-2xl font-bold">What You'll Need to Provide</h2>
          </ScrollReveal>
          <div className="grid gap-3 sm:grid-cols-2">
            {DOCUMENTS.map((item, i) => (
              <ScrollReveal key={item} delay={i * 0.05}>
                <div className="flex items-start gap-3">
                  <FileText className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <p>{item}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="border-t border-border py-16">
        <div className="container">
          <ScrollReveal>
            <h2 className="mb-2 font-display text-2xl font-bold text-center">Pricing</h2>
            <p className="mb-10 text-center text-muted-foreground">
              Clear, upfront pricing. No hidden charges.
            </p>
          </ScrollReveal>
          <div className="mx-auto grid max-w-3xl gap-6 md:grid-cols-2">
            {SERVICES.map((service, i) => (
              <ScrollReveal key={service.title} delay={i * 0.15}>
                <div
                  className={`h-full rounded-xl border p-6 ${
                    service.highlight
                      ? "border-primary bg-primary/5 shadow-md"
                      : "border-border bg-card"
                  }`}
                >
                  {service.highlight && (
                    <span className="mb-3 inline-block rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                      Most Popular
                    </span>
                  )}
                  <h3 className="font-display text-lg font-semibold">{service.title}</h3>
                  <p className="mt-1 text-2xl font-bold text-primary">{service.price}</p>
                  <ul className="mt-4 space-y-2">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={0.2}>
            <p className="mt-6 text-center text-sm text-muted-foreground">
              Government filing fees (if applicable) are billed separately and disclosed upfront.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-t border-border bg-card py-16">
        <div className="container">
          <ScrollReveal>
            <h2 className="mb-10 text-center font-display text-2xl font-bold">
              Typical Turnaround Times
            </h2>
          </ScrollReveal>
          <div className="mx-auto grid max-w-2xl gap-6 sm:grid-cols-2">
            {[
              { label: "Business Name Registration", time: "3 – 5 working days" },
              { label: "Company Incorporation (Limited)", time: "5 – 10 working days" },
            ].map((item, i) => (
              <ScrollReveal key={item.label} delay={i * 0.1}>
                <div className="rounded-xl border border-border bg-background p-6 text-center">
                  <p className="font-display text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                    {item.label}
                  </p>
                  <p className="mt-2 text-2xl font-bold text-primary">{item.time}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Once all documents are received
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Step Process */}
      <section className="border-t border-border py-16">
        <div className="container">
          <ScrollReveal>
            <h2 className="mb-10 text-center font-display text-2xl font-bold">
              Simple 3-Step Process
            </h2>
          </ScrollReveal>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { step: "1", title: "Contact us", desc: "Tell us about your business and the directors involved. We'll confirm what we need." },
              { step: "2", title: "We handle everything", desc: "We prepare your documents, submit to URSB and follow up until the certificate is issued." },
              { step: "3", title: "You're in business", desc: "Receive your certificate of incorporation or registration, ready to open accounts and trade." },
            ].map((s, i) => (
              <ScrollReveal key={s.step} delay={i * 0.15}>
                <div className="text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                    {s.step}
                  </div>
                  <h3 className="font-display text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-12">
        <ScrollReveal>
          <div className="container text-center">
            <h2 className="font-display text-2xl font-bold text-primary-foreground">
              Ready to register your company?
            </h2>
            <p className="mt-2 text-primary-foreground/80">
              WhatsApp us today — we'll confirm your documents and get started right away.
            </p>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                className="mt-6 gap-2 bg-primary-foreground text-primary hover:bg-primary-foreground/90"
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

export default CompanyRegistration;
