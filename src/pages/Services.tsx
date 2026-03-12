import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { WHATSAPP_LINK } from "@/constants/contact";
import { useSEO } from "@/hooks/use-seo";

const Services = () => {
  useSEO({
    title: "Services & Pricing — Business Registration, URA Tax & KCCA Licences",
    description:
      "View clear, upfront pricing for URSB business registration, URA tax compliance, and KCCA trading licences. Mckeever & Associates — serving Ugandan entrepreneurs.",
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
            Mckeever & Associates offers structured service packages with clear, upfront pricing — so you know exactly what you're paying for before we start.
          </p>
        </div>
      </ScrollReveal>
    </section>

    {/* Business Registration */}
    <section className="border-t border-border py-16">
      <div className="container">
        <ScrollReveal>
          <h2 className="mb-8 font-display text-3xl font-bold">Business Registration (URSB)</h2>
        </ScrollReveal>
        <div className="grid gap-8 md:grid-cols-2">
          <ScrollReveal delay={0.1}>
            <Card className="h-full">
              <CardContent className="p-6">
                <h3 className="font-display text-xl font-semibold">Business Name Registration</h3>
                <p className="mt-1 text-lg font-semibold text-primary">From 250,000/=</p>
                <ul className="mt-4 space-y-2">
                  {["Business name search at URSB", "Name reservation", "Final registration and certificate", "Basic compliance guidance"].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <Card className="h-full">
              <CardContent className="p-6">
                <h3 className="font-display text-xl font-semibold">Company Registration (Full Setup)</h3>
                <p className="mt-1 text-lg font-semibold text-primary">700,000/=</p>
                <ul className="mt-4 space-y-2">
                  {[
                    "Company registration forms",
                    "Registered address arrangements",
                    "Board resolutions and director forms",
                    "Memorandum & Articles of Association",
                    "Follow-up until certificate of incorporation",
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
      </div>
    </section>

    {/* URA Teaser */}
    <section className="bg-card py-16">
      <div className="container">
        <ScrollReveal>
          <h2 className="mb-4 font-display text-3xl font-bold">URA Tax & Compliance</h2>
          <p className="max-w-2xl text-muted-foreground">
            From TIN registration to filing returns and clearing tax liabilities, we handle all your URA obligations so you stay compliant.
          </p>
          <Link to="/ura-tax">
            <Button variant="outline" className="mt-6 gap-2">
              View URA Services <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </ScrollReveal>
      </div>
    </section>

    {/* KCCA Teaser */}
    <section className="border-t border-border py-16">
      <div className="container">
        <ScrollReveal>
          <h2 className="mb-4 font-display text-3xl font-bold">KCCA Trading Licences</h2>
          <p className="max-w-2xl text-muted-foreground">
            New applications, renewals and category changes for businesses operating in Kampala. We handle the paperwork so you don't have to.
          </p>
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
          <p className="mt-2 text-primary-foreground/80">Check our FAQ page for answers to common questions about registration, taxes and pricing.</p>
          <Link to="/faqs">
            <Button size="lg" className="mt-6 gap-2 bg-primary-foreground text-primary hover:bg-primary-foreground/90">
              View FAQs
            </Button>
          </Link>
        </div>
      </ScrollReveal>
    </section>
  </Layout>
  );
};

export default Services;
