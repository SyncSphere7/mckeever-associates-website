import { Link } from "react-router-dom";
import { MessageCircle, FileText, Building2, Receipt, Store, CheckCircle, ArrowRight, Star, Users, Shield, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { WHATSAPP_LINK, PHONE_LINK } from "@/constants/contact";
import logo from "@/assets/logo.png";
import { useSEO } from "@/hooks/use-seo";

const SERVICES = [
  {
    icon: FileText,
    title: "Business Name Registration",
    price: "From 300,000/=",
    description: "Register your business name with URSB for sole traders and partnerships. We handle the name search, reservation and final registration.",
    link: "/company-registration",
  },
  {
    icon: Building2,
    title: "Company Registration",
    price: "From 800,000/=",
    description: "Local company incorporation with URSB — includes postal address, certified Form 18 and board resolution. Full Business Setup bundle from 1,000,000/=. Foreign company registration available — price on request.",
    link: "/company-registration",
  },
  {
    icon: Receipt,
    title: "URA Tax & Compliance",
    price: "From 100,000/=",
    description: "TIN registration, EFRIS setup, VAT, PAYE and income tax returns, and clearing outstanding tax liabilities with URA.",
    link: "/ura-tax",
  },
  {
    icon: Store,
    title: "KCCA Trading Licences",
    price: "From 150,000/=",
    description: "New licence applications, renewals and category changes for businesses in Kampala. KCCA licence fee paid separately.",
    link: "/kcca-licences",
  },
];

const WHY_US = [
  { icon: Users, text: "12+ years handling URSB, URA and KCCA paperwork." },
  { icon: Shield, text: "Clear, upfront pricing. No hidden charges." },
  { icon: Globe, text: "Online service – we handle forms, you sign and approve." },
  { icon: Star, text: "Friendly explanations in simple language." },
];

const STEPS = [
  {
    step: "1",
    title: "Get in touch",
    description: null,
    descriptionNode: (
      <>
        WhatsApp us, call us on{" "}
        <a href={PHONE_LINK} className="font-medium text-primary hover:underline">+256-787-308-564</a>
        , or visit our offices at Padre Pio House, 4th Floor, Lumumba Avenue. Office visits are STRICTLY by appointment.
      </>
    ),
  },
  { step: "2", title: "We prepare & submit documents", description: "We handle all forms, applications and follow‑ups.", descriptionNode: null },
  { step: "3", title: "You receive certificates", description: "Licences, tax confirmations and certificates delivered to you.", descriptionNode: null },
];

const TESTIMONIALS = [
  { name: "Sarah N.", role: "Shop Owner, Kampala", quote: "Mckeever & Associates made my business registration so easy. I didn't have to visit any office — everything was done online." },
  { name: "James K.", role: "Consultant", quote: "They cleared my URA tax arrears in under two weeks. Very professional and transparent about costs." },
  { name: "Grace M.", role: "Restaurant Owner", quote: "My KCCA trading licence renewal was handled smoothly. I'll definitely use them again next year." },
];

const Index = () => {
  useSEO({
    title: "Company Registration & Tax Compliance in Uganda | Mckeever & Associates",
    description:
      "Mckeever & Associates helps Ugandan entrepreneurs and foreign investors with URSB company registration, URA TIN, EFRIS, tax returns, and KCCA trading licences. Local companies from UGX 800,000. Foreign company registration quoted on request. Based in Kampala.",
    path: "/",
  });

  return (
    <Layout>
      {/* Hero */}
      <section className="py-16 md:py-24">
        <div className="container">
          <ScrollReveal>
            <div className="mx-auto max-w-3xl text-center">
              <img src={logo} alt="Mckeever & Associates" className="mx-auto mb-8 h-20 md:h-24" />
              <h1 className="font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
                Company Registration & Tax Compliance, Done For You.
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
                Mckeever & Associates helps Ugandan entrepreneurs handle URSB registrations, URA taxes and KCCA trading licences so they can focus on running the business.
              </p>
              <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="gap-2">
                    <MessageCircle className="h-5 w-5" /> WhatsApp Us Now
                  </Button>
                </a>
                <Link to="/services">
                  <Button size="lg" variant="outline" className="gap-2">
                    View Services & Pricing <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">Serving businesses in Kampala and across Uganda.</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Services Cards */}
      <section className="border-t border-border py-16">
        <div className="container">
          <ScrollReveal>
            <h2 className="mb-10 text-center font-display text-3xl font-bold">Our Key Services</h2>
          </ScrollReveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 0.1}>
                <Card className="h-full transition-shadow hover:shadow-md">
                  <CardContent className="p-6">
                    <s.icon className="mb-4 h-8 w-8 text-primary" />
                    <h3 className="font-display text-lg font-semibold">{s.title}</h3>
                    <p className="mt-1 text-sm font-semibold text-primary">{s.price}</p>
                    <p className="mt-3 text-sm text-muted-foreground">{s.description}</p>
                    <Link to={s.link} className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                      Learn more <ArrowRight className="h-3 w-3" />
                    </Link>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-card py-16">
        <div className="container">
          <ScrollReveal>
            <h2 className="mb-10 text-center font-display text-3xl font-bold">Why Choose Us</h2>
          </ScrollReveal>
          <div className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2">
            {WHY_US.map((item, i) => (
              <ScrollReveal key={item.text} delay={i * 0.1}>
                <div className="flex gap-4">
                  <item.icon className="mt-0.5 h-6 w-6 shrink-0 text-primary" />
                  <p className="text-foreground">{item.text}</p>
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
            <h2 className="mb-10 text-center font-display text-3xl font-bold">How It Works</h2>
          </ScrollReveal>
          <div className="grid gap-8 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <ScrollReveal key={s.step} delay={i * 0.15}>
                <div className="text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                    {s.step}
                  </div>
                  <h3 className="font-display text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.descriptionNode ?? s.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-card py-16">
        <div className="container">
          <ScrollReveal>
            <h2 className="mb-10 text-center font-display text-3xl font-bold">What Our Clients Say</h2>
          </ScrollReveal>
          <div className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <ScrollReveal key={t.name} delay={i * 0.1}>
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="mb-3 flex gap-1">
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="text-sm italic text-foreground">"{t.quote}"</p>
                    <p className="mt-4 text-sm font-semibold">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="bg-primary py-12">
        <ScrollReveal>
          <div className="container text-center">
            <h2 className="font-display text-2xl font-bold text-primary-foreground md:text-3xl">
              Ready to register your business or clear your URA taxes?
            </h2>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="mt-6 gap-2 bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                <MessageCircle className="h-5 w-5" /> Request a Free Consultation
              </Button>
            </a>
          </div>
        </ScrollReveal>
      </section>
    </Layout>
  );
};

export default Index;
