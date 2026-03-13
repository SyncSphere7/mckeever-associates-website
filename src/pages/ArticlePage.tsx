import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Clock, Calendar, MessageCircle, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { useSEO, BASE_URL } from "@/hooks/use-seo";
import { getArticleBySlug } from "@/data/articles";
import { WHATSAPP_LINK } from "@/constants/contact";
import type { Section } from "@/data/articles";

const RenderSection = ({ section }: { section: Section }) => {
  switch (section.type) {
    case "h2":
      return <h2 className="mt-10 mb-4 font-display text-2xl font-bold text-foreground">{section.text}</h2>;
    case "h3":
      return <h3 className="mt-6 mb-3 font-display text-xl font-semibold text-foreground">{section.text}</h3>;
    case "para":
      return <p className="mb-4 leading-relaxed text-foreground/85">{section.text}</p>;
    case "ul":
      return (
        <ul className="mb-4 space-y-2 pl-2">
          {section.items.map((item, i) => (
            <li key={i} className="flex gap-3 leading-relaxed text-foreground/85">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="mb-4 space-y-2 pl-2">
          {section.items.map((item, i) => (
            <li key={i} className="flex gap-3 leading-relaxed text-foreground/85">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {i + 1}
              </span>
              <span className="pt-0.5">{item}</span>
            </li>
          ))}
        </ol>
      );
    case "callout":
      return (
        <div className="my-6 rounded-lg border-l-4 border-primary bg-primary/5 p-4">
          <p className="leading-relaxed text-foreground/90">{section.text}</p>
        </div>
      );
    case "table":
      return (
        <div className="my-6 overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead className="bg-card">
              <tr>
                {section.headers.map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-semibold text-foreground">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.rows.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-background" : "bg-card"}>
                  {row.map((cell, j) => (
                    <td key={j} className="px-4 py-3 text-foreground/80">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return null;
  }
};

const ArticlePage = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = getArticleBySlug(slug ?? "");

  const articleUrl = article ? `${BASE_URL}/resources/${article.slug}` : `${BASE_URL}/resources`;

  useSEO(
    article
      ? {
          title: article.title,
          description: article.description,
          path: `/resources/${article.slug}`,
          keywords: article.keywords,
          type: "article",
          twitterCard: "summary_large_image",
          structuredData: [
            {
              "@context": "https://schema.org",
              "@type": "Article",
              mainEntityOfPage: {
                "@type": "WebPage",
                "@id": articleUrl,
              },
              headline: article.title,
              description: article.description,
              keywords: article.keywords.join(", "),
              datePublished: article.dateISO,
              dateModified: article.dateISO,
              inLanguage: "en-UG",
              author: {
                "@type": "Organization",
                name: "Mckeever & Associates",
                url: BASE_URL,
              },
              publisher: {
                "@type": "Organization",
                name: "Mckeever & Associates",
                url: BASE_URL,
                logo: {
                  "@type": "ImageObject",
                  url: `${BASE_URL}/og-image.png`,
                },
              },
              image: `${BASE_URL}/og-image.png`,
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/` },
                { "@type": "ListItem", position: 2, name: "Resources", item: `${BASE_URL}/resources` },
                { "@type": "ListItem", position: 3, name: article.title, item: articleUrl },
              ],
            },
          ],
        }
      : {
          title: "Article Not Found",
          description: "The article you are looking for could not be found.",
          path: "/resources",
        }
  );

  if (!article) {
    return (
      <Layout>
        <section className="py-24 text-center">
          <p className="text-lg text-muted-foreground">Article not found.</p>
          <Link to="/resources">
            <Button variant="outline" className="mt-6 gap-2">
              <ArrowLeft className="h-4 w-4" /> Back to Resources
            </Button>
          </Link>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Breadcrumb */}
      <div className="border-b border-border bg-card">
        <div className="container py-3">
          <nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to="/resources" className="hover:text-foreground transition-colors">Resources</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground font-medium truncate max-w-[200px] sm:max-w-xs">{article.title}</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="py-12 md:py-16">
        <div className="container">
          <ScrollReveal>
            <div className="mx-auto max-w-3xl">
              <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                {article.category}
              </span>
              <h1 className="mt-4 font-display text-3xl font-bold leading-tight md:text-4xl">
                {article.title}
              </h1>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" /> {article.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" /> {article.readTime}
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Article body */}
      <section className="border-t border-border pb-16">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <div className="pt-10">
              {article.sections.map((section, i) => (
                <RenderSection key={i} section={section} />
              ))}
            </div>

            {/* CTA */}
            <ScrollReveal delay={0.1}>
              <div className="mt-12 rounded-xl bg-primary p-8 text-center">
                <h2 className="font-display text-xl font-bold text-primary-foreground md:text-2xl">
                  Need professional help? We're on WhatsApp.
                </h2>
                <p className="mt-2 text-sm text-primary-foreground/80">
                  Mckeever & Associates handles URSB registrations, URA tax compliance, and KCCA trading licences — end to end.
                </p>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="mt-6 gap-2 bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                    <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
                  </Button>
                </a>
              </div>
            </ScrollReveal>

            {/* Back link */}
            <div className="mt-8">
              <Link to="/resources">
                <Button variant="outline" className="gap-2">
                  <ArrowLeft className="h-4 w-4" /> Back to Resources
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ArticlePage;
