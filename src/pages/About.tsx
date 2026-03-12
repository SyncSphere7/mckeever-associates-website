import { Shield, Heart, Lightbulb } from "lucide-react";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { COMPANY_NAME, LEGAL_NAME } from "@/constants/contact";
import { useSEO } from "@/hooks/use-seo";

const VALUES = [
  { icon: Shield, title: "Professionalism", description: "We handle every client's work with the same diligence and attention to detail, regardless of size." },
  { icon: Heart, title: "Integrity", description: "Transparent pricing, honest timelines, and no hidden charges. We tell you what to expect upfront." },
  { icon: Lightbulb, title: "Simplicity", description: "Government processes can be confusing — we break them down into plain language so you always know what's happening." },
];

const About = () => {
  useSEO({
    title: "About Us — 12+ Years Helping Ugandan Businesses Comply",
    description:
      "Mckeever & Associates has helped hundreds of Ugandan entrepreneurs register businesses, file taxes, and obtain trading licences since 2012. Learn our story and values.",
    path: "/about",
  });

  return (
  <Layout>
    <section className="py-16">
      <ScrollReveal>
        <div className="container mx-auto max-w-3xl text-center">
          <h1 className="font-display text-4xl font-bold">About Us</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Helping Ugandan entrepreneurs navigate government compliance since 2012.
          </p>
        </div>
      </ScrollReveal>
    </section>

    {/* Story */}
    <section className="border-t border-border bg-card py-16">
      <div className="container mx-auto max-w-3xl">
        <ScrollReveal>
          <h2 className="mb-6 font-display text-2xl font-bold">Our Story</h2>
          <div className="space-y-4 text-foreground/90 leading-relaxed">
            <p>
              {COMPANY_NAME} was founded with a simple mission: make business registration and tax compliance accessible to every Ugandan entrepreneur. Over 12 years later, that mission hasn't changed.
            </p>
            <p>
              We've helped hundreds of businesses register with URSB, stay compliant with URA, and obtain their KCCA trading licences. From sole proprietors opening their first shop to established companies restructuring their tax affairs, we bring the same level of care and professionalism to every client.
            </p>
            <p>
              Our team understands that government paperwork can feel overwhelming — especially when you'd rather be running your business. That's why we handle the process end‑to‑end, explaining every step in clear, simple language.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>

    {/* Mission & Values */}
    <section className="border-t border-border py-16">
      <div className="container">
        <ScrollReveal>
          <h2 className="mb-10 text-center font-display text-2xl font-bold">Our Values</h2>
        </ScrollReveal>
        <div className="grid gap-8 md:grid-cols-3">
          {VALUES.map((v, i) => (
            <ScrollReveal key={v.title} delay={i * 0.1}>
              <div className="text-center">
                <v.icon className="mx-auto mb-4 h-10 w-10 text-primary" />
                <h3 className="font-display text-lg font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    {/* Legal Note */}
    <section className="border-t border-border bg-card py-12">
      <ScrollReveal>
        <div className="container text-center">
          <p className="text-sm text-muted-foreground">
            {COMPANY_NAME} is the trading name of <strong>{LEGAL_NAME}</strong>, a URSB‑registered Ugandan business.
          </p>
        </div>
      </ScrollReveal>
    </section>
  </Layout>
  );
};

export default About;
