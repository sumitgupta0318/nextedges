export type Industry = {
  slug: string;
  name: string;
  description: string;
  icon: string;
  roles: string[];
};

export const industries: Industry[] = [
  { slug: "finance", name: "Finance", description: "Strategic hiring for financial analysts, controllers, and treasury professionals.", icon: "TrendingUp", roles: ["Financial Analyst", "CFO", "Treasury Manager"] },
  { slug: "healthcare", name: "Healthcare", description: "Clinical and non-clinical talent for hospitals, pharma, and health-tech.", icon: "Heart", roles: ["Clinical Research", "Hospital Admin", "Medical Devices"] },
  { slug: "real-estate", name: "Real Estate", description: "Sales, project management, and corporate roles across real estate.", icon: "Building", roles: ["Sales Manager", "Project Lead", "Valuation Analyst"] },
  { slug: "bfsi", name: "BFSI", description: "Banking, financial services, and insurance sector specialists.", icon: "Landmark", roles: ["Relationship Manager", "Underwriter", "Actuary"] },
  { slug: "fintech", name: "FinTech", description: "Product, engineering, and compliance talent for digital finance.", icon: "Smartphone", roles: ["Product Manager", "Blockchain Dev", "Compliance Officer"] },
  { slug: "fmcg", name: "FMCG", description: "Brand, supply chain, and sales talent for consumer goods leaders.", icon: "ShoppingBag", roles: ["Brand Manager", "Supply Chain", "Trade Marketing"] },
  { slug: "ngo", name: "NGO", description: "Mission-driven professionals for non-profits and social enterprises.", icon: "Globe", roles: ["Program Manager", "Fundraising", "Field Operations"] },
  { slug: "edtech", name: "EdTech", description: "Educators, content creators, and tech talent for learning platforms.", icon: "BookOpen", roles: ["Instructional Designer", "EdTech PM", "Content Lead"] },
  { slug: "bpo", name: "BPO", description: "High-volume hiring for customer service and back-office operations.", icon: "Headphones", roles: ["Team Lead", "Quality Analyst", "Operations Manager"] },
  { slug: "nbfc", name: "NBFC", description: "Credit, collections, and risk professionals for non-banking finance.", icon: "Wallet", roles: ["Credit Analyst", "Collections Head", "Risk Manager"] },
  { slug: "insurance", name: "Insurance", description: "Underwriting, claims, and distribution talent for insurers.", icon: "Shield", roles: ["Claims Adjuster", "Underwriter", "Agency Manager"] },
  { slug: "automobile", name: "Automobile", description: "Engineering, sales, and after-sales talent for automotive sector.", icon: "Car", roles: ["Design Engineer", "Dealer Manager", "Service Head"] },
  { slug: "media", name: "Media", description: "Creative, editorial, and digital media professionals.", icon: "Tv", roles: ["Content Writer", "Video Producer", "Media Planner"] },
  { slug: "ecommerce", name: "eCommerce", description: "Operations, category, and growth talent for online retail.", icon: "ShoppingCart", roles: ["Category Manager", "Growth Lead", "Fulfillment Ops"] },
  { slug: "retail", name: "Retail", description: "Store operations, merchandising, and retail leadership hiring.", icon: "Store", roles: ["Store Manager", "Visual Merchandiser", "Area Manager"] },
  { slug: "manufacturing", name: "Manufacturing", description: "Plant operations, quality, and engineering for manufacturing.", icon: "Factory", roles: ["Plant Manager", "Quality Engineer", "Production Head"] },
  { slug: "logistics", name: "Logistics", description: "Supply chain, warehousing, and last-mile delivery talent.", icon: "Truck", roles: ["Fleet Manager", "Warehouse Lead", "Logistics Analyst"] },
  { slug: "telecom", name: "Telecom", description: "Network, sales, and customer experience for telecom operators.", icon: "Radio", roles: ["Network Engineer", "Sales Executive", "NOC Engineer"] },
  { slug: "technology", name: "Technology", description: "Full-stack engineering, DevOps, and product talent.", icon: "Code", roles: ["Software Engineer", "DevOps", "Tech Lead"] },
  { slug: "artificial-intelligence", name: "Artificial Intelligence", description: "ML engineers, data scientists, and AI researchers.", icon: "Brain", roles: ["ML Engineer", "Data Scientist", "AI Researcher"] },
  { slug: "cyber-security", name: "Cyber Security", description: "Security analysts, architects, and compliance specialists.", icon: "Lock", roles: ["Security Analyst", "CISO", "Penetration Tester"] },
  { slug: "cloud-computing", name: "Cloud Computing", description: "Cloud architects, SREs, and platform engineers.", icon: "Cloud", roles: ["Cloud Architect", "SRE", "Platform Engineer"] },
  { slug: "saas", name: "SaaS", description: "Product, customer success, and GTM talent for SaaS companies.", icon: "Layers", roles: ["Customer Success", "Solutions Architect", "RevOps"] },
];
