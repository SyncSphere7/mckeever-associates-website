import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useSEO } from "@/hooks/use-seo";

const FAQS = [
  {
    q: "How long does business name registration take?",
    a: "A business name registration with URSB typically takes 3–5 working days once all documents are submitted. Company incorporation (limited company) can take 5–10 working days.",
  },
  {
    q: "What documents do I need for URA TIN registration?",
    a: "You'll need your URSB certificate of registration or incorporation, national IDs of directors/owners, and your business address details. For VAT registration, you'll also need evidence of business activity and turnover.",
  },
  {
    q: "How are KCCA trading licence fees determined?",
    a: "KCCA licence fees depend on the category and nature of your business, as well as the location and size of your premises. We can advise you on the expected fees once we know your business details.",
  },
  {
    q: "Can everything be done online?",
    a: "Yes! Most URSB, URA and KCCA processes can now be handled online. We manage the online applications on your behalf — you just need to provide the required documents and approve submissions.",
  },
  {
    q: "What are your payment terms?",
    a: "We require payment before we begin work. All prices are quoted upfront and include our professional fees. Government filing fees (if any) are billed separately and transparently.",
  },
  {
    q: "Do you handle URA tax audits?",
    a: "We can assist with responding to URA queries, correcting returns, and reconciling your tax account. For complex audit matters, we can connect you with specialist tax lawyers.",
  },
  {
    q: "What if I need multiple services?",
    a: "We offer bundled packages — for example, business registration + TIN registration + KCCA licence. Contact us for a combined quote and save time and money.",
  },
];

const FAQsPage = () => {
  useSEO({
    title: "FAQs — Business Registration, URA Taxes & KCCA Licences in Uganda",
    description:
      "Answers to common questions about business registration timelines, URA tax documents, KCCA trading licence fees, and how Mckeever & Associates works.",
    path: "/faqs",
    structuredData: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    },
  });

  return (
  <Layout>
    <section className="py-16">
      <div className="container mx-auto max-w-3xl">
        <ScrollReveal>
          <h1 className="text-center font-display text-4xl font-bold">Frequently Asked Questions</h1>
          <p className="mt-4 text-center text-lg text-muted-foreground">
            Answers to common questions about our services, pricing and processes.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <Accordion type="single" collapsible className="mt-10">
            {FAQS.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`}>
                <AccordionTrigger className="text-left font-display">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </ScrollReveal>
      </div>
    </section>
  </Layout>
  );
};

export default FAQsPage;
