import { useEffect } from "react";

const SITE_NAME = "Mckeever & Associates";
const BASE_URL = "https://mckeever-associates-website.vercel.app";
const DEFAULT_IMAGE = `${BASE_URL}/og-image.png`;

interface SEOProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
  structuredData?: object | object[];
}

function setMeta(name: string, content: string, isProperty = false) {
  const attr = isProperty ? "property" : "name";
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setLink(rel: string, href: string) {
  let el = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function setStructuredData(data: object | object[]) {
  const existing = document.querySelector('script[data-seo="page"]');
  if (existing) existing.remove();
  const script = document.createElement("script");
  script.setAttribute("type", "application/ld+json");
  script.setAttribute("data-seo", "page");
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
}

export function useSEO({ title, description, path = "", image = DEFAULT_IMAGE, structuredData }: SEOProps) {
  useEffect(() => {
    const fullTitle = `${title} | ${SITE_NAME}`;
    const url = `${BASE_URL}${path}`;

    document.title = fullTitle;

    setMeta("description", description);
    setLink("canonical", url);

    setMeta("og:title", fullTitle, true);
    setMeta("og:description", description, true);
    setMeta("og:url", url, true);
    setMeta("og:image", image, true);

    setMeta("twitter:title", fullTitle);
    setMeta("twitter:description", description);
    setMeta("twitter:image", image);

    if (structuredData) {
      setStructuredData(structuredData);
    } else {
      const existing = document.querySelector('script[data-seo="page"]');
      if (existing) existing.remove();
    }
  }, [title, description, path, image, structuredData]);
}
