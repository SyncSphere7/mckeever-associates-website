import { CheckCircle, MessageCircle, Store, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { WHATSAPP_LINK } from "@/constants/contact";
import { useSEO } from "@/hooks/use-seo";

const KCCALicences = () => {
  useSEO({
    title: "KCCA Trading Licences — Applications, Renewals & Category Changes in Kampala",
    description:
      "Get your KCCA trading licence without the hassle. We handle new applications, annual renewals, and category changes for businesses operating in Kampala, Uganda.",
    path: "/kcca-licences",
  });

  return (
  <Layout>
    {/* Overview */}
    <section className="py-16">
      <ScrollReveal>
        <div className="container mx-auto max-w-3xl text-center">
          <h1 className="font-display text-4xl font-bold">KCCA Trading Licences</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            We help businesses in Kampala apply for, renew, and manage their KCCA trading licences — so you can trade legally without the hassle.
          </p>
        </div>
      </ScrollReveal>
    </section>

    {/* Who We Help */}
    <section className="border-t border-border py-16 bg-card">
      <div className="container">
        <ScrollReveal>
          <h2 className="mb-6 font-display text-2xl font-bold">Who We Help</h2>
        </ScrollReveal>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {["Shops & retail stores", "Offices & consultancies", "Restaurants & cafés", "Small businesses in Kampala"].map((item, i) => (
            <ScrollReveal key={item} delay={i * 0.1}>
              <div className="flex items-center gap-3 rounded-lg border border-border bg-background p-4">
                <Store className="h-5 w-5 shrink-0 text-primary" />
                <p className="text-sm font-medium">{item}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    {/* Services */}
    <section className="border-t border-border py-16">
      <div className="container">
        <ScrollReveal>
          <h2 className="mb-6 font-display text-2xl font-bold">Our KCCA Services</h2>
        </ScrollReveal>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            "New trading licence applications",
            "Annual licence renewals",
            "Category changes",
            "Basic guidance on KCCA inspections",
          ].map((item, i) => (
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

    {/* What Clients Provide */}
    <section className="border-t border-border bg-card py-16">
      <div className="container">
        <ScrollReveal>
          <h2 className="mb-6 font-display text-2xl font-bold">What You'll Need to Provide</h2>
        </ScrollReveal>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            "Company registration certificate or details",
            "Business location / physical address",
            "Tenancy agreement or proof of occupancy",
            "National ID of the business owner / director",
          ].map((item, i) => (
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
            Our professional fee — starting price, increases with workload.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <div
            data-testid="card-pricing-kcca"
            className="mx-auto max-w-md rounded-xl border border-primary bg-primary/5 p-8 text-center shadow-md"
          >
            <p className="font-display text-lg font-semibold">KCCA Trading Licence</p>
            <p className="mt-2 text-3xl font-bold text-primary">From 100,000/=</p>
            <p className="mt-2 text-sm text-muted-foreground">
              New applications, renewals and category changes
            </p>
            <p className="mt-4 text-xs text-muted-foreground border-t border-border pt-4">
              * KCCA licence fees are not included — paid separately by the client directly to KCCA.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>

    {/* Process */}
    <section className="border-t border-border bg-card py-16">
      <div className="container">
        <ScrollReveal>
          <h2 className="mb-10 text-center font-display text-2xl font-bold">Simple 3-Step Process</h2>
        </ScrollReveal>
        <div className="grid gap-8 md:grid-cols-3">
          {[
            { step: "1", title: "Contact us", desc: "Tell us about your business and what you need." },
            { step: "2", title: "We handle everything", desc: "We prepare and submit your KCCA application." },
            { step: "3", title: "You get your licence", desc: "Receive your trading licence within 24 hours." },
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
            Need a KCCA trading licence?
          </h2>
          <p className="mt-2 text-primary-foreground/80">WhatsApp us and we'll get it sorted fast.</p>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              className="mt-6 gap-2 bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              data-testid="button-whatsapp-kcca"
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

export default KCCALicences;
