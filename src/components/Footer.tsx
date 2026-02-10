import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_LINK, COMPANY_NAME, LEGAL_NAME, PHONE_NUMBER } from "@/constants/contact";

const Footer = () => (
  <footer className="border-t border-border bg-foreground text-primary-foreground">
    <div className="container py-12">
      <div className="grid gap-8 md:grid-cols-3">
        <div>
          <h3 className="mb-3 font-display text-lg font-semibold">{COMPANY_NAME}</h3>
          <p className="text-sm text-primary-foreground/70">
            Business registration, tax compliance and trading licences for Ugandan entrepreneurs.
          </p>
          <p className="mt-4 text-xs text-primary-foreground/50">
            {COMPANY_NAME} is the trading name of {LEGAL_NAME}, a URSB‑registered Ugandan business.
          </p>
        </div>

        <div>
          <h4 className="mb-3 font-display text-sm font-semibold uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/70">
            {[
              { label: "Services & Pricing", to: "/services" },
              { label: "URA Tax & Compliance", to: "/ura-tax" },
              { label: "KCCA Trading Licences", to: "/kcca-licences" },
              { label: "About Us", to: "/about" },
              { label: "FAQs", to: "/faqs" },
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
          <p className="text-sm text-primary-foreground/70">Phone: {PHONE_NUMBER}</p>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
          </a>
        </div>
      </div>

      <div className="mt-8 border-t border-primary-foreground/10 pt-6 text-center text-xs text-primary-foreground/40">
        © {new Date().getFullYear()} {LEGAL_NAME}. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
