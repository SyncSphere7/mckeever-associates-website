import { Link } from "react-router-dom";
import { MessageCircle, Facebook, Instagram, Linkedin } from "lucide-react";
import { WHATSAPP_LINK, COMPANY_NAME, LEGAL_NAME, PHONE_NUMBER, PHONE_LINK, SOCIAL_LINKS } from "@/constants/contact";

const XIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const Footer = () => (
  <footer className="border-t border-border bg-foreground text-primary-foreground">
    <div className="container py-12">
      <div className="grid gap-8 md:grid-cols-3">
        <div>
          <h3 className="mb-3 font-display text-lg font-semibold">{COMPANY_NAME}</h3>
          <p className="text-sm text-primary-foreground/70">
            Company registration, tax compliance and trading licences for Ugandan entrepreneurs.
          </p>
          <p className="mt-4 text-xs text-primary-foreground/50">
            {COMPANY_NAME} is the trading name of {LEGAL_NAME}, a URSB‑registered Ugandan business.
          </p>
        </div>

        <div>
          <h4 className="mb-3 font-display text-sm font-semibold uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/70">
            {[
              { label: "Company Registration", to: "/company-registration" },
              { label: "URA Tax & Compliance", to: "/ura-tax" },
              { label: "KCCA Licences", to: "/kcca-licences" },
              { label: "About Us", to: "/about" },
              { label: "FAQs", to: "/faqs" },
              { label: "Resources", to: "/resources" },
              { label: "Contact", to: "/contact" },
            ].map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="transition-colors hover:text-primary-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-display text-sm font-semibold uppercase tracking-wider">Get In Touch</h4>
          <p className="text-sm text-primary-foreground/70">Phone: <a href={PHONE_LINK} className="hover:text-primary-foreground transition-colors">{PHONE_NUMBER}</a></p>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
          </a>
          <div className="mt-4 flex gap-3">
            <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className="text-primary-foreground/60 transition-colors hover:text-primary-foreground" aria-label="Facebook">
              <Facebook className="h-5 w-5" />
            </a>
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="text-primary-foreground/60 transition-colors hover:text-primary-foreground" aria-label="Instagram">
              <Instagram className="h-5 w-5" />
            </a>
            <a href={SOCIAL_LINKS.twitter} target="_blank" rel="noopener noreferrer" className="text-primary-foreground/60 transition-colors hover:text-primary-foreground" aria-label="X (Twitter)">
              <XIcon className="h-5 w-5" />
            </a>
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="text-primary-foreground/60 transition-colors hover:text-primary-foreground" aria-label="LinkedIn">
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-8 border-t border-primary-foreground/10 pt-6 text-center text-xs text-primary-foreground/40">
        © {new Date().getFullYear()} {LEGAL_NAME}. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
