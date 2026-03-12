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
  sections: Section[];
}

export const ARTICLES: Article[] = [
  {
    slug: "how-to-register-a-company-in-uganda",
    title: "How to Register a Company in Uganda — The Complete URSB Guide",
    description:
      "A step-by-step guide to incorporating a limited company with URSB, including required documents, costs, timelines, and the annual obligations you must not miss.",
    date: "January 2026",
    dateISO: "2026-01-15",
    category: "Business Registration",
    readTime: "7 min read",
    sections: [
      {
        type: "para",
        text: "Starting a business in Uganda is exciting — but before you open your doors, you need to be properly registered. The Uganda Registration Services Bureau (URSB) is the government body responsible for registering companies, business names, and other legal entities. Getting this right from day one protects you legally, makes you eligible for bank accounts and contracts, and keeps you out of trouble with regulators.",
      },
      {
        type: "h2",
        text: "Business Name vs. Limited Company — What Are You Registering?",
      },
      {
        type: "para",
        text: "Before starting the registration process, decide which structure is right for you. The two most common options for Ugandan entrepreneurs are:",
      },
      {
        type: "ul",
        items: [
          "Business Name (Sole Proprietor or Partnership): Simpler, cheaper, and faster to register. You and the business are legally the same — so your personal assets can be used to settle business debts. Best for small shops, individual traders, and freelancers.",
          "Limited Liability Company: A separate legal entity from you as an individual. Your personal assets are protected. Required for most bank loans, government tenders, and serious investor relationships. More documents required but more credible.",
        ],
      },
      {
        type: "h2",
        text: "Step-by-Step: How to Register a Business Name with URSB",
      },
      {
        type: "ol",
        items: [
          "Go to obrs.ursb.go.ug and create an account",
          "Search for your preferred business name to check availability",
          "Reserve the name (costs UGX 20,000–35,000)",
          "Complete the registration forms with owner/partner details",
          "Pay the registration fee (from UGX 80,000 for no share capital)",
          "Receive your Certificate of Registration — typically within 3–5 working days",
        ],
      },
      {
        type: "h2",
        text: "Step-by-Step: How to Register a Limited Company",
      },
      {
        type: "ol",
        items: [
          "Reserve your company name on the URSB online portal",
          "Prepare a Memorandum & Articles of Association",
          "Complete Form 7 (Director consents) and Form 8 (registered office)",
          "Prepare a Board Resolution with initial director details",
          "Pay stamp duty and registration fees",
          "Submit all documents via the online portal",
          "Receive your Certificate of Incorporation — typically 5–10 working days",
        ],
      },
      {
        type: "callout",
        text: "Important: The URSB Online Business Registration System (OBRS) can experience outages and delays. If you encounter errors or slow processing, submit a support ticket at supportdesk.ursb.go.ug rather than re-submitting — duplicate submissions create complications.",
      },
      {
        type: "h2",
        text: "Annual Obligations — The Part Most Business Owners Miss",
      },
      {
        type: "para",
        text: "Registration is not a one-time event. Once registered, you must file Annual Returns with URSB every year within 42 days of your Annual General Meeting (AGM). Failing to do so attracts a UGX 500,000 penalty per year — and after 5 consecutive years of non-filing, URSB can strike your company off the register entirely.",
      },
      {
        type: "para",
        text: "In 2023 alone, URSB struck off 297,697 companies for failing to file annual returns. In February 2025, a further 10,001 companies were permanently deregistered. Operating a struck-off company carries a fine of UGX 4 million per day — a figure that can destroy a small business overnight.",
      },
      {
        type: "h2",
        text: "Beneficial Ownership — A New Requirement Many Have Missed",
      },
      {
        type: "para",
        text: "Since 2022, URSB requires all companies to file a Beneficial Ownership declaration (Form 1), disclosing who ultimately owns and controls the company. This is a legal requirement, not optional. If your company has not yet filed this, it should be done as soon as possible.",
      },
      {
        type: "h2",
        text: "How Much Does It Cost?",
      },
      {
        type: "table",
        headers: ["Service", "Approximate Cost"],
        rows: [
          ["Business name search & reservation", "UGX 20,000 – 35,000"],
          ["Business name registration", "From UGX 80,000"],
          ["Company registration (no share capital)", "UGX 80,000 + stamp duty"],
          ["Annual return filing", "UGX 30,000 – 60,000"],
          ["Late annual return penalty", "UGX 500,000 per year missed"],
          ["Reinstatement after being struck off", "Significantly higher — avoid this"],
        ],
      },
      {
        type: "h2",
        text: "Need Help? Let Professionals Handle It",
      },
      {
        type: "para",
        text: "The URSB online system has improved, but it can still be frustrating — especially for first-time registrants. Mckeever & Associates handles the entire process for you, from name search to receiving your certificate, and sets up annual return reminders so you never get caught out. Contact us on WhatsApp for a free consultation.",
      },
    ],
  },

  {
    slug: "ura-tax-returns-guide-for-small-businesses",
    title: "URA Tax Returns: What Every Small Business Owner in Uganda Must Know",
    description:
      "Which URA taxes apply to your business, when to file, penalties for late filing, and how to avoid the most common tax mistakes Ugandan SMEs make.",
    date: "December 2025",
    dateISO: "2025-12-10",
    category: "URA Tax & Compliance",
    readTime: "8 min read",
    sections: [
      {
        type: "para",
        text: "Many Ugandan business owners register with URSB, open a business account, and start operating — then think about taxes only when URA comes knocking. By then, late filing penalties and unpaid interest have often turned a manageable tax bill into a serious problem. Understanding your obligations from the start saves money and stress.",
      },
      {
        type: "h2",
        text: "Your First Step: Get a TIN",
      },
      {
        type: "para",
        text: "Every business in Uganda must be registered with the Uganda Revenue Authority (URA) and have a Tax Identification Number (TIN). This is separate from your URSB registration. Without a TIN, you cannot legally operate, open a business bank account, bid on government contracts, or register for other tax types like VAT.",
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
          "Income Tax (Presumptive Tax for small businesses with turnover UGX 10–50 million): A simplified flat tax based on your location, business type and size. Quarterly filing via URA e-filing system.",
          "VAT (Value Added Tax): Applies once your turnover exceeds UGX 150 million per year. You collect 18% VAT on sales and remit it to URA monthly by the 15th of the following month.",
          "PAYE (Pay As You Earn): Required if you have employees. Deducted from employee salaries monthly and paid to URA by the 15th of the following month.",
          "Withholding Tax: Deducted at source on certain payments (rent, professional fees, etc.). Due to URA by the 15th of the following month.",
          "Rental Income Tax: If your business receives rental income, this must be declared and tax paid annually.",
        ],
      },
      {
        type: "h2",
        text: "Filing Deadlines You Must Not Miss",
      },
      {
        type: "table",
        headers: ["Tax Type", "Filing Deadline"],
        rows: [
          ["VAT returns", "15th of the following month"],
          ["PAYE returns", "15th of the following month"],
          ["Withholding Tax", "15th of the following month"],
          ["Income Tax (provisional return)", "6th month of accounting year"],
          ["Income Tax (final return)", "6th month after end of accounting year"],
          ["Presumptive Tax", "Monthly or quarterly"],
        ],
      },
      {
        type: "h2",
        text: "What Happens When You Don't File?",
      },
      {
        type: "para",
        text: "URA is increasingly aggressive about enforcement. Its data analytics systems now flag even small discrepancies automatically, triggering queries. Non-compliance can lead to:",
      },
      {
        type: "ul",
        items: [
          "Late filing penalties that accumulate automatically from the due date",
          "Interest on unpaid principal tax",
          "Agency notices — URA can instruct your bank to freeze your account or direct payments to URA",
          "Asset seizures in cases of persistent non-payment",
          "Prosecution for serious cases of tax evasion",
        ],
      },
      {
        type: "callout",
        text: "There is currently an active URA Tax Amnesty Waiver (deadline June 30, 2026). If your business has outstanding tax arrears from before June 30, 2024, you can pay just the principal tax and have 100% of interest and penalties waived. This is one of the best opportunities for businesses struggling with old debt. See our separate article for full details.",
      },
      {
        type: "h2",
        text: "EFRIS — The System Many Businesses Are Missing",
      },
      {
        type: "para",
        text: "URA's Electronic Fiscal Receipting and Invoicing System (EFRIS) is now mandatory for VAT-registered taxpayers. All receipts and invoices must be generated through the EFRIS system. Non-compliance penalties are specifically excluded from the amnesty waiver — meaning there is no shortcut. If your business is VAT-registered and not yet on EFRIS, this must be fixed urgently.",
      },
      {
        type: "h2",
        text: "Practical Tips to Stay Compliant",
      },
      {
        type: "ol",
        items: [
          "File even if you have nothing to pay — nil returns still need to be submitted on time",
          "Keep accurate monthly records of sales, expenses, and payroll",
          "Log into your URA account at ura.go.ug regularly to check your tax ledger",
          "Respond to any URA query promptly — ignoring it escalates the problem",
          "Use a professional for your first year of filing to understand the process",
        ],
      },
      {
        type: "h2",
        text: "How Mckeever & Associates Can Help",
      },
      {
        type: "para",
        text: "We handle URA TIN registration, all return types (VAT, PAYE, income tax, withholding tax, rental income), and work to clear outstanding tax liabilities. If you have existing arrears, we can assess your situation and help you take advantage of the current amnesty waiver. Reach out on WhatsApp for a free initial assessment.",
      },
    ],
  },

  {
    slug: "kcca-trading-licence-kampala-guide",
    title: "KCCA Trading Licence: How to Apply, Renew, and Avoid Fines in Kampala",
    description:
      "Everything Kampala businesses need to know about obtaining, renewing and managing a KCCA trading licence — including required documents, fees, and what happens if you operate without one.",
    date: "November 2025",
    dateISO: "2025-11-20",
    category: "KCCA Licences",
    readTime: "6 min read",
    sections: [
      {
        type: "para",
        text: "If you run a business from a physical location in Kampala, you need a Kampala Capital City Authority (KCCA) trading licence. This is not optional — operating without one can result in fines, closure of your premises, or even prosecution. Yet many business owners in Kampala either don't have one, or let theirs lapse without realising the consequences.",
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
        text: "How Licence Fees Are Calculated",
      },
      {
        type: "para",
        text: "KCCA trading licence fees are not fixed — they are assessed based on several factors: the nature of your business, the location and size of your premises, and the business category as graded by the 2017 Grading Instrument. A small food stall in Makindye will pay significantly less than a large office in the Central Division. The best way to know your specific fee is to contact us or visit your nearest KCCA Division office.",
      },
      {
        type: "h2",
        text: "Documents You'll Need",
      },
      {
        type: "h3",
        text: "For a New Business Licence Application:",
      },
      {
        type: "ul",
        items: [
          "Certificate of Registration (from URSB) — either a business name certificate or a certificate of incorporation",
          "Tenancy agreement or proof of occupancy for your business premises",
          "National ID of the business owner or director",
          "Passport photos",
          "Non-nationals also require clearance from the Ministry of Trade, Industry and Cooperatives",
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
          "Submit your application at the relevant KCCA Division office (Kawempe, Nakawa, Lubaga, Makindye, or Central) — or via the KCCA eCitie portal at kcca.go.ug",
          "A KCCA Revenue Officer assesses your business and determines the applicable fee",
          "You receive a KCCA Bank Payment Advice Form",
          "Pay the assessed fee at a designated bank",
          "Present your payment receipt at the Division office to collect your trading licence certificate",
        ],
      },
      {
        type: "callout",
        text: "Trading licences run on a calendar year — January 1 to December 31. You should renew at the start of each year. Delaying renewal means you are technically operating unlicensed, which exposes you to enforcement action.",
      },
      {
        type: "h2",
        text: "What Happens If You Operate Without a Licence?",
      },
      {
        type: "para",
        text: "Under the Trade (Licensing) Act, operating a business without a valid trading licence or making false declarations can result in fines and imprisonment of up to 6 months. KCCA enforcement officers conduct regular inspections, particularly in busy commercial areas. A business found operating without a licence can be closed on the spot.",
      },
      {
        type: "h2",
        text: "Common Mistakes Business Owners Make",
      },
      {
        type: "ul",
        items: [
          "Assuming their URSB registration covers the trading licence — it doesn't. These are two separate requirements.",
          "Forgetting to renew at the start of the year because KCCA doesn't always send reminders.",
          "Moving premises and not updating their licence details — your licence is tied to your registered address.",
          "Expanding their business category (e.g., adding food service to a shop) without applying for a category change.",
        ],
      },
      {
        type: "h2",
        text: "How We Can Help",
      },
      {
        type: "para",
        text: "Mckeever & Associates handles new KCCA trading licence applications, annual renewals, and category changes for businesses in Kampala. We manage the paperwork and follow-up so you can focus on your business. Contact us on WhatsApp to get started.",
      },
    ],
  },

  {
    slug: "business-name-vs-company-registration-uganda",
    title: "Business Name vs. Company Registration in Uganda — Which Is Right for You?",
    description:
      "The key differences between registering a business name and incorporating a limited company with URSB — and how to decide which structure fits your situation.",
    date: "October 2025",
    dateISO: "2025-10-05",
    category: "Business Registration",
    readTime: "6 min read",
    sections: [
      {
        type: "para",
        text: "One of the most common questions we hear from entrepreneurs is: 'Should I register a business name or a limited company?' The answer depends on your goals, your risk appetite, and how you plan to grow. Both are valid — but they have very different legal, financial, and practical implications.",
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
          "Cheaper and faster to register (from UGX 250,000 with Mckeever & Associates)",
          "Simpler administration and fewer ongoing obligations",
          "You personally own all profits — and all debts",
          "If the business can't pay its debts, your personal assets (savings, property) can be used to settle them",
          "Can be hard to open certain bank accounts or win large contracts",
        ],
      },
      {
        type: "h2",
        text: "What Is a Limited Liability Company?",
      },
      {
        type: "para",
        text: "A limited liability company (Ltd or (U) Ltd) is a separate legal entity from you as a director or shareholder. It can enter contracts, own property, sue and be sued — in its own name. Your personal liability is limited to the amount you invested.",
      },
      {
        type: "ul",
        items: [
          "Your personal assets are protected if the business fails",
          "More credible with banks, investors, and large clients",
          "Required for most government tenders and formal procurement processes",
          "Can have multiple shareholders — easier to bring in partners or investors",
          "Costs more to register (UGX 700,000 with Mckeever & Associates) and has more ongoing obligations",
          "Must file annual returns with URSB every year",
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
          ["Personal liability for business debts", "Yes (unlimited)", "No (limited to investment)"],
          ["Registration cost (approx.)", "From UGX 250,000", "From UGX 700,000"],
          ["Annual filing with URSB", "No", "Yes — required"],
          ["Can have multiple shareholders", "Partnership only", "Yes"],
          ["Credibility for tenders & loans", "Lower", "Higher"],
          ["Complexity of administration", "Low", "Medium"],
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
          "You have low start-up capital and want to test the business before investing more",
          "Your clients are mostly individuals and don't require formal company documentation",
          "Your business risk is low — you don't carry large debts or liabilities",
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
          "You are entering a partnership and want clear ownership protection",
          "Your business carries financial risk — construction, imports/exports, large-scale retail",
          "You want your business to outlive you and be transferable",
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
        text: "A partnership is similar to a business name registration but involves two or more people. Each partner is jointly and severally liable for all business debts — meaning any one partner can be pursued personally for the full amount owed. For serious business partnerships, a limited company (with a shareholders' agreement) provides much stronger protection.",
      },
      {
        type: "h2",
        text: "Ready to Register?",
      },
      {
        type: "para",
        text: "Mckeever & Associates registers both business names and limited companies. We guide you through the decision, handle all the paperwork, and follow up until you have your certificate in hand. Reach out on WhatsApp and tell us about your business — we'll advise on the right structure for you.",
      },
    ],
  },

  {
    slug: "ura-tax-amnesty-2026-clear-your-arrears",
    title: "URA Tax Amnesty 2026: How to Clear Your Tax Arrears Before the Deadline",
    description:
      "Uganda's active URA tax waiver lets businesses pay only their principal tax and wipe 100% of penalties and interest. The deadline is June 30, 2026. Here's how to use it.",
    date: "February 2026",
    dateISO: "2026-02-01",
    category: "URA Tax & Compliance",
    readTime: "5 min read",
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
        text: "This is a real, active programme — not a rumour. Over 1,500 businesses have already used the 2023–2024 version to settle 3 trillion UGX in arrears. The current window runs until June 30, 2026.",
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
          ["100% of principal tax by June 30, 2026", "100% of interest and penalties"],
          ["50% of principal tax", "50% of interest and penalties (pro-rata)"],
        ],
      },
      {
        type: "para",
        text: "The waiver is automatic — you don't need to apply for it separately. Once you pay the qualifying principal tax, the interest and penalties are automatically cancelled. URA also waives any interest that accrued between July 1, 2024 and June 30, 2026 on the qualifying principal balance.",
      },
      {
        type: "h2",
        text: "What If You Can't Pay All at Once?",
      },
      {
        type: "para",
        text: "URA offers installment plans for businesses that cannot settle the full amount in one payment. Small liabilities can be spread over 2 installments; larger amounts may qualify for more. Contact URA on 0800217000 (toll-free) or WhatsApp 0772140000 to arrange a payment plan before the deadline.",
      },
      {
        type: "h2",
        text: "Steps to Take Before June 30, 2026",
      },
      {
        type: "ol",
        items: [
          "Log into your URA account at ura.go.ug using your TIN and password",
          "Check your tax ledger to see outstanding principal balances",
          "Contact URA to reconcile your account if figures look incorrect — do this before paying",
          "Pay the principal tax (full or partial) through URA's payment system",
          "Keep your payment receipts — the waiver is automatic but confirmation from URA is advisable",
        ],
      },
      {
        type: "callout",
        text: "Do not pay without checking your ledger first. Some tax debts may be disputed or incorrectly assessed. Reconcile with URA before paying to ensure you're not overpaying.",
      },
      {
        type: "h2",
        text: "How Mckeever & Associates Can Help",
      },
      {
        type: "para",
        text: "Many businesses have more accumulated debt than they realise — and some have less, due to incorrect URA assessments. We review your URA account, identify qualifying arrears, correct any errors in your returns, and help you pay what's genuinely owed before the deadline. This is time-sensitive. Contact us on WhatsApp to get your situation assessed quickly.",
      },
    ],
  },

  {
    slug: "ursb-annual-returns-avoid-deregistration",
    title: "5 Mistakes That Get Your Company Struck Off the URSB Register",
    description:
      "URSB struck off nearly 300,000 companies in 2023 alone. Learn the five most common mistakes that lead to deregistration — and the heavy penalties that follow.",
    date: "March 2026",
    dateISO: "2026-03-01",
    category: "Business Registration",
    readTime: "6 min read",
    sections: [
      {
        type: "para",
        text: "In 2023, Uganda Registration Services Bureau (URSB) struck off 297,697 companies from the register for failing to file annual returns. In February 2025, a further 10,001 companies were permanently deregistered. These are not rogue businesses or fraudulent operators — many are legitimate small enterprises that simply didn't know what was required. Here are the five most common mistakes that lead to deregistration.",
      },
      {
        type: "h2",
        text: "Mistake 1: Not Filing Annual Returns Because 'No One Told Us'",
      },
      {
        type: "para",
        text: "Unlike URA, which sends regular statements and notices, URSB is largely passive. If you don't file, don't expect a warning letter. Many business owners assume that because URSB hasn't contacted them, everything is fine. It isn't.",
      },
      {
        type: "para",
        text: "Annual Returns must be filed within 42 days of your company's Annual General Meeting (AGM) every year. The penalty for not filing is UGX 500,000 per year. After 5 consecutive years of non-filing, URSB can initiate a strike-off.",
      },
      {
        type: "h2",
        text: "Mistake 2: Assuming a Dormant Company Doesn't Need to File",
      },
      {
        type: "para",
        text: "A common misconception: 'We haven't been trading, so we don't need to file anything.' This is wrong. A dormant company — one that has not traded or generated income — still has a legal obligation to file annual returns with URSB. Dormancy does not suspend your compliance obligations.",
      },
      {
        type: "callout",
        text: "If you have a dormant company you no longer use, the cleanest solution is to formally dissolve it through URSB rather than leaving it to accumulate penalties. We can assist with voluntary dissolution.",
      },
      {
        type: "h2",
        text: "Mistake 3: Not Updating Company Records After Changes",
      },
      {
        type: "para",
        text: "Changing your company address? Adding a new director? Changing the company name? All of these must be formally updated with URSB — they don't update automatically. Operating with outdated records creates legal vulnerabilities, especially in shareholder disputes and when trying to access credit or win tenders.",
      },
      {
        type: "para",
        text: "URSB has seen a significant rise in fraud related to unauthorised changes — fake director appointments, forged share transfers, and unauthorised data updates. Keeping your company records current and monitoring them protects you against these risks.",
      },
      {
        type: "h2",
        text: "Mistake 4: Missing the Beneficial Ownership Declaration",
      },
      {
        type: "para",
        text: "Since 2022, every registered company must file a Beneficial Ownership declaration (Form 1), identifying who ultimately owns and controls the company. This is a legal requirement under the Companies Act. Many existing companies have not yet filed this, creating a compliance gap that URSB is increasingly enforcing.",
      },
      {
        type: "h2",
        text: "Mistake 5: Waiting Too Long to Reinstate After Being Struck Off",
      },
      {
        type: "para",
        text: "If your company has already been struck off, there is a window to apply for reinstatement. But many business owners only discover the problem during a tender application or bank loan — often months or years after the strike-off. The consequences of operating a struck-off company are severe:",
      },
      {
        type: "ul",
        items: [
          "UGX 4 million per day fine for operating a struck-off company",
          "All contracts entered into by a struck-off company may be void",
          "Bank accounts and assets can be frozen",
          "If not reinstated within the prescribed period, the company is permanently deregistered and the name becomes available to anyone",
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
          "Check the status shown — 'Active', 'Struck Off', or 'Deregistered'",
          "If struck off, contact a professional immediately to begin the reinstatement process",
        ],
      },
      {
        type: "h2",
        text: "Prevention Is Far Cheaper Than the Fix",
      },
      {
        type: "para",
        text: "Filing annual returns on time costs a fraction of what reinstatement or legal disputes cost. Mckeever & Associates offers annual return filing services and can set up reminders so you never miss a deadline. If your company has already been struck off, we can guide you through the reinstatement process. Contact us on WhatsApp to get started.",
      },
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
