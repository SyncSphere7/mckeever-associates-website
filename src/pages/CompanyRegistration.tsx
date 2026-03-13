import { CheckCircle, MessageCircle, Building2, FileText, Package, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { WHATSAPP_LINK } from "@/constants/contact";
import { useSEO } from "@/hooks/use-seo";

const COMPANY_PACKAGES = [
  {
    id: "company-only",
    label: null,
    title: "Company Registration Only",
    price: "800,000/=",
    note: "Starting price — increases with workload",
    highlight: false,
    items: [
      "Name search and reservation with URSB",
      "Memorandum & Articles of Association",
      "All statutory incorporation forms",
      "Filing through the URSB OBRS portal",
      "Follow-up until certificate of incorporation",
      "Postal address for your company",
      "Certified Form 18",
      "Board resolution for bank account opening",
    ],
  },
  {
    id: "full-setup",
    label: "Best Value — Save 100,000/=",
    title: "Full Business Setup",
    price: "1,000,000/=",
    note: "Normally 1,100,000/= if bought separately",
    highlight: true,
    items: [
      "Everything in Company Registration",
      "Postal address for your company",
      "Certified Form 18",
      "Board resolution for bank account opening",
      "Non-Individual TIN registration (URA)",
      "KCCA Trading Licence application",
    ],
    disclaimer: "KCCA licence fees not included — paid separately to KCCA.",
  },
];

const BUSINESS_NAME = {
  title: "Business Name Registration",
  subtitle: "For sole traders & partnerships",
  price: "300,000/=",
  note: "Starting price — increases with workload",
  items: [
    "Business name search at URSB",
    "Name reservation",
    "Final registration and certificate",
    "Basic compliance guidance",
  ],
};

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
    title: "Company Registration Uganda — Local & Foreign Company Incorporation | Mckeever & Associates",
    description:
      "Register a local or foreign company in Uganda with Mckeever & Associates. URSB incorporation, business name registration, postal address, certified Form 18 and board resolution. Local companies from UGX 800,000. Foreign company registration quoted on request.",
    path: "/company-registration",
    structuredData: {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Company Registration Uganda",
      provider: {
        "@type": "ProfessionalService",
        name: "Mckeever & Associates Consultancy",
        url: "https://mckeever-associates-website.vercel.app",
        telephone: "+256-787-308-564",
        areaServed: "Uganda",
      },
      areaServed: "Uganda",
      description:
        "URSB company incorporation and business name registration for Ugandan local and foreign companies. Includes postal address, certified Form 18 and board resolution for bank account opening.",
      offers: [
        {
          "@type": "Offer",
          name: "Local Company Registration Only",
          price: "800000",
          priceCurrency: "UGX",
          description: "Includes postal address, certified Form 18, board resolution for bank account opening.",
        },
        {
          "@type": "Offer",
          name: "Full Business Setup (Local Company)",
          price: "1000000",
          priceCurrency: "UGX",
          description: "Company registration + Non-Individual TIN + KCCA Trading Licence application. KCCA licence fees not included.",
        },
        {
          "@type": "Offer",
          name: "Business Name Registration",
          price: "300000",
          priceCurrency: "UGX",
          description: "For sole traders and partnerships registered with URSB.",
        },
        {
          "@type": "Offer",
          name: "Foreign Company Registration",
          description: "Branch registration and external company filing at URSB for foreign investors. Price on request.",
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

      {/* Pricing — Company Packages */}
      <section className="border-t border-border py-16">
        <div className="container">
          <ScrollReveal>
            <h2 className="mb-2 font-display text-2xl font-bold text-center">Company Registration Pricing</h2>
            <p className="mb-1 text-center text-muted-foreground">
              Choose company registration only, or bundle with TIN and KCCA for better value.
            </p>
            <p className="mb-10 text-center text-sm font-medium text-primary">
              Prices below are for Ugandan local companies.
            </p>
          </ScrollReveal>
          <div className="mx-auto grid max-w-3xl gap-6 md:grid-cols-2">
            {COMPANY_PACKAGES.map((pkg, i) => (
              <ScrollReveal key={pkg.id} delay={i * 0.15}>
                <div
                  data-testid={`card-package-${pkg.id}`}
                  className={`relative h-full rounded-xl border p-6 ${
                    pkg.highlight
                      ? "border-primary bg-primary/5 shadow-md"
                      : "border-border bg-card"
                  }`}
                >
                  {pkg.label && (
                    <span className="mb-3 inline-block rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                      {pkg.label}
                    </span>
                  )}
                  <h3 className="font-display text-lg font-semibold">{pkg.title}</h3>
                  <p className="mt-1 text-2xl font-bold text-primary">{pkg.price}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{pkg.note}</p>
                  <ul className="mt-4 space-y-2">
                    {pkg.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  {"disclaimer" in pkg && pkg.disclaimer && (
                    <p className="mt-4 text-xs text-muted-foreground border-t border-border pt-3">
                      * {pkg.disclaimer}
                    </p>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Business Name Registration */}
          <ScrollReveal delay={0.3}>
            <div className="mx-auto mt-6 max-w-3xl">
              <div
                data-testid="card-package-business-name"
                className="rounded-xl border border-border bg-card p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Package className="h-6 w-6 shrink-0 text-primary" />
                    <div>
                      <h3 className="font-display text-lg font-semibold">{BUSINESS_NAME.title}</h3>
                      <p className="text-sm text-muted-foreground">{BUSINESS_NAME.subtitle}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">{BUSINESS_NAME.price}</p>
                    <p className="text-xs text-muted-foreground">{BUSINESS_NAME.note}</p>
                  </div>
                </div>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {BUSINESS_NAME.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>

          {/* Foreign Company Registration */}
          <ScrollReveal delay={0.4}>
            <div className="mx-auto mt-10 max-w-3xl">
              <div
                data-testid="card-package-foreign-company"
                className="rounded-xl border-2 border-foreground/20 bg-card p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Globe className="h-7 w-7 shrink-0 text-foreground/70" />
                    <div>
                      <h3 className="font-display text-lg font-semibold">Foreign Company Registration</h3>
                      <p className="text-sm text-muted-foreground">Branch registration & external company filing at URSB</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-foreground">Price on Request</p>
                    <p className="text-xs text-muted-foreground">Quoted individually</p>
                  </div>
                </div>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {[
                    "External company filing with URSB",
                    "Branch office registration in Uganda",
                    "Foreign director and shareholder documentation",
                    "Registered address in Uganda",
                    "Liaison with UIA for investment certificate (if required)",
                    "Post-registration TIN and compliance guidance",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-foreground/60" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 border-t border-border pt-4">
                  <p className="mb-3 text-sm text-muted-foreground">
                    Every foreign company registration is different. WhatsApp us with your details and we will send you a tailored quote.
                  </p>
                  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" className="gap-2" data-testid="button-foreign-company-quote">
                      <MessageCircle className="h-4 w-4" /> Request a Quote
                    </Button>
                  </a>
                </div>
              </div>
            </div>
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
              { label: "Business Name Registration", time: "2 – 3 working days" },
              { label: "Company Incorporation (Limited)", time: "2 – 3 working days" },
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
                data-testid="button-whatsapp-cta"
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
