export type Section =
  | { type: "para"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; text: string }
  | { type: "table"; headers: string[]; rows: string[][] };

export interface Article {
  slug: string;
  title: string;
  description: string;
  date: string;
  dateISO: string;
  category: string;
  readTime: string;
  keywords: string[];
  sections: Section[];
}

export const ARTICLES: Article[] = [
  // ─── COMPANY REGISTRATION ───────────────────────────────────────────────────

  {
    slug: "how-to-register-a-company-in-uganda",
    title: "How to Register a Company in Uganda — The Complete URSB Guide",
    description:
      "A step-by-step guide to incorporating a limited company with URSB, including required documents, forms, timelines, and the annual obligations every director must know.",
    date: "March 2026",
    dateISO: "2026-03-13",
    category: "Company Registration",
    readTime: "8 min read",
    keywords: [
      "company registration Uganda",
      "how to register a company Uganda",
      "URSB company registration",
      "incorporate a company Uganda",
      "limited company Uganda",
      "URSB forms Uganda",
      "Form 20 URSB",
      "Form 18 URSB",
      "annual returns Uganda",
    ],
    sections: [
      {
        type: "para",
        text: "Starting a business in Uganda is exciting — but before you open your doors, you need to be properly registered. The Uganda Registration Services Bureau (URSB) is the government body responsible for registering companies, business names, and other legal entities. Getting this right from day one protects you legally, makes you eligible for bank accounts and contracts, and keeps you out of trouble with regulators.",
      },
      {
        type: "h2",
        text: "Business Name vs. Limited Company — Which Are You Registering?",
      },
      {
        type: "para",
        text: "Before starting the registration process, decide which structure is right for you. The two most common options for Ugandan entrepreneurs are:",
      },
      {
        type: "ul",
        items: [
          "Business Name (Sole Proprietor or Partnership): Simpler and faster to register. You and the business are legally the same — so your personal assets can be used to settle business debts. Best for small shops, individual traders, and freelancers.",
          "Limited Liability Company: A separate legal entity from you as an individual. Your personal assets are protected. Required for most bank loans, government tenders, and serious investor relationships. More documents are required, but credibility is significantly higher.",
        ],
      },
      {
        type: "h2",
        text: "Step-by-Step: Registering a Business Name with URSB",
      },
      {
        type: "ol",
        items: [
          "Go to obrs.ursb.go.ug and create an account using your National ID Number (NIN) or passport for non-citizens",
          "Search for your preferred business name to confirm it is available",
          "Reserve the name — reservation is valid for 30 days",
          "Complete the registration forms with owner and partner details",
          "Pay the applicable government registration fees",
          "Receive your Certificate of Registration — typically within 3 to 5 working days",
        ],
      },
      {
        type: "h2",
        text: "Step-by-Step: Registering a Limited Company",
      },
      {
        type: "ol",
        items: [
          "Reserve your company name on the URSB Online Business Registration System (OBRS)",
          "Prepare a Memorandum and Articles of Association (MAA) — you can use the standard URSB template or a custom version drafted by a professional",
          "Complete Form A1 — Statement of Nominal Capital, which states the company's share capital, number of shares, and their value",
          "Complete Form 18 (S.18) — Notice of Registered Office, confirming the physical and postal address of the company including a Posta Uganda box number",
          "Complete Form 20 — Appointment of Directors and Company Secretary, with names and details of all directors and the secretary. Note: Form 20 is the updated version of the older Form 7, which was reformed when the URSB forms were updated.",
          "Complete Form 1 — Beneficial Ownership Declaration, disclosing the natural persons who ultimately own or control the company",
          "Attach National ID cards or passports for all directors, the secretary, and shareholders",
          "Pay stamp duty and registration fees through the portal",
          "Submit all documents via OBRS — processing typically takes 5 to 10 working days",
        ],
      },
      {
        type: "callout",
        text: "The URSB OBRS portal can experience outages and delays. If you encounter errors or slow processing, submit a support ticket at supportdesk.ursb.go.ug rather than re-submitting. Duplicate submissions create complications that are time-consuming to resolve.",
      },
      {
        type: "h2",
        text: "Annual Obligations — The Part Most Business Owners Miss",
      },
      {
        type: "para",
        text: "Registration is not a one-time event. Once registered, limited companies must file Annual Returns with URSB every year within 42 days of their Annual General Meeting (AGM). No more than 15 months should pass between consecutive AGMs. Failing to file attracts a UGX 500,000 penalty per year — and after 5 consecutive years of non-filing, URSB can strike your company off the register entirely.",
      },
      {
        type: "para",
        text: "In February 2025, URSB struck off over 186,000 companies for persistent non-compliance, with 10,001 permanently deregistered after failing to apply for restoration. Operating a struck-off company carries a fine of UGX 4 million per day.",
      },
      {
        type: "h2",
        text: "Beneficial Ownership — A New Requirement Many Have Missed",
      },
      {
        type: "para",
        text: "Since the Companies (Amendment) Act 2022, all companies registered with URSB must file a Beneficial Ownership declaration (Form 1), disclosing the natural persons who ultimately own or control the company. This applies to private companies, public companies, NGOs, and foreign branches. Any changes to beneficial owners must be reported to URSB within 14 days. The penalty for non-compliance is UGX 500,000 per day for both the company and every officer in default.",
      },
      {
        type: "h2",
        text: "After Registration — Next Steps",
      },
      {
        type: "ul",
        items: [
          "Register with URA for a Tax Identification Number (TIN) — required before you can legally operate or open a business bank account",
          "Register for PAYE if you will have employees on payroll",
          "Apply for a KCCA trading licence if you operate from a physical premises in Kampala",
          "Register for VAT once your annual turnover reaches or is expected to reach UGX 150 million",
          "Consider registering for EFRIS early — it is mandatory for VAT-registered businesses and now also covers 12 non-VAT sectors from July 2025",
        ],
      },
      {
        type: "h2",
        text: "Register Your Company with Mckeever & Associates",
      },
      {
        type: "para",
        text: "The URSB online system has improved significantly, but it can still be frustrating — particularly when dealing with document formatting, stamp duty, portal errors, and follow-ups. Mckeever & Associates handles the entire company registration process for you, from name search to receiving your certificate.",
      },
      {
        type: "table",
        headers: ["Service", "Our Fee (Starting From)"],
        rows: [
          ["Company Registration Only", "UGX 800,000"],
          ["Full Business Setup (Company + TIN + KCCA Application)", "UGX 1,000,000"],
          ["Business Name Registration", "UGX 300,000"],
        ],
      },
      {
        type: "para",
        text: "All packages include a postal address, a certified copy of Form 18, and a board resolution for bank account opening. Contact us on WhatsApp to get your company registered — we handle everything.",
      },
    ],
  },

  {
    slug: "business-name-vs-company-registration-uganda",
    title: "Business Name vs. Company Registration in Uganda — Which Is Right for You?",
    description:
      "The key differences between registering a business name and incorporating a limited company with URSB — and how to decide which structure fits your situation.",
    date: "March 2026",
    dateISO: "2026-03-13",
    category: "Company Registration",
    readTime: "6 min read",
    keywords: [
      "business name registration Uganda",
      "sole proprietor Uganda",
      "company registration vs business name Uganda",
      "limited company Uganda",
      "URSB business registration",
      "sole trader Uganda",
      "partnership registration Uganda",
    ],
    sections: [
      {
        type: "para",
        text: "One of the most common questions we hear from entrepreneurs is: 'Should I register a business name or a limited company?' The answer depends on your goals, your risk appetite, and how you plan to grow. Both are valid options — but they have very different legal, financial, and practical implications.",
      },
      {
        type: "h2",
        text: "What Is a Business Name Registration?",
      },
      {
        type: "para",
        text: "A business name registration (also called a sole proprietorship or partnership) is the simplest way to formally register in Uganda. You — the individual — are the business. There is no legal separation between you and the business entity.",
      },
      {
        type: "ul",
        items: [
          "Cheaper and faster to register — from UGX 300,000 with Mckeever & Associates",
          "Simpler administration with fewer ongoing obligations",
          "You personally own all profits — and all debts",
          "If the business cannot pay its debts, your personal assets (savings, property) can be used to settle them",
          "Can be harder to open certain business bank accounts or win large institutional contracts",
        ],
      },
      {
        type: "h2",
        text: "What Is a Limited Liability Company?",
      },
      {
        type: "para",
        text: "A limited liability company (Ltd or (U) Ltd) is a separate legal entity from you as a director or shareholder. It can enter contracts, own property, sue and be sued — all in its own name. Your personal liability is limited to the amount you invested in the company.",
      },
      {
        type: "ul",
        items: [
          "Your personal assets are protected if the business fails",
          "More credible with banks, investors, and large corporate or institutional clients",
          "Required for most government tenders and formal procurement processes",
          "Can have multiple shareholders — easier to bring in partners or investors formally",
          "Registration from UGX 800,000 with Mckeever & Associates, including postal address and bank account resolution",
          "Must file Annual Returns with URSB every year within 42 days of your Annual General Meeting",
        ],
      },
      {
        type: "h2",
        text: "Side-by-Side Comparison",
      },
      {
        type: "table",
        headers: ["Feature", "Business Name", "Limited Company"],
        rows: [
          ["Legal separation from owner", "No", "Yes"],
          ["Personal liability for business debts", "Yes — unlimited", "No — limited to investment"],
          ["Annual filing with URSB", "Not required", "Yes — mandatory every year"],
          ["Can have multiple shareholders", "Partnership only", "Yes — no limit on shareholders"],
          ["Credibility for tenders and loans", "Lower", "Higher"],
          ["Beneficial ownership filing required", "No", "Yes — mandatory under 2022 Act"],
          ["Complexity of ongoing administration", "Low", "Medium"],
          ["Mckeever & Associates fee (from)", "UGX 300,000", "UGX 800,000"],
        ],
      },
      {
        type: "h2",
        text: "When a Business Name Makes Sense",
      },
      {
        type: "ul",
        items: [
          "You are a sole trader — a freelancer, consultant, or individual running a small shop",
          "You have limited start-up capital and want to test the business concept before investing more",
          "Your clients are mostly individuals who do not require formal company documentation",
          "Your business risk is low — you do not carry large debts or liabilities",
        ],
      },
      {
        type: "h2",
        text: "When a Limited Company Is the Better Choice",
      },
      {
        type: "ul",
        items: [
          "You plan to bid for government or institutional contracts",
          "You need a business bank loan or want to attract investors",
          "You are entering a formal partnership and want clear ownership protection",
          "Your business carries financial risk — construction, imports and exports, large-scale retail or manufacturing",
          "You want the business to outlive you and be transferable to others",
        ],
      },
      {
        type: "callout",
        text: "Many businesses start as a sole proprietorship and later convert to a limited company as they grow. This is entirely possible — and we can help with both the initial registration and any future restructuring.",
      },
      {
        type: "h2",
        text: "What About Partnerships?",
      },
      {
        type: "para",
        text: "A partnership is similar to a business name registration but involves two or more people. Each partner is jointly and severally liable for all business debts — meaning any one partner can be pursued personally for the full amount owed. For serious business partnerships, a limited company with a shareholders' agreement provides much stronger legal protection.",
      },
      {
        type: "h2",
        text: "Get Registered with Mckeever & Associates",
      },
      {
        type: "para",
        text: "Whether you are registering a business name or incorporating a full limited company, Mckeever & Associates handles the entire process. We advise you on the right structure, prepare all the documents, and follow up until your certificate is in hand.",
      },
      {
        type: "table",
        headers: ["Service", "Our Fee (Starting From)"],
        rows: [
          ["Business Name Registration", "UGX 300,000"],
          ["Company Registration Only", "UGX 800,000"],
          ["Full Business Setup (Company + TIN + KCCA)", "UGX 1,000,000"],
        ],
      },
      {
        type: "para",
        text: "Not sure which option is right for you? Tell us about your business and we will advise you at no charge. Contact us on WhatsApp to get started.",
      },
    ],
  },

  {
    slug: "ursb-annual-returns-avoid-deregistration",
    title: "5 Mistakes That Get Your Company Struck Off the URSB Register",
    description:
      "URSB struck off over 186,000 companies in February 2025. Learn the five most common compliance mistakes that lead to deregistration — and the heavy penalties that follow.",
    date: "March 2026",
    dateISO: "2026-03-13",
    category: "Company Registration",
    readTime: "6 min read",
    keywords: [
      "URSB annual returns Uganda",
      "company struck off Uganda",
      "URSB deregistration Uganda",
      "annual returns filing Uganda",
      "company reinstatement Uganda",
      "beneficial ownership Form 1 Uganda",
      "URSB compliance Uganda",
    ],
    sections: [
      {
        type: "para",
        text: "In February 2025, Uganda Registration Services Bureau (URSB) struck off over 186,000 companies from the register for failing to file annual returns, with 10,001 permanently deregistered after failing to apply for restoration within the grace period. These are not rogue businesses or fraudulent operators — many are legitimate enterprises that simply did not know what was required. Here are the five most common mistakes that lead to deregistration.",
      },
      {
        type: "h2",
        text: "Mistake 1: Not Filing Annual Returns Because Nobody Told You",
      },
      {
        type: "para",
        text: "Unlike URA, which sends regular statements and notices, URSB is largely passive. If you do not file, do not expect a warning letter. Many business owners assume that because URSB has not contacted them, everything is in order. It is not.",
      },
      {
        type: "para",
        text: "Annual Returns must be filed within 42 days of your company's Annual General Meeting (AGM) every year. No more than 15 months may pass between consecutive AGMs. The penalty for missing the deadline is UGX 500,000 per year of default. After 5 consecutive years of non-filing, URSB may initiate a strike-off.",
      },
      {
        type: "h2",
        text: "Mistake 2: Assuming a Dormant Company Does Not Need to File",
      },
      {
        type: "para",
        text: "A common misconception: 'We have not been trading, so we do not need to file anything.' This is incorrect. A dormant company — one that has not traded or generated income — still has a legal obligation to file annual returns with URSB. Dormancy does not suspend your compliance obligations.",
      },
      {
        type: "callout",
        text: "If you have a dormant company you no longer use, the cleanest solution is to formally dissolve it through URSB rather than leaving it to accumulate penalties and liabilities. We can assist with voluntary dissolution.",
      },
      {
        type: "h2",
        text: "Mistake 3: Not Updating Company Records After Changes",
      },
      {
        type: "para",
        text: "Changing your company address? Appointing a new director? Changing the company name? All of these must be formally notified to URSB — they do not update automatically. Operating with outdated records creates legal vulnerabilities, especially in shareholder disputes and when trying to access credit or win tenders.",
      },
      {
        type: "para",
        text: "URSB has seen an increase in fraud related to unauthorised changes — fake director appointments, forged share transfers, and unauthorised data updates on the portal. Keeping your company records current and monitoring them protects you against these risks.",
      },
      {
        type: "h2",
        text: "Mistake 4: Missing the Beneficial Ownership Declaration",
      },
      {
        type: "para",
        text: "Since the Companies (Amendment) Act 2022 came into force, every registered company must file a Beneficial Ownership declaration (Form 1) with URSB, identifying the natural persons who ultimately own and control the company. This applies to private and public companies, NGOs, and foreign branches operating in Uganda. The penalty for non-compliance is UGX 500,000 per day for the company and every officer in default. Any changes to beneficial owners must also be notified to URSB within 14 days.",
      },
      {
        type: "h2",
        text: "Mistake 5: Waiting Too Long to Reinstate After Being Struck Off",
      },
      {
        type: "para",
        text: "If your company has already been struck off, there is a window to apply for reinstatement — but many business owners only discover the problem during a tender application or bank loan process, often months or years after the strike-off. The consequences of operating a struck-off company are severe:",
      },
      {
        type: "ul",
        items: [
          "UGX 4 million per day fine for continuing to operate a struck-off company",
          "Contracts entered into by a struck-off company may be legally void",
          "Bank accounts and assets can be frozen by order of court",
          "If not reinstated within the prescribed period, the company is permanently deregistered and the name becomes available for registration by anyone else",
        ],
      },
      {
        type: "h2",
        text: "How to Check Your Company Status Right Now",
      },
      {
        type: "ol",
        items: [
          "Go to obrs.ursb.go.ug",
          "Search for your company name",
          "Review the status shown — Active, Struck Off, or Deregistered",
          "If struck off, contact a professional immediately to begin the reinstatement process",
        ],
      },
      {
        type: "h2",
        text: "Stay Compliant — Let Mckeever Handle Your Annual Returns",
      },
      {
        type: "para",
        text: "Filing annual returns on time costs a fraction of what reinstatement proceedings or legal disputes cost. Mckeever & Associates offers annual return filing and company compliance monitoring, including reminders so you never miss a deadline. If your company has already been struck off, we can guide you through the reinstatement process.",
      },
      {
        type: "callout",
        text: "Already struck off? Do not panic — but do act immediately. Reinstatement is possible within the prescribed period. Contact us on WhatsApp and we will assess your situation and guide you through the steps.",
      },
    ],
  },

  {
    slug: "foreign-company-registration-uganda",
    title: "Registering a Foreign Company in Uganda — Branch and External Company Guide",
    description:
      "A foreign company wishing to operate in Uganda must register with URSB as an external company or branch. Here is what is required, which forms to use, and what happens after registration.",
    date: "March 2026",
    dateISO: "2026-03-13",
    category: "Company Registration",
    readTime: "7 min read",
    keywords: [
      "foreign company registration Uganda",
      "branch office registration Uganda",
      "external company URSB Uganda",
      "multinational company Uganda",
      "register foreign business Uganda",
      "URSB external company forms",
    ],
    sections: [
      {
        type: "para",
        text: "A foreign company is one incorporated outside Uganda that wishes to conduct business or maintain a place of business within the country. Under the Companies Act 2012, such a company must register with the Uganda Registration Services Bureau (URSB) as an external company before commencing operations. Failure to register is a criminal offence.",
      },
      {
        type: "h2",
        text: "Who Needs to Register as a Foreign Company?",
      },
      {
        type: "para",
        text: "Any company incorporated outside Uganda that establishes a place of business in Uganda is required to register. This covers a wide range of situations:",
      },
      {
        type: "ul",
        items: [
          "Opening a branch office in Uganda",
          "Establishing a representative or liaison office",
          "Bidding for and executing contracts in Uganda from a foreign parent company",
          "Acquiring property or maintaining a permanent presence in the country",
        ],
      },
      {
        type: "h2",
        text: "Documents Required for Registration",
      },
      {
        type: "h3",
        text: "From the Country of Origin (must be certified and apostilled or notarially authenticated):",
      },
      {
        type: "ul",
        items: [
          "Certificate of Incorporation from the home country registrar",
          "Memorandum and Articles of Association, or Charter, Constitution, or equivalent founding document",
        ],
      },
      {
        type: "h3",
        text: "URSB Statutory Forms:",
      },
      {
        type: "ul",
        items: [
          "Form 24 — Particulars of directors and company secretary",
          "Form 25 — List of persons resident in Uganda authorised to accept service of process on behalf of the company",
          "Form 26 — Address of the principal office and registered address of the company in Uganda",
          "Form 13 — Statement of all subsisting charges, if applicable",
        ],
      },
      {
        type: "h3",
        text: "Supporting Documents:",
      },
      {
        type: "ul",
        items: [
          "Passport copies and contact details for all foreign directors and shareholders",
          "Passport-size photographs of directors and shareholders",
          "A board resolution or letter of intent to register in Uganda",
          "Details of at least one Uganda-resident person authorised to receive official communications on behalf of the company",
        ],
      },
      {
        type: "h2",
        text: "The Registration Process",
      },
      {
        type: "ol",
        items: [
          "Obtain certified copies of your Certificate of Incorporation and constitutional documents from the registrar in your home country",
          "Complete Forms 24, 25, 26, and 13 (if applicable) with accurate company and director details",
          "Submit documents either online via the URSB e-Services portal or in person at URSB offices at Plot 1 Baskerville Avenue, Kololo, Kampala",
          "Pay the applicable government registration fees at URSB",
          "Receive your Certificate of Compliance — typically within 2 working days after approval and payment",
        ],
      },
      {
        type: "h2",
        text: "Post-Registration Requirements",
      },
      {
        type: "ul",
        items: [
          "Obtain a TIN (Tax Identification Number) from Uganda Revenue Authority (URA) — required before commencing business",
          "Register a physical and postal address in Uganda, including a Posta Uganda box number",
          "Appoint a local representative authorised to accept service of legal documents",
          "File annual returns with URSB each year, including audited accounts of the foreign company",
          "File a Beneficial Ownership declaration (Form 1) identifying the natural persons who ultimately own or control the parent company",
          "Apply for investment-related approvals from the Uganda Investment Authority (UIA) where applicable",
        ],
      },
      {
        type: "h2",
        text: "Key Differences Between a Branch and a Local Subsidiary",
      },
      {
        type: "table",
        headers: ["Feature", "Branch (External Company)", "Local Subsidiary (Uganda Ltd)"],
        rows: [
          ["Legal entity", "Extension of parent company", "Separate Ugandan company"],
          ["Liability", "Parent company is liable", "Subsidiary liability is separate"],
          ["Tax treatment", "Taxed on Uganda-sourced income", "Taxed as a Uganda company"],
          ["Registration authority", "URSB — external company forms", "URSB — local company forms"],
          ["Perceived credibility locally", "Depends on parent reputation", "Fully localised entity"],
        ],
      },
      {
        type: "h2",
        text: "Register Your Foreign Company with Mckeever & Associates",
      },
      {
        type: "para",
        text: "Foreign company registration involves legal authentication of documents, coordinating between your home country and Uganda, and navigating both URSB and URA requirements simultaneously. The process is more complex than a standard local company registration and government fees are assessed in US dollars.",
      },
      {
        type: "para",
        text: "Mckeever & Associates manages the entire foreign company registration process — from document preparation and authentication guidance through to your Certificate of Compliance and TIN registration. Fees are assessed on a case-by-case basis depending on the structure and country of origin. Contact us on WhatsApp for a detailed consultation and quotation.",
      },
    ],
  },

  // ─── URA TAX & COMPLIANCE ───────────────────────────────────────────────────

  {
    slug: "ura-tin-registration-uganda",
    title: "How to Get a TIN in Uganda — Individual and Non-Individual Registration",
    description:
      "Everything you need to know about Uganda Revenue Authority TIN registration — who needs one, what documents are required, and how to apply as an individual or as a business.",
    date: "March 2026",
    dateISO: "2026-03-13",
    category: "URA Tax & Compliance",
    readTime: "6 min read",
    keywords: [
      "TIN registration Uganda",
      "URA TIN Uganda",
      "how to get TIN Uganda",
      "tax identification number Uganda",
      "URA registration Uganda",
      "non-individual TIN Uganda",
      "company TIN Uganda",
    ],
    sections: [
      {
        type: "para",
        text: "A Tax Identification Number (TIN) is a 10-digit unique number issued by the Uganda Revenue Authority (URA) to identify registered taxpayers. It is the foundation of your tax compliance in Uganda — without it, you cannot legally operate a business, open a business bank account, bid on government contracts, or register for other tax types such as VAT or PAYE.",
      },
      {
        type: "callout",
        text: "TIN registration is free of charge from URA for both individuals and non-individuals. Any person or agent claiming to charge a government fee for TIN registration is acting unlawfully. You only pay the service fee to Mckeever & Associates for handling the application on your behalf.",
      },
      {
        type: "h2",
        text: "Who Needs a TIN?",
      },
      {
        type: "ul",
        items: [
          "Every company and partnership registered with URSB",
          "Every salaried employee whose income exceeds the tax-free threshold",
          "Self-employed professionals and freelancers",
          "Landlords receiving rental income",
          "Importers and exporters",
          "NGOs, trusts, and associations",
          "Foreign nationals conducting business or earning income in Uganda",
        ],
      },
      {
        type: "h2",
        text: "Individual TIN Registration",
      },
      {
        type: "para",
        text: "Individual TIN registration applies to natural persons — Ugandan citizens, residents, and foreign nationals with taxable activities in Uganda. URA offers an Instant TIN facility that generates your TIN immediately for most Ugandan citizens.",
      },
      {
        type: "h3",
        text: "Documents Required:",
      },
      {
        type: "ul",
        items: [
          "National Identification Number (NIN) and date of birth — for Ugandan citizens",
          "Passport — for foreign nationals",
          "Proof of residence such as a utility bill or tenancy agreement",
          "Employment letter or proof of income source (where applicable)",
        ],
      },
      {
        type: "h3",
        text: "How to Apply Online (Instant TIN):",
      },
      {
        type: "ol",
        items: [
          "Go to www.ura.go.ug",
          "Navigate to Domestic Taxes → Get a TIN → Instant TIN Application",
          "Select 'Individual' as your applicant category",
          "Enter your National Identification Number and date of birth — your name will auto-populate from the NIRA database",
          "Fill in your income source, email address, and phone number",
          "Verify and submit — your TIN is generated immediately for most citizens",
        ],
      },
      {
        type: "h2",
        text: "Non-Individual TIN Registration",
      },
      {
        type: "para",
        text: "Non-individual TIN registration applies to companies, partnerships, NGOs, trusts, and any other entity registered under Ugandan law. This is the TIN your business will use for all tax filings, licences, and financial transactions.",
      },
      {
        type: "h3",
        text: "Documents Required:",
      },
      {
        type: "ul",
        items: [
          "Certificate of Incorporation or Business Registration Certificate from URSB",
          "Business Registration Number (BRN) from URSB",
          "Proof of business address — lease agreement or utility bill",
          "National IDs or passports of all directors and shareholders",
          "All directors must already have their own individual TINs before the non-individual application can be processed",
        ],
      },
      {
        type: "h3",
        text: "How to Apply:",
      },
      {
        type: "ol",
        items: [
          "Visit www.ura.go.ug and navigate to Domestic Taxes → Get a TIN → TIN Registration – Non Individual",
          "Download and complete the Excel template (Form DT-1002)",
          "Upload the completed template together with your Certificate of Incorporation, director ID documents, and proof of business address",
          "Submit via the URA e-services portal",
          "URA staff will verify and process the application — this typically takes 3 to 5 working days",
        ],
      },
      {
        type: "h2",
        text: "What Happens After You Get a TIN?",
      },
      {
        type: "para",
        text: "Your TIN is your gateway to all other tax registrations. After obtaining your non-individual TIN, you may need to register for additional tax obligations depending on your business:",
      },
      {
        type: "ul",
        items: [
          "PAYE — required as soon as you employ staff and pay salaries",
          "VAT — required once your annual turnover reaches or is expected to reach UGX 150 million",
          "EFRIS — mandatory for VAT-registered businesses and now extended to several non-VAT sectors from July 2025",
          "Withholding tax — relevant if your business makes payments to suppliers, consultants, or professionals",
        ],
      },
      {
        type: "h2",
        text: "Get Your TIN Registered by Mckeever & Associates",
      },
      {
        type: "para",
        text: "We handle both individual and non-individual TIN registration, ensuring all documents are correctly prepared and submitted to avoid delays. We also ensure your TIN is correctly linked to your URSB company registration and that you are set up for all relevant tax types from day one.",
      },
      {
        type: "table",
        headers: ["Service", "Our Fee (Starting From)"],
        rows: [
          ["Individual TIN Registration", "UGX 50,000"],
          ["Non-Individual TIN Registration (Company)", "UGX 150,000"],
        ],
      },
      {
        type: "para",
        text: "Contact us on WhatsApp to get your TIN registration done quickly and correctly.",
      },
    ],
  },

  {
    slug: "ura-tax-returns-guide-for-small-businesses",
    title: "URA Tax Returns: What Every Small Business Owner in Uganda Must Know",
    description:
      "Which URA taxes apply to your business, when to file, penalties for late filing, and how to avoid the most common tax mistakes Ugandan SMEs make.",
    date: "March 2026",
    dateISO: "2026-03-13",
    category: "URA Tax & Compliance",
    readTime: "8 min read",
    keywords: [
      "URA tax returns Uganda",
      "small business tax Uganda",
      "VAT filing Uganda",
      "PAYE Uganda",
      "URA compliance Uganda",
      "tax returns small business Uganda",
      "EFRIS Uganda",
      "URA penalties Uganda",
    ],
    sections: [
      {
        type: "para",
        text: "Many Ugandan business owners register with URSB, open a business account, and start operating — then think about taxes only when URA comes knocking. By then, late filing penalties and accumulated interest have often turned a manageable tax bill into a serious problem. Understanding your obligations from the start saves money and a great deal of stress.",
      },
      {
        type: "h2",
        text: "Your First Step: Get a TIN",
      },
      {
        type: "para",
        text: "Every business in Uganda must be registered with URA and have a Tax Identification Number (TIN). This is entirely separate from your URSB registration. Without a TIN, you cannot legally operate, open a business bank account, bid on government contracts, or register for other tax types like VAT or PAYE.",
      },
      {
        type: "h2",
        text: "Which Taxes Apply to Your Business?",
      },
      {
        type: "para",
        text: "The taxes you are responsible for depend on your business size, structure, and industry. Here are the most common ones for small and medium businesses:",
      },
      {
        type: "ul",
        items: [
          "Income Tax: All businesses must file an annual income tax return. Small businesses with turnover between UGX 10 million and UGX 150 million pay presumptive tax — a simplified flat rate based on location and business type. Larger businesses file on actual profits.",
          "VAT (Value Added Tax): Applies once your annual turnover exceeds UGX 150 million. You collect 18% VAT on taxable sales and remit it to URA monthly by the 15th of the following month. Nil returns must still be filed even in months with no transactions.",
          "PAYE (Pay As You Earn): Required if you have employees earning above the tax-free threshold of UGX 235,000 per month. Deducted from employee salaries monthly and paid to URA by the 15th of the following month.",
          "Withholding Tax: Deducted at source on certain payments you make — professional fees, rent (if you are a designated agent), dividends, and others. Due to URA by the 15th of the following month.",
          "Rental Income Tax: If your business receives rental income, this must be declared and tax paid as part of your annual income tax return.",
        ],
      },
      {
        type: "h2",
        text: "Key Filing Deadlines",
      },
      {
        type: "table",
        headers: ["Tax Type", "Filing Deadline"],
        rows: [
          ["VAT return", "15th of the following month"],
          ["PAYE return", "15th of the following month"],
          ["Withholding Tax return", "15th of the following month"],
          ["Income Tax — provisional return", "End of the 6th month of your accounting year"],
          ["Income Tax — final return", "Within 6 months after the end of your accounting year"],
          ["Annual PAYE reconciliation", "Within 4 months after 30 June each year"],
        ],
      },
      {
        type: "h2",
        text: "What Happens When You Do Not File?",
      },
      {
        type: "para",
        text: "URA is increasingly active in enforcement and its data analytics systems flag discrepancies automatically. Non-compliance can lead to serious consequences:",
      },
      {
        type: "ul",
        items: [
          "Late filing penalties that accumulate automatically from the due date — the greater of 2% of the gross tax liability or UGX 200,000",
          "Interest on unpaid principal tax at 2% per month",
          "Agency notices — URA can instruct your bank to freeze your account or redirect incoming payments directly to URA",
          "Asset seizures in persistent cases of non-payment",
          "Prosecution for serious cases of tax evasion",
        ],
      },
      {
        type: "callout",
        text: "File even if you have nothing to pay. A nil return submitted on time costs you nothing. A nil return filed late still attracts a penalty. This is one of the most avoidable and expensive compliance mistakes in Uganda.",
      },
      {
        type: "h2",
        text: "EFRIS — The System Many Businesses Are Missing",
      },
      {
        type: "para",
        text: "URA's Electronic Fiscal Receipting and Invoicing Solution (EFRIS) is mandatory for all VAT-registered taxpayers. Since July 2025, EFRIS has also been extended to non-VAT businesses operating in 12 additional sectors including accommodation, food services, retail trade, professional services, manufacturing, health, and education. All receipts and invoices for affected businesses must be generated through EFRIS. Non-compliance penalties are specifically excluded from the current tax amnesty — meaning there is no relief available for EFRIS violations.",
      },
      {
        type: "h2",
        text: "Practical Tips to Stay Compliant",
      },
      {
        type: "ol",
        items: [
          "File even if you have nothing to pay — nil returns must still be submitted on time",
          "Keep accurate monthly records of all sales, expenses, and payroll",
          "Log into your URA account at ura.go.ug regularly to check your tax ledger for unexpected liabilities",
          "Respond to any URA query promptly — ignoring a notice escalates the matter automatically",
          "If you have old outstanding debts, take advantage of the current Tax Amnesty Waiver (deadline June 30, 2026) to clear principal tax and have all interest and penalties waived",
        ],
      },
      {
        type: "h2",
        text: "Let Mckeever Handle Your URA Compliance",
      },
      {
        type: "para",
        text: "Mckeever & Associates handles URA TIN registration, all return types (VAT, PAYE, income tax, withholding tax, rental income), and EFRIS registration and compliance. If you have existing arrears, we can review your URA account, identify the correct liability, and help you take advantage of the current amnesty waiver before the June 30, 2026 deadline.",
      },
      {
        type: "table",
        headers: ["Service", "Our Fee (Starting From)"],
        rows: [
          ["Non-Individual TIN Registration", "UGX 150,000"],
          ["Monthly Tax Returns (VAT, PAYE, WHT)", "UGX 100,000 per return type"],
          ["Annual Income Tax Return", "UGX 150,000"],
          ["EFRIS Registration", "UGX 200,000"],
        ],
      },
      {
        type: "para",
        text: "Contact us on WhatsApp for a free initial assessment of your tax position.",
      },
    ],
  },

  {
    slug: "vat-in-uganda-registration-and-filing",
    title: "VAT in Uganda — Registration, Returns, and Everything In Between",
    description:
      "When must you register for VAT with URA, how do you file monthly returns, what are the penalties for non-compliance, and what is the difference between taxable and exempt supplies?",
    date: "March 2026",
    dateISO: "2026-03-13",
    category: "URA Tax & Compliance",
    readTime: "7 min read",
    keywords: [
      "VAT registration Uganda",
      "VAT returns Uganda",
      "URA VAT Uganda",
      "18% VAT Uganda",
      "value added tax Uganda",
      "VAT threshold Uganda",
      "input tax credit Uganda",
      "EFRIS VAT Uganda",
    ],
    sections: [
      {
        type: "para",
        text: "Value Added Tax (VAT) is a consumption tax charged at a standard rate of 18% on the taxable supply of goods and services in Uganda. It is administered by the Uganda Revenue Authority (URA). For many growing businesses, VAT registration is a significant milestone — and one that brings new compliance obligations that must be managed carefully.",
      },
      {
        type: "h2",
        text: "When Must You Register for VAT?",
      },
      {
        type: "para",
        text: "VAT registration becomes mandatory when your business turnover exceeds either of these thresholds:",
      },
      {
        type: "ul",
        items: [
          "UGX 150 million in annual sales, or",
          "UGX 37.5 million in sales within any 3 consecutive calendar months",
        ],
      },
      {
        type: "para",
        text: "Once either threshold is reached — or is reasonably expected to be reached — you are legally required to apply for VAT registration with URA. Voluntary registration is also available for businesses below the threshold that can satisfy URA they have a fixed place of business, maintain proper records, and are fit and proper persons.",
      },
      {
        type: "h2",
        text: "How to Register for VAT",
      },
      {
        type: "ol",
        items: [
          "Log into your URA account at www.ura.go.ug using your TIN",
          "Navigate to the e-Services section and select VAT Registration",
          "Complete the application form with your business details, turnover information, and supporting documents",
          "Submit the application — URA will review and, once approved, issue a VAT Certificate of Registration",
          "Your VAT Certificate must be displayed at your premises",
        ],
      },
      {
        type: "h2",
        text: "What Is Taxable and What Is Exempt?",
      },
      {
        type: "para",
        text: "Not all goods and services attract VAT at 18%. Understanding the categories is essential for correct invoicing and return filing:",
      },
      {
        type: "table",
        headers: ["Category", "VAT Treatment", "Examples"],
        rows: [
          ["Standard-rated supplies", "18% VAT", "Most goods, professional services, software"],
          ["Zero-rated supplies", "0% VAT (still taxable)", "Exports, certain agricultural inputs, drugs"],
          ["Exempt supplies", "No VAT charged, no input tax recovery", "Financial services, land, some food items, educational services"],
        ],
      },
      {
        type: "h2",
        text: "Monthly VAT Returns — What You Must Do",
      },
      {
        type: "para",
        text: "Once VAT-registered, you must file a VAT return every month by the 15th of the following month — even in months where you had no transactions. A nil return is still required.",
      },
      {
        type: "ol",
        items: [
          "Log into the URA e-services portal with your TIN",
          "Navigate to e-Returns → File a Return → VAT",
          "Download the Excel return template for the relevant period",
          "Enter all sales (output VAT) and all taxable purchases (input VAT)",
          "The template calculates the net VAT payable or creditable",
          "Upload the completed template and submit",
          "Pay any VAT due through the URA payment system by the 15th of the month",
        ],
      },
      {
        type: "h2",
        text: "Input Tax — Recovering What You Pay on Purchases",
      },
      {
        type: "para",
        text: "One of the key benefits of VAT registration is the ability to claim back VAT you have paid on your business inputs. For example, if you paid VAT on stock, equipment, or professional services, you can offset that input tax against the VAT you owe on your sales. Only the net difference is remitted to URA. To claim input tax, you must hold a valid EFRIS-generated tax invoice from a VAT-registered supplier.",
      },
      {
        type: "h2",
        text: "EFRIS — Mandatory for All VAT Businesses",
      },
      {
        type: "para",
        text: "All VAT-registered businesses in Uganda are legally required to use EFRIS (Electronic Fiscal Receipting and Invoicing Solution) to generate all invoices and receipts. Paper invoices not generated through EFRIS are not recognised as valid tax invoices for input tax recovery or audit purposes. If your VAT-registered business is not yet on EFRIS, you are exposed to penalties that are explicitly excluded from the current tax amnesty waiver.",
      },
      {
        type: "h2",
        text: "Penalties for VAT Non-Compliance",
      },
      {
        type: "ul",
        items: [
          "Late filing: The greater of 2% of gross tax liability or UGX 200,000 per period",
          "Late payment: Interest at 2% per month on unpaid tax",
          "Failure to register when required: Penalties plus back-payment of all VAT that should have been collected",
          "EFRIS non-compliance: Separate penalty regime not covered by the amnesty waiver",
        ],
      },
      {
        type: "h2",
        text: "Let Mckeever Manage Your VAT Compliance",
      },
      {
        type: "para",
        text: "VAT compliance requires accurate bookkeeping, timely monthly filing, EFRIS-compliant invoicing, and reconciliation with your URA account. A single month of missed filing compounds quickly. Mckeever & Associates handles VAT registration, monthly return filing, EFRIS setup, and URA account reconciliation.",
      },
      {
        type: "table",
        headers: ["Service", "Our Fee (Starting From)"],
        rows: [
          ["VAT Registration", "UGX 150,000"],
          ["Monthly VAT Return Filing", "UGX 100,000 per month"],
          ["EFRIS Registration", "UGX 200,000"],
        ],
      },
      {
        type: "para",
        text: "If you have outstanding VAT arrears, we can assess your position and help you use the current amnesty waiver to clear penalties before the June 30, 2026 deadline. Contact us on WhatsApp to get started.",
      },
    ],
  },

  {
    slug: "paye-employer-guide-uganda",
    title: "PAYE in Uganda — A Complete Guide for Employers",
    description:
      "Everything an employer in Uganda needs to know about Pay As You Earn: who it applies to, how to calculate it, monthly filing deadlines, and the penalties for getting it wrong.",
    date: "March 2026",
    dateISO: "2026-03-13",
    category: "URA Tax & Compliance",
    readTime: "7 min read",
    keywords: [
      "PAYE Uganda",
      "pay as you earn Uganda",
      "employer PAYE guide Uganda",
      "URA PAYE filing Uganda",
      "payroll tax Uganda",
      "NSSF Uganda employer",
      "PAYE return Uganda",
    ],
    sections: [
      {
        type: "para",
        text: "Pay As You Earn (PAYE) is the mechanism by which income tax is deducted from employee salaries and remitted to the Uganda Revenue Authority (URA). As an employer, you are legally required to calculate, deduct, and pay PAYE to URA on behalf of your employees every month. Employers who fail to do so are personally liable for the tax — not just the employees.",
      },
      {
        type: "h2",
        text: "Who Must Register for PAYE?",
      },
      {
        type: "para",
        text: "Any person or entity that employs staff and pays them a wage or salary is required to register as an employer with URA and set up a PAYE obligation. This applies as soon as your first employee begins work — even if their salary falls below the tax-free threshold, registration is still required so that proper records are maintained.",
      },
      {
        type: "h2",
        text: "When Does PAYE Apply?",
      },
      {
        type: "para",
        text: "PAYE is deducted from employment income exceeding the tax-free threshold of UGX 235,000 per month. Income below this amount is not taxed. Chargeable income is calculated as gross salary plus taxable benefits minus the employee's NSSF contribution of 5% of gross salary.",
      },
      {
        type: "h2",
        text: "Your Obligations as an Employer",
      },
      {
        type: "ul",
        items: [
          "Deduct the correct PAYE from each employee's salary every month based on the progressive tax brackets",
          "Remit the total PAYE deducted to URA by the 15th of the following month",
          "File a monthly PAYE return via the URA e-services portal by the 15th of the following month",
          "File an Annual PAYE Reconciliation return within 4 months after the end of each tax year (Uganda's tax year runs from 1 July to 30 June)",
          "Issue each employee with a Pay Advice Slip and maintain payroll records for at least 5 years",
          "Register with NSSF and remit both the employee contribution (5%) and employer contribution (10%) by the 15th of each month",
        ],
      },
      {
        type: "h2",
        text: "Key Filing Deadlines",
      },
      {
        type: "table",
        headers: ["Obligation", "Deadline"],
        rows: [
          ["Monthly PAYE return", "15th of the following month"],
          ["Monthly PAYE payment", "15th of the following month"],
          ["NSSF contributions (both portions)", "15th of the following month"],
          ["Annual PAYE reconciliation return", "Within 4 months after 30 June (typically by 31 October)"],
        ],
      },
      {
        type: "h2",
        text: "What If an Employee Has Multiple Employers?",
      },
      {
        type: "para",
        text: "When an employee earns income from more than one employer simultaneously, the secondary employer must withhold PAYE at the flat rate of 30% on all payments made to that employee. The employee can then claim a refund or offset the excess against their annual income tax assessment by filing an individual return.",
      },
      {
        type: "h2",
        text: "Penalties for Non-Compliance",
      },
      {
        type: "ul",
        items: [
          "Late filing: The greater of 2% of gross tax liability or UGX 200,000 per month",
          "Late payment of PAYE: Interest at 2% per month on the unpaid amount",
          "Failure to deduct: The employer becomes personally liable for the full PAYE that should have been deducted",
          "Failure to maintain payroll records: Subject to URA audit and reconstruction of liability",
        ],
      },
      {
        type: "callout",
        text: "Outstanding PAYE principal tax from before June 30, 2024 may qualify for the current URA Tax Amnesty Waiver (deadline June 30, 2026), allowing you to pay the principal and have all interest and penalties cancelled.",
      },
      {
        type: "h2",
        text: "How to File a Monthly PAYE Return",
      },
      {
        type: "ol",
        items: [
          "Log into www.ura.go.ug with your company TIN",
          "Navigate to e-Returns → File a Return → PAYE",
          "Download the PAYE return template for the relevant month",
          "Enter each employee's gross salary, benefits, NSSF deduction, and PAYE withheld",
          "Upload the completed template and submit",
          "Pay the total PAYE through the URA payment system before the 15th",
        ],
      },
      {
        type: "h2",
        text: "Outsource Your Payroll Compliance to Mckeever",
      },
      {
        type: "para",
        text: "Monthly PAYE filing is a recurring obligation that must be met whether you have one employee or fifty. Mckeever & Associates handles PAYE registration, monthly payroll calculations, PAYE return filing, NSSF registration, and annual reconciliation returns. We ensure every deadline is met without you having to track it.",
      },
      {
        type: "table",
        headers: ["Service", "Our Fee (Starting From)"],
        rows: [
          ["PAYE Registration", "UGX 100,000"],
          ["Monthly PAYE Return Filing", "UGX 100,000 per month"],
          ["Annual PAYE Reconciliation Return", "UGX 150,000"],
        ],
      },
      {
        type: "para",
        text: "Contact us on WhatsApp to discuss your payroll compliance requirements.",
      },
    ],
  },

  {
    slug: "withholding-tax-uganda-guide",
    title: "Withholding Tax in Uganda — What Your Business Needs to Know",
    description:
      "Which payments attract withholding tax in Uganda, who must deduct it, the applicable rates, and how to file your monthly withholding tax return with URA.",
    date: "March 2026",
    dateISO: "2026-03-13",
    category: "URA Tax & Compliance",
    readTime: "6 min read",
    keywords: [
      "withholding tax Uganda",
      "WHT Uganda",
      "URA withholding tax rates Uganda",
      "withholding agent Uganda",
      "professional fees tax Uganda",
      "withholding tax return Uganda",
    ],
    sections: [
      {
        type: "para",
        text: "Withholding tax (WHT) is a mechanism where the payer of certain types of income deducts tax at source before making payment and remits it directly to URA on behalf of the recipient. It is a form of advance income tax collection. Many business owners are unaware that they have withholding tax obligations — and the penalties for non-compliance are significant.",
      },
      {
        type: "h2",
        text: "Who Is Required to Withhold?",
      },
      {
        type: "para",
        text: "Not every business is a withholding agent for every payment type. Your obligation depends on what you are paying and who you are. Key categories include:",
      },
      {
        type: "ul",
        items: [
          "Government entities — required to withhold on most payments they make for goods and services",
          "Designated withholding agents — companies specifically listed by URA are required to withhold on payments such as rent and goods and services contracts",
          "Any resident person — required to withhold on professional and management fees paid to resident providers",
          "Any person making payments to non-residents — dividends, interest, royalties, rent, and service fees paid to foreign persons attract withholding tax regardless of who is paying",
        ],
      },
      {
        type: "h2",
        text: "Common Withholding Tax Rates",
      },
      {
        type: "table",
        headers: ["Payment Type", "Resident Rate", "Non-Resident Rate"],
        rows: [
          ["Professional and management fees", "6%", "15%"],
          ["Rent (if payer is a designated agent)", "6%", "15%"],
          ["Dividends", "15% (10% if listed company)", "15%"],
          ["Interest", "15%", "15%"],
          ["Royalties", "—", "15%"],
          ["Goods and services (government or designated agents)", "6%", "15%"],
          ["Insurance and advertising commissions", "10%", "—"],
        ],
      },
      {
        type: "h2",
        text: "Withholding Tax on Professional Fees — A Common Gap",
      },
      {
        type: "para",
        text: "When a resident person pays professional fees — to a lawyer, accountant, engineer, consultant, architect, or surveyor — they are required to deduct 6% withholding tax from the payment and remit it to URA. This is one of the most commonly overlooked obligations for small businesses. For example, if your business pays a consultant UGX 500,000, you should remit UGX 30,000 to URA and pay the consultant only UGX 470,000.",
      },
      {
        type: "callout",
        text: "Withholding tax is a tax on the recipient, not an additional cost to you as the payer. The obligation is to deduct from the gross amount due. Failing to deduct makes you liable to URA for the full amount that should have been withheld.",
      },
      {
        type: "h2",
        text: "Filing and Payment Deadlines",
      },
      {
        type: "para",
        text: "Withholding tax deducted during a calendar month must be remitted to URA by the 15th of the following month. A monthly withholding tax return must also be filed through the URA e-services portal, even in months where no withholding was made — nil returns are required.",
      },
      {
        type: "h2",
        text: "Penalties for Non-Compliance",
      },
      {
        type: "ul",
        items: [
          "Failure to withhold: You become personally liable for the full amount that should have been deducted",
          "Late filing penalty: The greater of 2% of gross tax liability or UGX 200,000 per period",
          "Late payment interest: 2% per month on the outstanding amount",
        ],
      },
      {
        type: "h2",
        text: "Withholding Tax Certificates",
      },
      {
        type: "para",
        text: "After deducting withholding tax, you are required to issue a Withholding Tax Certificate to the recipient showing the gross amount paid and the tax deducted. The recipient uses this certificate as evidence of tax already paid, which they can credit against their own income tax liability when filing their annual return.",
      },
      {
        type: "h2",
        text: "Let Mckeever Handle Your Withholding Tax Returns",
      },
      {
        type: "para",
        text: "Withholding tax obligations catch many businesses off guard — especially when it comes to professional fees and rent. Mckeever & Associates advises businesses on their obligations, handles monthly return filing, issues withholding tax certificates, and helps correct any historic non-compliance.",
      },
      {
        type: "table",
        headers: ["Service", "Our Fee (Starting From)"],
        rows: [
          ["Monthly Withholding Tax Return Filing", "UGX 100,000 per month"],
          ["WHT compliance review and catch-up", "Contact us for quotation"],
        ],
      },
      {
        type: "para",
        text: "If you have outstanding withholding tax liabilities, the current URA Tax Amnesty Waiver (June 30, 2026 deadline) may allow you to pay only the principal and have all penalties and interest waived. Contact us on WhatsApp for a free assessment.",
      },
    ],
  },

  {
    slug: "income-tax-returns-uganda-guide",
    title: "Income Tax Returns in Uganda — A Guide for Businesses and Individuals",
    description:
      "How Uganda's income tax self-assessment system works, when provisional and final returns are due, how to file through URA's e-services portal, and the penalties for missing deadlines.",
    date: "March 2026",
    dateISO: "2026-03-13",
    category: "URA Tax & Compliance",
    readTime: "7 min read",
    keywords: [
      "income tax returns Uganda",
      "URA income tax filing Uganda",
      "provisional return Uganda",
      "final income tax return Uganda",
      "corporate tax Uganda",
      "presumptive tax Uganda",
      "self assessment tax Uganda",
    ],
    sections: [
      {
        type: "para",
        text: "Income tax in Uganda operates on a self-assessment basis — meaning it is your responsibility as a business or individual taxpayer to calculate your own tax liability, file the required returns, and pay the correct amount. URA does not automatically calculate your tax for you. Getting this right — and on time — avoids penalties, interest, and the risk of a URA audit.",
      },
      {
        type: "h2",
        text: "Uganda's Tax Year",
      },
      {
        type: "para",
        text: "Uganda's income tax year runs from 1 July to 30 June. Most businesses align their accounting year with the government tax year, but you may apply to URA to use a different accounting period if it better suits your business operations.",
      },
      {
        type: "h2",
        text: "Types of Income Tax Returns",
      },
      {
        type: "h3",
        text: "1. Provisional Return",
      },
      {
        type: "para",
        text: "The provisional return is an estimate of your income tax liability for the current tax year, filed before the year ends. It is accompanied by payment of at least 50% of the estimated liability. For non-individual taxpayers (companies), this is due by the end of the 6th month of your accounting year.",
      },
      {
        type: "h3",
        text: "2. Final Return",
      },
      {
        type: "para",
        text: "The final return is filed after your accounting year ends, based on your actual income and expenditure. It must be filed within 6 months of the end of your accounting year. For companies with a 30 June year-end, the final return is due by 31 December. Any remaining tax balance is settled at this point.",
      },
      {
        type: "h2",
        text: "Income Tax for Small Businesses — Presumptive Tax",
      },
      {
        type: "para",
        text: "Small businesses with annual turnover between UGX 10 million and UGX 150 million are assessed under the presumptive tax regime rather than the standard income tax system. Instead of filing based on actual profits, a flat amount is calculated based on the type and location of the business. Presumptive tax is simpler to administer and is paid in quarterly instalments.",
      },
      {
        type: "h2",
        text: "How to File an Income Tax Return",
      },
      {
        type: "ol",
        items: [
          "Log into www.ura.go.ug with your TIN and password",
          "Navigate to e-Returns → File a Return and select the return type (provisional or final) and the applicable period",
          "Download the Excel return template — enable macros before completing",
          "Complete the template with your income, allowable deductions, and calculated tax",
          "Validate the template before uploading",
          "Upload and submit — you will receive an e-acknowledgement slip as confirmation",
          "Pay any tax due through the URA payment gateway or at any authorised bank",
        ],
      },
      {
        type: "h2",
        text: "Allowable Deductions — What You Can Claim",
      },
      {
        type: "para",
        text: "Taxable income is your gross income less allowable deductions. Common deductions available to businesses include:",
      },
      {
        type: "ul",
        items: [
          "Salary and wage costs for employees",
          "Rent and utilities for business premises",
          "Cost of goods sold and stock expenses",
          "Depreciation on business assets at URA-prescribed rates",
          "Interest on business loans from financial institutions",
          "Professional fees — legal, accounting, and consultancy costs",
          "Bad debts written off that meet URA's qualifying criteria",
        ],
      },
      {
        type: "callout",
        text: "Keep receipts and invoices for all business expenses. URA may request documentary evidence during an audit. Expenses without supporting documents are likely to be disallowed, increasing your tax liability.",
      },
      {
        type: "h2",
        text: "Penalties for Late Filing and Late Payment",
      },
      {
        type: "ul",
        items: [
          "Late filing penalty: The greater of UGX 200,000 or 2% of gross tax liability",
          "Late payment interest: 2% per month on the outstanding principal tax",
          "Understating income: Additional penalties if URA determines you substantially under-declared your income",
        ],
      },
      {
        type: "h2",
        text: "Tax Amnesty — Clear Old Arrears Before June 2026",
      },
      {
        type: "para",
        text: "If your business has outstanding income tax principal from periods before June 30, 2024, the current URA Tax Amnesty Waiver allows you to pay only the principal tax and have 100% of accumulated interest and penalties cancelled. The deadline for this waiver is June 30, 2026.",
      },
      {
        type: "h2",
        text: "File Your Returns with Mckeever & Associates",
      },
      {
        type: "para",
        text: "Income tax returns — especially the final return — require accurate books of accounts, correct application of allowable deductions, and knowledge of URA's current assessment rules. An incorrectly filed return can trigger a URA audit. Mckeever & Associates prepares and files provisional and final income tax returns for both companies and individuals.",
      },
      {
        type: "table",
        headers: ["Service", "Our Fee (Starting From)"],
        rows: [
          ["Annual Income Tax Return (company or individual)", "UGX 150,000"],
          ["Provisional Tax Return", "UGX 100,000"],
          ["Tax Amnesty assessment and filing", "Contact us for quotation"],
        ],
      },
      {
        type: "para",
        text: "Contact us on WhatsApp to discuss your income tax filing requirements.",
      },
    ],
  },

  {
    slug: "ura-tax-amnesty-2026-clear-your-arrears",
    title: "URA Tax Amnesty 2026: How to Clear Your Tax Arrears Before the Deadline",
    description:
      "Uganda's active URA tax waiver lets businesses pay only their principal tax and wipe 100% of penalties and interest. The deadline is June 30, 2026. Here is how to use it.",
    date: "March 2026",
    dateISO: "2026-03-13",
    category: "URA Tax & Compliance",
    readTime: "5 min read",
    keywords: [
      "URA tax amnesty 2026 Uganda",
      "clear tax arrears Uganda",
      "URA waiver Uganda",
      "tax penalty waiver Uganda",
      "URA tax arrears Uganda",
      "URA interest waiver Uganda",
      "tax compliance Uganda 2026",
    ],
    sections: [
      {
        type: "para",
        text: "If your business has outstanding tax debts with Uganda Revenue Authority, there is currently one of the most generous relief opportunities the government has ever offered — and it expires on June 30, 2026. Under the active Tax Amnesty Waiver, businesses that pay their principal tax can have 100% of accumulated interest and penalties cancelled. This article explains exactly how it works and what you need to do.",
      },
      {
        type: "h2",
        text: "What Is the URA Tax Amnesty Waiver?",
      },
      {
        type: "para",
        text: "The waiver is a government relief programme that cancels interest and penalties on domestic tax arrears that existed as of June 30, 2024. It was introduced to help businesses clear old debts and return to good standing with URA — while URA recovers the underlying principal tax it is owed.",
      },
      {
        type: "callout",
        text: "This is a real, active programme — not a rumour. The previous version of the waiver saw over 1,500 businesses use it to settle over UGX 3 trillion in arrears. The current window runs until June 30, 2026.",
      },
      {
        type: "h2",
        text: "Who Qualifies?",
      },
      {
        type: "para",
        text: "Your business qualifies if it has outstanding domestic tax principal that was owed as of June 30, 2024. Qualifying tax types include:",
      },
      {
        type: "ul",
        items: [
          "Income Tax (including corporate income tax and presumptive tax)",
          "Value Added Tax (VAT)",
          "Local excise duty",
          "Rental tax",
          "Gaming tax",
        ],
      },
      {
        type: "h2",
        text: "What Is NOT Covered?",
      },
      {
        type: "ul",
        items: [
          "Customs taxes and duties",
          "EFRIS non-compliance penalties",
          "Failure to register penalties",
          "Court-imposed penalties",
          "Digital tax stamp penal tax",
        ],
      },
      {
        type: "h2",
        text: "How the Waiver Works",
      },
      {
        type: "table",
        headers: ["What You Pay", "What Gets Waived"],
        rows: [
          ["100% of principal tax by June 30, 2026", "100% of accumulated interest and penalties"],
          ["50% of principal tax", "50% of interest and penalties (pro-rata)"],
        ],
      },
      {
        type: "para",
        text: "The waiver is automatic — you do not need to apply for it separately. Once you pay the qualifying principal tax, the interest and penalties are automatically cancelled. URA also waives any interest that accrued between July 1, 2024 and June 30, 2026 on the qualifying principal balance.",
      },
      {
        type: "h2",
        text: "What If You Cannot Pay All at Once?",
      },
      {
        type: "para",
        text: "URA offers instalment arrangements for businesses that cannot settle the full amount in one payment. Small liabilities can be spread over 2 instalments; larger amounts may qualify for extended arrangements. Contact URA on 0800 217 000 (toll-free) or WhatsApp 0772 140 000 to arrange a payment plan before the deadline.",
      },
      {
        type: "h2",
        text: "Steps to Take Before June 30, 2026",
      },
      {
        type: "ol",
        items: [
          "Log into your URA account at ura.go.ug using your TIN and password",
          "Check your tax ledger carefully to identify all outstanding principal balances",
          "Contact URA to reconcile your account if any figures look incorrect — do this before making any payment",
          "Pay the principal tax (full or partial) through URA's payment system",
          "Keep all payment receipts — the waiver is automatic but a written confirmation from URA is advisable",
        ],
      },
      {
        type: "callout",
        text: "Do not pay without checking your ledger first. Some tax debts may be disputed or incorrectly assessed. Reconcile with URA before paying to ensure you are not settling an amount that is wrong.",
      },
      {
        type: "h2",
        text: "Use the Amnesty Before It Expires — Let Mckeever Help",
      },
      {
        type: "para",
        text: "Many businesses have more accumulated debt than they realise — and some have less, due to incorrect URA assessments or returns that were never processed correctly. Mckeever & Associates reviews your URA account, identifies which arrears qualify under the waiver, corrects any errors in your returns, and helps you pay only what is genuinely owed before the deadline.",
      },
      {
        type: "para",
        text: "Every tax position is different. The number of periods to reconcile, the types of tax involved, and the complexity of corrections required all affect the scope of work. We assess your situation and give you a clear picture of what is owed and what can be resolved — before you commit to anything. This is time-sensitive — the June 30, 2026 deadline is firm.",
      },
      {
        type: "callout",
        text: "Contact us on WhatsApp now. We will review your URA account, tell you exactly where you stand, and work with you to clear your position before the window closes.",
      },
    ],
  },

  // ─── EFRIS ──────────────────────────────────────────────────────────────────

  {
    slug: "what-is-efris-and-how-to-register",
    title: "What Is EFRIS and Who Must Register? Uganda's Electronic Invoicing System Explained",
    description:
      "EFRIS is Uganda's mandatory digital invoicing system managed by URA. Find out who must register, how to set it up, and the penalties for non-compliance — including the July 2025 expansion to 12 new sectors.",
    date: "March 2026",
    dateISO: "2026-03-13",
    category: "URA Tax & Compliance",
    readTime: "7 min read",
    keywords: [
      "EFRIS Uganda",
      "electronic invoicing Uganda",
      "URA EFRIS registration",
      "EFRIS registration Uganda",
      "electronic fiscal receipting Uganda",
      "EFRIS non-VAT businesses Uganda",
      "digital invoicing Uganda",
    ],
    sections: [
      {
        type: "para",
        text: "EFRIS — the Electronic Fiscal Receipting and Invoicing Solution — is a digital system managed by the Uganda Revenue Authority (URA) that requires businesses to generate and issue invoices and receipts electronically, with each transaction transmitted to URA in real time for validation. It was established under Section 73A of the Tax Procedures Code Act 2014 and has been mandatory for VAT-registered businesses since January 1, 2021.",
      },
      {
        type: "h2",
        text: "Why Did URA Introduce EFRIS?",
      },
      {
        type: "para",
        text: "EFRIS was introduced to reduce tax evasion through suppressed invoices and undeclared transactions, improve the accuracy of VAT and income tax filing, create a real-time audit trail for URA without requiring physical inspections, and align Uganda's tax administration with regional and international digital standards.",
      },
      {
        type: "h2",
        text: "Who Is Currently Required to Use EFRIS?",
      },
      {
        type: "h3",
        text: "Mandatory from January 2021:",
      },
      {
        type: "ul",
        items: [
          "All VAT-registered taxpayers in Uganda",
          "Government institutions making taxable purchases",
          "All transaction types: Business-to-Business (B2B), Business-to-Government (B2G), and Business-to-Consumer (B2C)",
        ],
      },
      {
        type: "h3",
        text: "Expanded from July 1, 2025 — now also includes non-VAT businesses in:",
      },
      {
        type: "ul",
        items: [
          "Accommodation and food services (hotels, restaurants, guesthouses)",
          "Manufacturing",
          "Wholesale and retail trade",
          "Transportation and storage",
          "Financial and insurance activities",
          "Real estate activities",
          "Professional, scientific, and technical activities",
          "Administrative and support services",
          "Education",
          "Health and social work",
          "Arts, entertainment, and recreation",
          "Other service activities",
        ],
      },
      {
        type: "callout",
        text: "As of March 2026: if your business operates in any sector listed above — even if you are not VAT-registered — you are legally required to use EFRIS. EFRIS non-compliance penalties are excluded from the current Tax Amnesty Waiver. There is no relief for this. Act now.",
      },
      {
        type: "h2",
        text: "How Does EFRIS Work?",
      },
      {
        type: "para",
        text: "When you make a sale or issue a service invoice, you generate it through the EFRIS system rather than a paper book or generic accounting software. EFRIS validates the transaction and returns a unique verification code. The receipt or invoice is issued to your customer with this code, which they can verify on URA's platform. URA has a real-time record of every transaction.",
      },
      {
        type: "h2",
        text: "What You Need Before Registering",
      },
      {
        type: "ul",
        items: [
          "A valid TIN registered with URA",
          "An active URA portal account with a working password",
          "A registered email address or phone number on your URA account",
          "An internet connection (for e-invoicing) or an Electronic Fiscal Device (EFD) for point-of-sale retail businesses",
        ],
      },
      {
        type: "h2",
        text: "How to Register for EFRIS",
      },
      {
        type: "ol",
        items: [
          "Log into your URA account at www.ura.go.ug using your TIN and password",
          "Enter the One-Time Password (OTP) sent to your registered email or phone number",
          "From the EFRIS homepage, select 'First time registration'",
          "Choose your invoicing method — e-invoicing via the web portal, system integration with your accounting software, or Electronic Fiscal Devices (EFDs) for retail businesses",
          "Add all relevant business locations where transactions will occur",
          "Submit the application for URA review and approval",
          "Once approved, you can begin generating EFRIS-compliant invoices immediately",
        ],
      },
      {
        type: "h2",
        text: "What Happens After Registration?",
      },
      {
        type: "para",
        text: "After EFRIS registration, every receipt or invoice you issue must come through the system. Paper or generic invoices are no longer valid for tax purposes. Your VAT-registered customers can only claim input tax credit on purchases backed by valid EFRIS invoices.",
      },
      {
        type: "h2",
        text: "Penalties for Non-Compliance",
      },
      {
        type: "para",
        text: "EFRIS penalties are handled under a dedicated regime that is separate from other tax penalties. Critically, EFRIS non-compliance penalties are explicitly excluded from the current URA Tax Amnesty Waiver. If your business should be on EFRIS and is not, this must be corrected immediately.",
      },
      {
        type: "h2",
        text: "Get Registered on EFRIS — Mckeever & Associates",
      },
      {
        type: "para",
        text: "EFRIS registration sounds straightforward but commonly runs into portal issues, incorrect setup of business locations, and confusion over which invoicing method is appropriate for your business type. Mckeever & Associates registers your business on EFRIS, trains you or your staff on generating compliant invoices, and assists with accounting software integration where applicable.",
      },
      {
        type: "table",
        headers: ["Service", "Our Fee (Starting From)"],
        rows: [
          ["EFRIS Registration", "UGX 200,000"],
          ["EFRIS per invoice issuance (managed service)", "UGX 100,000 per issuance"],
        ],
      },
      {
        type: "para",
        text: "Contact us on WhatsApp to get your EFRIS registration done correctly and quickly.",
      },
    ],
  },

  // ─── KCCA LICENCES ──────────────────────────────────────────────────────────

  {
    slug: "kcca-trading-licence-kampala-guide",
    title: "KCCA Trading Licence: How to Apply, Renew, and Avoid Fines in Kampala",
    description:
      "Everything Kampala businesses need to know about obtaining and renewing a KCCA trading licence — required documents, the application process, licence duration, and consequences of operating without one.",
    date: "March 2026",
    dateISO: "2026-03-13",
    category: "KCCA Licences",
    readTime: "6 min read",
    keywords: [
      "KCCA trading licence",
      "trading licence Kampala",
      "KCCA licence renewal",
      "KCCA business licence Uganda",
      "how to get trading licence Kampala",
      "KCCA licence application Uganda",
      "Kampala business licence",
    ],
    sections: [
      {
        type: "para",
        text: "If you run a business from a physical location in Kampala, you need a Kampala Capital City Authority (KCCA) trading licence. This is not optional — operating without one can result in fines, closure of your premises, or prosecution. Yet many business owners in Kampala either do not have one, or let theirs lapse without realising the consequences.",
      },
      {
        type: "h2",
        text: "Who Needs a KCCA Trading Licence?",
      },
      {
        type: "para",
        text: "Any business operating from a physical premises within the Kampala Capital City Authority jurisdiction requires a trading licence. This includes:",
      },
      {
        type: "ul",
        items: [
          "Retail shops and supermarkets",
          "Restaurants, cafés, and food vendors",
          "Offices and professional service firms",
          "Salons, clinics, and personal service businesses",
          "Workshops, garages, and manufacturing units",
          "Schools, training centres, and childcare facilities",
        ],
      },
      {
        type: "h2",
        text: "How Long Is a Trading Licence Valid?",
      },
      {
        type: "para",
        text: "A KCCA trading licence is valid for exactly one year from the date it is issued. For example, if your licence is issued on 13 March 2025, it expires on 13 March 2026. Your renewal date is tied to your original issue date — not to a calendar year. Once your licence expires, you are technically operating unlicensed and are immediately exposed to enforcement action.",
      },
      {
        type: "callout",
        text: "Keep a record of the exact date your licence was issued — this is your annual renewal date. KCCA does not always send renewal reminders. The responsibility is entirely yours to track the expiry date and renew before it lapses.",
      },
      {
        type: "h2",
        text: "How Licence Fees Are Calculated",
      },
      {
        type: "para",
        text: "KCCA trading licence fees are not fixed — they are assessed based on the nature of your business, the location and size of your premises, and the business category as graded under the Trade (Licensing) (Grading of Business Areas) Instrument, 2017. A small food stall in Makindye will pay significantly less than a large office in the Central Division. Contact us for guidance on your specific category and expected government fee.",
      },
      {
        type: "h2",
        text: "Documents Required",
      },
      {
        type: "h3",
        text: "For a New Trading Licence Application:",
      },
      {
        type: "ul",
        items: [
          "Certificate of Registration from URSB — either a business name certificate or a certificate of incorporation",
          "Tenancy agreement or proof of occupancy for your business premises",
          "National ID of the business owner or director",
          "Passport-size photographs",
          "Non-nationals must also provide clearance from the Ministry of Trade, Industry and Cooperatives",
        ],
      },
      {
        type: "h3",
        text: "For Annual Renewal:",
      },
      {
        type: "ul",
        items: [
          "Original KCCA trading licence from the previous year",
          "Original KCCA payment receipt from the previous year",
          "Valid National ID",
          "Current tenancy agreement or rent receipt",
        ],
      },
      {
        type: "h2",
        text: "The Application Process Step by Step",
      },
      {
        type: "ol",
        items: [
          "Submit your application at the relevant KCCA Division office — Kawempe, Nakawa, Lubaga, Makindye, or Central Division — or via the KCCA eCitie portal at kcca.go.ug",
          "A KCCA Revenue Officer assesses your business category and determines the applicable government fee",
          "You receive a KCCA Bank Payment Advice Form",
          "Pay the assessed fee at a designated bank",
          "Present your payment receipt at the Division office",
          "Collect your trading licence certificate",
        ],
      },
      {
        type: "h2",
        text: "What Happens If You Operate Without a Licence?",
      },
      {
        type: "para",
        text: "Under the Trade (Licensing) Act, operating without a valid trading licence or making false declarations can result in fines and imprisonment of up to 6 months. KCCA enforcement officers conduct regular inspections, particularly in busy commercial areas. A business found operating without a licence can be closed on the spot.",
      },
      {
        type: "h2",
        text: "Common Mistakes Business Owners Make",
      },
      {
        type: "ul",
        items: [
          "Assuming their URSB registration covers the trading licence — it does not. These are two entirely separate requirements.",
          "Forgetting to track their licence expiry date — your licence expires exactly one year from the date it was issued, KCCA does not always send reminders.",
          "Moving premises without updating their licence — your licence is tied to your registered business address, and a change of location requires a fresh assessment.",
          "Expanding their business activities without applying for a category change — adding food service to a retail shop, for example, requires updating your licence category.",
        ],
      },
      {
        type: "h2",
        text: "Apply or Renew Your KCCA Licence with Mckeever & Associates",
      },
      {
        type: "para",
        text: "Mckeever & Associates handles new KCCA trading licence applications, annual renewals, address changes, and category amendments for businesses across all five Kampala divisions. We manage the paperwork, attend the KCCA division offices on your behalf, and follow up until your licence is in your hands.",
      },
      {
        type: "table",
        headers: ["Service", "Our Fee (Starting From)"],
        rows: [
          ["New KCCA Trading Licence Application", "UGX 150,000"],
          ["Annual Licence Renewal", "UGX 150,000"],
        ],
      },
      {
        type: "para",
        text: "Government fees assessed by KCCA are separate and depend on your business category and location. Contact us on WhatsApp to apply or renew your licence without the hassle.",
      },
    ],
  },

  {
    slug: "beneficial-ownership-declaration-ursb",
    title: "Beneficial Ownership Filing with URSB — What Every Company Director Must Know",
    description:
      "Since 2022, all Ugandan companies must file a Beneficial Ownership declaration (Form 1) with URSB. Here is who qualifies as a beneficial owner, what documents are required, and the penalties for non-compliance.",
    date: "March 2026",
    dateISO: "2026-03-13",
    category: "Company Registration",
    readTime: "6 min read",
    keywords: [
      "beneficial ownership Uganda",
      "URSB Form 1",
      "beneficial ownership declaration Uganda",
      "URSB beneficial ownership filing",
      "Companies Amendment Act 2022 Uganda",
      "beneficial owner disclosure Uganda",
    ],
    sections: [
      {
        type: "para",
        text: "The Companies (Amendment) Act 2022 and the Partnership (Amendment) Act 2022 introduced a mandatory Beneficial Ownership disclosure requirement for all companies and partnerships registered with the Uganda Registration Services Bureau (URSB). This is a legal obligation — not optional — and the penalties for non-compliance are among the steepest in Ugandan company law.",
      },
      {
        type: "h2",
        text: "What Is a Beneficial Owner?",
      },
      {
        type: "para",
        text: "A beneficial owner is a natural person — a real human being — who ultimately owns or controls a company or partnership. This goes beyond the registered shareholders and directors to identify who is actually in charge or who benefits from the business. A beneficial owner is typically someone who:",
      },
      {
        type: "ul",
        items: [
          "Owns or controls more than a specified percentage of shares or voting rights",
          "Has the right to appoint or remove a majority of the board of directors",
          "Exercises significant influence or control over the management of the company",
          "Conducts transactions on behalf of the company or partnership",
        ],
      },
      {
        type: "h2",
        text: "Who Must File?",
      },
      {
        type: "para",
        text: "All companies registered with URSB are required to file a Beneficial Ownership declaration (Form 1). This includes:",
      },
      {
        type: "ul",
        items: [
          "Private limited companies (including single-member companies)",
          "Public limited companies",
          "Companies limited by guarantee (including NGOs, churches, and associations)",
          "Foreign companies operating branches in Uganda",
          "Limited liability partnerships",
        ],
      },
      {
        type: "h2",
        text: "What Must Be Disclosed?",
      },
      {
        type: "para",
        text: "For each beneficial owner, the following information must be disclosed to URSB:",
      },
      {
        type: "ul",
        items: [
          "Full legal name",
          "National Identification Number (NIN) for Ugandan citizens, or passport number for non-citizens",
          "Occupation",
          "Postal address and physical address",
          "Mobile phone number",
          "Email address",
          "Nature and extent of ownership or control over the company",
          "Date on which the person became a beneficial owner",
        ],
      },
      {
        type: "h2",
        text: "Filing Process",
      },
      {
        type: "ol",
        items: [
          "Maintain an internal register of beneficial owners at your company's registered office",
          "Log into the URSB OBRS portal at obrs.ursb.go.ug",
          "Navigate to the Beneficial Ownership section and complete Form 1",
          "Upload supporting identification documents for each beneficial owner",
          "Submit the declaration to URSB",
        ],
      },
      {
        type: "callout",
        text: "New companies must file beneficial ownership information at the time of incorporation. Existing companies that have not yet filed must do so immediately — failure to file blocks you from conducting any other URSB transactions.",
      },
      {
        type: "h2",
        text: "Ongoing Obligations",
      },
      {
        type: "para",
        text: "Beneficial ownership is not a one-off filing. Whenever there is a change in who owns or controls your company, you must notify URSB within 14 days of the change. This includes changes in shareholding, new director appointments with significant control, and changes in the identity of any person exercising significant influence over the business.",
      },
      {
        type: "h2",
        text: "What About Corporate Shareholders?",
      },
      {
        type: "para",
        text: "If one of your shareholders is another company rather than an individual, you must trace through that company to identify the natural persons who ultimately own or control it. The disclosure obligation requires you to look through corporate layers to the real human beings at the top.",
      },
      {
        type: "h2",
        text: "Penalties for Non-Compliance",
      },
      {
        type: "ul",
        items: [
          "UGX 500,000 per day for the company in default",
          "UGX 500,000 per day for every officer of the company in default",
          "Inability to conduct any URSB transactions — including annual return filing, director changes, share transfers, and certification requests — until the declaration is filed",
        ],
      },
      {
        type: "h2",
        text: "File Your Beneficial Ownership Declaration with Mckeever",
      },
      {
        type: "para",
        text: "Beneficial ownership declarations require careful preparation — especially for companies with corporate shareholders, multiple directors, or foreign nationals in the ownership structure. Mckeever & Associates assists companies with preparing and filing Form 1, including complex structures, and sets up systems to ensure you are notified when changes need to be reported.",
      },
      {
        type: "para",
        text: "Beneficial ownership filing is included as standard in our company registration service. For existing companies that still need to file, contact us on WhatsApp and we will get it done promptly.",
      },
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
