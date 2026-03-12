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
  hooks/           — use-mobile, use-toast, use-seo
  pages/           — One file per route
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
| `/faqs` | FAQs | Accordion FAQ with structured data |
| `/resources` | Resources | Article cards (guides and posts) |
| `/contact` | Contact | Contact form + contact info |

## SEO Setup
- **`src/hooks/use-seo.ts`**: Custom hook that dynamically sets `document.title`, meta description, canonical URL, Open Graph and Twitter card tags, and injects page-specific `application/ld+json` structured data.
- Every page calls `useSEO()` with a unique title and description.
- **FAQs page** injects a `FAQPage` schema for Google rich results.
- **`index.html`**: Base SEO tags — ProfessionalService schema, default OG/Twitter tags.
- **`public/sitemap.xml`**: All 8 routes with priorities and lastmod dates.
- **`public/robots.txt`**: Allows all crawlers and references the sitemap.
- All URLs reference `https://mckeever-associates-website.vercel.app`.

## Key Constants
All contact details live in `src/constants/contact.ts` — update there to change phone, email, WhatsApp link, social URLs, or location across the whole site.

## Running the App
The workflow `Start application` runs `npm run dev`, serving the Vite dev server on port 5000.
