# Mckeever & Associates — Website

## Overview
A marketing website for Mckeever & Associates Consultancy, a Ugandan professional services firm specialising in URSB business registration, URA tax compliance, and KCCA trading licences.

## Tech Stack
- **Framework**: React 18 + TypeScript (Vite)
- **Styling**: Tailwind CSS + shadcn/ui
- **Routing**: React Router v6
- **Animations**: Framer Motion (ScrollReveal component)
- **Icons**: Lucide React

## Project Structure
```
src/
  assets/          — Logo and static images
  components/      — Layout, Header, Footer, NavLink, ScrollReveal, shadcn/ui
  constants/       — contact.ts (phone, email, WhatsApp link, social URLs)
  data/            — articles.ts (all blog article content and metadata)
  hooks/           — use-mobile, use-toast, use-seo
  pages/           — One file per route; ArticlePage.tsx for dynamic article routes
  lib/             — utils.ts (cn helper)
```

## Pages & Routes
| Route | Page | Description |
|-------|------|-------------|
| `/` | Index | Homepage — hero, services cards, why us, how it works, testimonials |
| `/services` | Services | Full services & pricing breakdown |
| `/ura-tax` | URATax | URA tax compliance services detail |
| `/kcca-licences` | KCCALicences | KCCA trading licence services detail |
| `/about` | About | Company story and values |
| `/faqs` | FAQs | Accordion FAQ with FAQPage structured data |
| `/resources` | Resources | Article cards grid linking to full articles |
| `/resources/:slug` | ArticlePage | Dynamic full article page with breadcrumbs |
| `/contact` | Contact | Contact form + contact info + Google review CTA |

## Blog Articles (in `src/data/articles.ts`)
All 6 articles are research-backed, covering real problems Ugandan businesses face:
1. **How to Register a Company in Uganda** — URSB guide, steps, costs, annual obligations
2. **URA Tax Returns Guide for Small Businesses** — taxes, deadlines, penalties, EFRIS
3. **KCCA Trading Licence Guide** — application, renewal, required documents
4. **Business Name vs. Company Registration** — comparison with table, decision guide
5. **URA Tax Amnesty 2026** — active waiver deadline June 30 2026, how to use it
6. **5 Mistakes That Get Your Company Struck Off** — annual returns, deregistration penalties

## SEO Setup
- **`src/hooks/use-seo.ts`**: Dynamically sets `document.title`, meta description, canonical URL, OG/Twitter tags, and page-specific JSON-LD structured data.
- **All pages** call `useSEO()` with unique titles and descriptions.
- **FAQs page** injects `FAQPage` schema for Google rich results.
- **Article pages** inject `Article` + `BreadcrumbList` schema.
- **`index.html`**: `lang="en-UG"`, ProfessionalService schema, base OG/Twitter tags.
- **`public/sitemap.xml`**: All 15 routes with priorities and `lastmod` dates.
- **`public/robots.txt`**: Allows all crawlers and references the sitemap.
- Base URL: `https://mckeever-associates-website.vercel.app`

## UI Features
- **Floating WhatsApp button** on every page (bottom-right, expands on hover)
- **Breadcrumb navigation** on article pages
- **Category badges** on article cards (colour-coded by topic)
- **Google Business Profile CTA** on Contact page

## Key Constants
All contact details live in `src/constants/contact.ts` — update there to change phone, email, WhatsApp link, social URLs, or location across the whole site.

## Running the App
The workflow `Start application` runs `npm run dev`, serving the Vite dev server on port 5000.
