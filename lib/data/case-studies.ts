export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  industry: string;
  challenge: string;
  solution: string;
  results: string[];
  metrics: { label: string; value: string }[];
  image: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "fintech-scale-up",
    title: "Scaling a FinTech Team from 50 to 200",
    client: "PayStream Technologies",
    industry: "FinTech",
    challenge: "A rapidly growing payments startup needed to triple their engineering and product team within 6 months while maintaining stringent compliance hiring standards.",
    solution: "We deployed a dedicated recruiter squad with fintech domain expertise, implemented AI-powered technical assessments, and ran targeted passive talent campaigns across Bangalore and Mumbai.",
    results: [
      "152 positions filled in 5.5 months",
      "Average time-to-hire reduced from 45 to 18 days",
      "92% offer acceptance rate",
      "Zero compliance-related hiring issues",
    ],
    metrics: [
      { label: "Positions Filled", value: "152" },
      { label: "Time to Hire", value: "18 days" },
      { label: "Acceptance Rate", value: "92%" },
    ],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1800&q=80",
  },
  {
    slug: "healthcare-bulk-hiring",
    title: "Bulk Nursing Staff Deployment",
    client: "MediCare Hospitals Group",
    industry: "Healthcare",
    challenge: "A hospital chain required 300+ nursing and paramedical staff across 8 cities within a 90-day window for new facility launches.",
    solution: "Multi-city walk-in drives, partnerships with nursing colleges, and a centralized assessment center model enabled rapid, quality hiring at scale.",
    results: [
      "312 staff deployed across 8 cities",
      "Completed 18 days ahead of schedule",
      "98% retention after 6 months",
      "Full credential verification for all hires",
    ],
    metrics: [
      { label: "Staff Deployed", value: "312" },
      { label: "Cities", value: "8" },
      { label: "Retention", value: "98%" },
    ],
    image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1800&q=80",
  },
  {
    slug: "executive-search-cxo",
    title: "Confidential CXO Search",
    client: "Global Manufacturing Corp",
    industry: "Manufacturing",
    challenge: "A Fortune 500 manufacturing company needed a discreet search for a new Chief Digital Officer to lead their Industry 4.0 transformation.",
    solution: "Our executive search team conducted a confidential global search with psychometric assessments, board-level references, and structured leadership evaluations.",
    results: [
      "Ideal candidate identified in 62 days",
      "Complete confidentiality maintained",
      "Candidate exceeded first-year KPIs by 140%",
      "Board unanimously approved the hire",
    ],
    metrics: [
      { label: "Search Duration", value: "62 days" },
      { label: "KPI Achievement", value: "140%" },
      { label: "Confidentiality", value: "100%" },
    ],
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1800&q=80",
  },
  {
    slug: "campus-hiring-program",
    title: "Campus to Corporate Pipeline",
    client: "InfoSys Solutions",
    industry: "Technology",
    challenge: "An IT services company wanted to build a sustainable campus hiring program targeting 500 fresh graduates annually from tier-1 and tier-2 colleges.",
    solution: "We designed a year-round campus engagement program with pre-placement talks, hackathons, internship pipelines, and structured graduate onboarding.",
    results: [
      "523 graduates hired in first year",
      "Partnerships with 45 universities",
      "40% reduction in graduate attrition",
      "Employer brand ranking improved by 3 positions",
    ],
    metrics: [
      { label: "Graduates Hired", value: "523" },
      { label: "Universities", value: "45" },
      { label: "Attrition Drop", value: "40%" },
    ],
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1800&q=80",
  },
];

export function getCaseStudyBySlug(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
