import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, MessageCircle, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { WHATSAPP_LINK } from "@/constants/contact";
import { useSEO } from "@/hooks/use-seo";

const Services = () => {
  useSEO({
    title: "Services & Pricing — Company Registration, URA Tax & KCCA Licences | Mckeever & Associates",
    description:
      "Clear upfront pricing for Ugandan local company registration (from UGX 450,000), business name registration (from UGX 200,000), foreign company registration (on request), URA TIN, EFRIS, tax returns, and KCCA trading licences. Mckeever & Associates, Kampala.",
    path: "/services",
  });

  return (
  <Layout>
    {/* Intro */}
    <section className="py-16">
      <ScrollReveal>
        <div className="container mx-auto max-w-3xl text-center">
          <h1 className="font-display text-4xl font-bold">Services & Pricing</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Clear, upfront pricing — so you know exactly what you're paying before we start. All prices are starting fees that increase depending on workload.
          </p>
        </div>
      </ScrollReveal>
    </section>

    {/* Registration Services */}
    <section className="border-t border-border py-16">
      <div className="container">
        <ScrollReveal>
          <h2 className="mb-2 font-display text-3xl font-bold">Registration Services (URSB)</h2>
          <p className="mb-1 text-muted-foreground">Company and business name registration with the Uganda Registration Services Bureau.</p>
          <p className="mb-8 text-sm font-medium text-primary">Prices shown below are for Ugandan local companies. Foreign company registration is available — price on request.</p>
        </ScrollReveal>
        <div className="grid gap-6 md:grid-cols-3">
          <ScrollReveal delay={0.1}>
            <Card className="h-full">
              <CardContent className="p-6">
                <h3 className="font-display text-xl font-semibold">Company Registration Only</h3>
                <p className="mt-1 text-2xl font-bold text-primary">From 450,000/=</p>
                <ul className="mt-4 space-y-2">
                  {[
                    "Name search & reservation",
                    "All incorporation documents",
                    "Postal address",
                    "Certified Form 18",
                    "Board resolution for bank account",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <Card className="h-full border-primary bg-primary/5 shadow-md">
              <CardContent className="p-6">
                <span className="mb-3 inline-block rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  Best Value — Save 100,000/=
                </span>
                <h3 className="font-display text-xl font-semibold">Full Business Setup</h3>
                <p className="mt-1 text-2xl font-bold text-primary">From 650,000/=</p>
                <p className="text-xs text-muted-foreground">Normally 750,000/= if bought separately</p>
                <ul className="mt-4 space-y-2">
                  {[
                    "Everything in Company Registration",
                    "Postal address & certified Form 18",
                    "Board resolution for bank account",
                    "Non-Individual TIN (URA)",
                    "KCCA Trading Licence application",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-muted-foreground border-t border-border pt-3">
                  * KCCA licence fees not included — paid separately to KCCA.
                </p>
              </CardContent>
            </Card>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <Card className="h-full">
              <CardContent className="p-6">
                <h3 className="font-display text-xl font-semibold">Business Name Registration</h3>
                <p className="text-sm text-muted-foreground">Sole traders & partnerships</p>
                <p className="mt-1 text-2xl font-bold text-primary">From 200,000/=</p>
                <ul className="mt-4 space-y-2">
                  {[
                    "Business name search at URSB",
                    "Name reservation",
                    "Certificate of registration",
                    "Basic compliance guidance",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </ScrollReveal>
        </div>
        {/* Foreign Company */}
        <ScrollReveal delay={0.35}>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border-2 border-foreground/20 bg-card px-6 py-5">
            <div className="flex items-center gap-3">
              <Globe className="h-6 w-6 shrink-0 text-foreground/60" />
              <div>
                <p className="font-semibold">Foreign Company Registration</p>
                <p className="text-sm text-muted-foreground">Branch registration & external company filing at URSB</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <p className="text-lg font-bold text-foreground">Price on Request</p>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="sm" className="gap-2" data-testid="button-foreign-services-quote">
                  <MessageCircle className="h-4 w-4" /> Request a Quote
                </Button>
              </a>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.45}>
          <div className="mt-6 text-center">
            <Link to="/company-registration">
              <Button variant="outline" className="gap-2">
                Full details & turnaround times <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>

    {/* URA Tax */}
    <section className="bg-card border-t border-border py-16">
      <div className="container">
        <ScrollReveal>
          <h2 className="mb-2 font-display text-3xl font-bold">URA Tax & Compliance</h2>
          <p className="mb-8 max-w-2xl text-muted-foreground">
            From TIN registration to EFRIS setup, returns filing and clearing tax liabilities — we handle all your URA obligations.
          </p>
        </ScrollReveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { service: "Individual TIN", price: "From 50,000/=" },
            { service: "Non-Individual TIN", price: "From 150,000/=" },
            { service: "EFRIS Registration", price: "From 200,000/=" },
            { service: "EFRIS Receipt / Invoice", price: "From 100,000/= per issuance" },
            { service: "Tax Returns (PAYE / VAT / Income Tax)", price: "From 100,000/=" },
          ].map((item, i) => (
            <ScrollReveal key={item.service} delay={i * 0.08}>
              <div className="flex items-center justify-between rounded-lg border border-border bg-background px-5 py-4">
                <p className="text-sm font-medium">{item.service}</p>
                <p className="ml-4 text-sm font-bold text-primary whitespace-nowrap">{item.price}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal delay={0.4}>
          <p className="mt-4 text-sm text-muted-foreground">All prices increase depending on workload and complexity.</p>
          <Link to="/ura-tax">
            <Button variant="outline" className="mt-4 gap-2">
              View URA Services <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </ScrollReveal>
      </div>
    </section>

    {/* KCCA */}
    <section className="border-t border-border py-16">
      <div className="container">
        <ScrollReveal>
          <h2 className="mb-2 font-display text-3xl font-bold">KCCA Trading Licences</h2>
          <p className="mb-8 max-w-2xl text-muted-foreground">
            New applications, renewals and category changes for businesses operating in Kampala. We handle the paperwork so you don't have to.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <div className="inline-flex flex-wrap items-center justify-between rounded-lg border border-border bg-card px-6 py-4 gap-8">
            <p className="font-medium">KCCA Trading Licence (all types)</p>
            <p className="text-lg font-bold text-primary">From 150,000/=</p>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">* KCCA licence fees not included — paid separately to KCCA.</p>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <Link to="/kcca-licences">
            <Button variant="outline" className="mt-6 gap-2">
              View KCCA Services <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </ScrollReveal>
      </div>
    </section>

    {/* FAQ Teaser */}
    <section className="bg-primary py-12">
      <ScrollReveal>
        <div className="container text-center">
          <h2 className="font-display text-2xl font-bold text-primary-foreground">Have Questions?</h2>
          <p className="mt-2 text-primary-foreground/80">Check our FAQ page or WhatsApp us directly for a personalised quote.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link to="/faqs">
              <Button size="lg" className="gap-2 bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                View FAQs
              </Button>
            </Link>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="gap-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
                <MessageCircle className="h-4 w-4" /> WhatsApp Us
              </Button>
            </a>
          </div>
        </div>
      </ScrollReveal>
    </section>
  </Layout>
  );
};

export default Services;
