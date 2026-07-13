export type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: string;
  features: string[];
  benefits: string[];
};

export const services: Service[] = [
  {
    slug: "permanent-recruitment",
    title: "Permanent Recruitment",
    shortDescription: "End-to-end hiring for full-time roles across IT, non-IT, mid-level, senior, and leadership positions.",
    description:
      "Our permanent recruitment practice delivers precision-matched talent for roles that define your organization's future. From individual contributors to C-suite executives, we combine deep market intelligence with rigorous assessment to ensure every hire strengthens your team.",
    icon: "Users",
    features: [
      "IT Hiring",
      "Non IT Hiring",
      "Mid Level Hiring",
      "Senior Hiring",
      "Executive Search",
      "Leadership Hiring",
      "CXO Hiring",
      "Confidential Hiring",
      "Talent Mapping",
    ],
    benefits: [
      "Reduced time-to-hire by up to 45%",
      "Pre-vetted candidates aligned to culture",
      "Dedicated account manager throughout",
      "90-day replacement guarantee",
    ],
  },
  {
    slug: "campus-recruitment",
    title: "Campus Recruitment",
    shortDescription: "Build your future workforce through strategic campus partnerships and graduate hiring programs.",
    description:
      "We partner with leading universities and institutions to identify high-potential graduates before they enter the market. Our campus recruitment programs are designed to create sustainable talent pipelines for organizations investing in long-term growth.",
    icon: "GraduationCap",
    features: [
      "Fresh Graduate Hiring",
      "Campus Drives",
      "Placement Partnerships",
      "Internship Hiring",
      "Internship to Hire",
      "Graduate Recruitment",
      "University Collaborations",
    ],
    benefits: [
      "Access to 200+ campus partnerships",
      "Structured assessment frameworks",
      "Employer branding at campus events",
      "Seamless onboarding coordination",
    ],
  },
  {
    slug: "bulk-hiring",
    title: "Bulk Hiring",
    shortDescription: "Scale your workforce rapidly with mass recruitment solutions for sales, operations, and support teams.",
    description:
      "When you need to hire at scale, speed and quality cannot be mutually exclusive. Our bulk hiring engine deploys dedicated recruiter squads, walk-in drive logistics, and AI-assisted screening to fill hundreds of positions within tight timelines.",
    icon: "Layers",
    features: [
      "Sales Hiring",
      "Operations Hiring",
      "Customer Support",
      "Warehouse Hiring",
      "Retail Hiring",
      "Mass Recruitment",
      "Walk in Drives",
      "Rapid Deployment",
    ],
    benefits: [
      "500+ hires per quarter capability",
      "Multi-city deployment",
      "Real-time hiring dashboards",
      "Compliance-ready documentation",
    ],
  },
  {
    slug: "customized-hiring-solutions",
    title: "Customized Hiring Solutions",
    shortDescription: "Tailored recruitment strategies designed around your industry, roles, and organizational goals.",
    description:
      "No two hiring challenges are alike. We architect bespoke recruitment programs that align with your workforce planning, employer brand positioning, and growth trajectory — delivering dedicated recruiters and data-driven insights at every stage.",
    icon: "Settings",
    features: [
      "Industry Specific Recruitment",
      "Role Mapping",
      "JD Creation",
      "Hiring Strategy",
      "Talent Consulting",
      "Dedicated Recruiters",
      "Employer Branding",
      "Hiring Analytics",
    ],
    benefits: [
      "Fully customized hiring playbooks",
      "Quarterly workforce analytics",
      "Employer brand amplification",
      "Flexible engagement models",
    ],
  },
  {
    slug: "pre-employment-support",
    title: "Pre Employment Support",
    shortDescription: "Comprehensive screening, assessment, and verification services before your candidates join.",
    description:
      "Our pre-employment support suite ensures every candidate meets your standards before day one. From resume screening to background verification, we handle the operational heavy lifting so your HR team can focus on strategic priorities.",
    icon: "ClipboardCheck",
    features: [
      "Resume Screening",
      "Shortlisting",
      "Technical Assessment",
      "HR Screening",
      "Interview Scheduling",
      "Interview Coordination",
      "Reference Verification",
      "Background Check Coordination",
      "Offer Rollout",
      "Joining Follow up",
    ],
    benefits: [
      "70% reduction in screening time",
      "Standardized evaluation rubrics",
      "Seamless interview logistics",
      "Verified candidate credentials",
    ],
  },
  {
    slug: "financial-services-recruitment",
    title: "Financial Services Recruitment",
    shortDescription: "Specialized talent acquisition for banking, fintech, insurance, and wealth management sectors.",
    description:
      "Financial services demand precision, compliance awareness, and domain expertise. Our dedicated practice recruits for banking, NBFC, insurance, fintech, and investment firms with recruiters who understand regulatory landscapes and niche skill requirements.",
    icon: "Landmark",
    features: [
      "Banking",
      "Finance",
      "Fintech",
      "Insurance",
      "NBFC",
      "Accounting",
      "Investment Firms",
      "Wealth Management",
    ],
    benefits: [
      "Domain-specialist recruiters",
      "Compliance-aware screening",
      "Pan-India financial talent network",
      "Confidential search capabilities",
    ],
  },
  {
    slug: "contract-staffing",
    title: "Contract Staffing",
    shortDescription: "Flexible workforce solutions including temporary staffing, project teams, and payroll support.",
    description:
      "Adapt to project demands and seasonal peaks without compromising on talent quality. Our contract staffing solutions provide vetted professionals on flexible terms, complete with payroll management and workforce administration.",
    icon: "FileText",
    features: [
      "Temporary Staffing",
      "Payroll Support",
      "Project Staffing",
      "Workforce Management",
    ],
    benefits: [
      "Rapid contractor deployment",
      "Full statutory compliance",
      "Scalable team structures",
      "Transparent billing models",
    ],
  },
  {
    slug: "executive-search",
    title: "Executive Search",
    shortDescription: "Discreet, high-impact leadership hiring for CXO, board-level, and confidential searches.",
    description:
      "Leadership hires shape organizational destiny. Our executive search practice combines global benchmarking, discreet outreach, and rigorous leadership assessment to place transformative leaders who drive measurable business outcomes.",
    icon: "Crown",
    features: [
      "Leadership Hiring",
      "CXO Search",
      "Confidential Search",
      "Board Level Hiring",
    ],
    benefits: [
      "Global leadership network",
      "Psychometric assessments",
      "Board advisory support",
      "Complete confidentiality protocols",
    ],
  },
  {
    slug: "hr-consulting",
    title: "HR Consulting",
    shortDescription: "Strategic HR advisory covering workforce planning, policies, and performance frameworks.",
    description:
      "Beyond recruitment, we partner with organizations to build HR foundations that scale. From workforce planning to compensation benchmarking, our consultants deliver actionable strategies that elevate your people operations.",
    icon: "Briefcase",
    features: [
      "Workforce Planning",
      "HR Policies",
      "Talent Acquisition",
      "Performance Management",
      "Compensation Consulting",
    ],
    benefits: [
      "Data-driven HR strategies",
      "Policy framework development",
      "Compensation benchmarking",
      "Change management support",
    ],
  },
  {
    slug: "corporate-gifting",
    title: "Corporate Gifting",
    shortDescription: "Premium corporate gifting solutions for employees, clients, and special occasions.",
    description:
      "Strengthen relationships and celebrate milestones with curated corporate gifting programs. From welcome kits to executive gift boxes, we deliver premium, branded experiences that reflect your organization's values.",
    icon: "Gift",
    features: [
      "Employee Welcome Kits",
      "Festive Gifts",
      "Client Gifts",
      "Corporate Merchandise",
      "Gift Boxes",
      "Premium Executive Gifts",
      "Custom Branding",
      "Employee Recognition",
      "Bulk Corporate Orders",
    ],
    benefits: [
      "Curated premium collections",
      "Custom branding and packaging",
      "Pan-India delivery logistics",
      "Dedicated gifting consultants",
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
