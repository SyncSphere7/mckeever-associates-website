import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { useSEO } from "@/hooks/use-seo";
import { ARTICLES } from "@/data/articles";

const CATEGORY_COLORS: Record<string, string> = {
  "Business Registration": "bg-blue-50 text-blue-700",
  "URA Tax & Compliance": "bg-amber-50 text-amber-700",
  "KCCA Licences": "bg-green-50 text-green-700",
};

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
            Practical guides written for Ugandan entrepreneurs — on business registration, tax compliance, and trading licences.
          </p>
        </div>
      </ScrollReveal>
    </section>

    <section className="border-t border-border py-16">
      <div className="container">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ARTICLES.map((article, i) => (
            <ScrollReveal key={article.slug} delay={i * 0.08}>
              <Link to={`/resources/${article.slug}`} className="group block h-full">
                <Card className="h-full transition-shadow group-hover:shadow-md">
                  <CardContent className="flex h-full flex-col p-6">
                    <span
                      className={`inline-block self-start rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        CATEGORY_COLORS[article.category] ?? "bg-muted text-muted-foreground"
                      }`}
                    >
                      {article.category}
                    </span>
                    <h2 className="mt-3 font-display text-lg font-semibold leading-snug group-hover:text-primary transition-colors">
                      {article.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm text-muted-foreground">{article.description}</p>
                    <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" /> {article.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {article.readTime}
                      </span>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary group-hover:underline">
                      Read article <ArrowRight className="h-3 w-3" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  </Layout>
  );
};

export default Resources;
