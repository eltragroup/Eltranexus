// Client-safe fallback content mirroring the WordPress content model.
// Used when a WordPress CPT isn't populated yet, or during SSR prerender.

export type Solution = {
  slug: string;
  code: string; // e.g. "01"
  name: string; // e.g. "ELTRA Procure"
  category: string;
  tagline: string;
  description: string;
  features: string[];
  industries: string[];
  cta: string;
  accent: "red" | "gold" | "navy";
};

export const SOLUTIONS: Solution[] = [
  {
    slug: "eltra-procure",
    code: "01",
    name: "ELTRA Procure",
    category: "Procurement & Supply Solutions",
    tagline: "Procurement & Supply Solutions",
    description:
      "Delivering reliable business equipment, supplies and procurement solutions through professional sourcing and supply management.",
    features: [
      "ICT Equipment Supply",
      "Office Equipment",
      "Enterprise Supplies",
      "Corporate Procurement",
      "Contract Supply",
      "Equipment Leasing",
    ],
    industries: ["Government", "NGOs", "Education", "Healthcare", "Corporate Organizations"],
    cta: "Request Procurement Support",
    accent: "red",
  },
  {
    slug: "eltra-source",
    code: "02",
    name: "ELTRA Source",
    category: "Strategic Sourcing & Vendor Management",
    tagline: "Strategic Sourcing & Vendor Management",
    description:
      "Connecting organizations with verified local and international suppliers while improving procurement efficiency and reducing sourcing risks.",
    features: [
      "Supplier Discovery",
      "OEM Sourcing",
      "Vendor Verification",
      "Product Research",
      "Price Benchmarking",
      "Import Coordination",
    ],
    industries: ["Corporate Organizations", "Government", "Manufacturers", "Institutions"],
    cta: "Start a Sourcing Engagement",
    accent: "gold",
  },
  {
    slug: "eltra-compute",
    code: "03",
    name: "ELTRA Compute",
    category: "Technology Infrastructure Solutions",
    tagline: "Technology Infrastructure Solutions",
    description:
      "Designing secure, reliable and scalable technology environments that support modern organizations.",
    features: [
      "Servers & Storage",
      "Networking",
      "Cloud Solutions",
      "Cybersecurity",
      "IT Support",
      "Data Centre Solutions",
      "Managed IT Services",
    ],
    industries: [
      "Financial Institutions",
      "Government",
      "Healthcare",
      "Education",
      "Corporate Organizations",
    ],
    cta: "Request IT Consultation",
    accent: "navy",
  },
  {
    slug: "eltra-dev",
    code: "04",
    name: "ELTRA Dev",
    category: "Software Development & Digital Solutions",
    tagline: "Software Development & Digital Solutions",
    description:
      "Building customized software solutions that automate operations and improve business performance.",
    features: [
      "ERP Systems",
      "CRM Platforms",
      "Mobile Applications",
      "Web Applications",
      "Business Automation",
      "API Integrations",
      "Custom Platforms",
    ],
    industries: ["SMEs", "Corporates", "Government", "Startups"],
    cta: "Scope a Software Build",
    accent: "red",
  },
  {
    slug: "eltra-digitize",
    code: "05",
    name: "ELTRA Digitize",
    category: "Digital Transformation & Records Management",
    tagline: "Digital Transformation & Records Management",
    description:
      "Helping organizations transform manual processes into secure digital workflows.",
    features: [
      "Document Digitization",
      "Electronic Records Management",
      "Workflow Automation",
      "Data Capture",
      "Digital Archives",
      "Information Governance",
    ],
    industries: [
      "Government",
      "NGOs",
      "Healthcare",
      "Education",
      "Financial Institutions",
    ],
    cta: "Request a Digitization Assessment",
    accent: "gold",
  },
  {
    slug: "eltra-bidos",
    code: "06",
    name: "ELTRA BidOS",
    category: "Tender Intelligence Platform",
    tagline: "Tender Intelligence Platform",
    description:
      "An intelligent platform helping organizations discover opportunities, manage bids and improve procurement success.",
    features: [
      "Tender Discovery",
      "Tender Alerts",
      "AI Document Review",
      "Compliance Checking",
      "Bid Management",
      "Opportunity Tracking",
      "Analytics Dashboard",
    ],
    industries: ["Suppliers", "Contractors", "Consultants", "Businesses"],
    cta: "Request BidOS Demo",
    accent: "navy",
  },
];

export const INDUSTRIES = [
  "Government",
  "Financial Institutions",
  "Healthcare",
  "Education",
  "NGOs",
  "Corporate Organizations",
  "SMEs & Startups",
  "Manufacturers",
];

export const CONTACT_TRACKS = [
  { id: "procurement", label: "Request Procurement Support", division: "ELTRA Procure" },
  { id: "sourcing", label: "Start a Sourcing Engagement", division: "ELTRA Source" },
  { id: "it", label: "Request IT Consultation", division: "ELTRA Compute" },
  { id: "software", label: "Request Software Development", division: "ELTRA Dev" },
  { id: "digitize", label: "Request Digitization Assessment", division: "ELTRA Digitize" },
  { id: "bidos", label: "Request BidOS Demo", division: "ELTRA BidOS" },
] as const;

export function getSolution(slug: string): Solution | undefined {
  return SOLUTIONS.find((s) => s.slug === slug);
}
