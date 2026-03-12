import { ArrowRight, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { useSEO } from "@/hooks/use-seo";

const ARTICLES = [
  {
    title: "Requirements for Registering a Company in Uganda",
    excerpt: "A step-by-step guide to incorporating a limited company with URSB, including the documents you need and the typical timeline.",
    date: "January 2026",
  },
  {
    title: "Understanding URA VAT and PAYE for Small Businesses",
    excerpt: "An overview of when you need to register for VAT, how PAYE works, and common mistakes small business owners make with URA.",
    date: "December 2025",
  },
  {
    title: "How KCCA Trading Licences Work in Kampala",
    excerpt: "Everything you need to know about obtaining, renewing and managing your KCCA trading licence as a Kampala-based business.",
    date: "November 2025",
  },
  {
    title: "Business Name vs. Company: Which One Should You Register?",
    excerpt: "The key differences between a business name and a limited company in Uganda, and how to decide which structure is right for you.",
    date: "October 2025",
  },
];

const Resources = () => {
  useSEO({
    title: "Resources — Guides on Business Registration & Tax Compliance in Uganda",
    description:
      "Free guides and articles on company registration with URSB, URA VAT and PAYE, KCCA trading licences, and choosing the right business structure in Uganda.",
    path: "/resources",
  });

  return (
  <Layout>
    <section className="py-16">
      <ScrollReveal>
        <div className="container mx-auto max-w-3xl text-center">
          <h1 className="font-display text-4xl font-bold">Resources</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Guides and articles to help you understand business registration, tax compliance, and trading licences in Uganda.
          </p>
        </div>
      </ScrollReveal>
    </section>

    <section className="border-t border-border py-16">
      <div className="container">
        <div className="grid gap-6 sm:grid-cols-2">
          {ARTICLES.map((article, i) => (
            <ScrollReveal key={article.title} delay={i * 0.1}>
              <Card className="h-full transition-shadow hover:shadow-md">
                <CardContent className="p-6">
                  <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" /> {article.date}
                  </div>
                  <h3 className="font-display text-lg font-semibold">{article.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{article.excerpt}</p>
                  <p className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary cursor-pointer hover:underline">
                    Read more <ArrowRight className="h-3 w-3" />
                  </p>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  </Layout>
  );
};

export default Resources;
