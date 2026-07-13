export type Job = {
  id: string;
  title: string;
  department: string;
  location: string;
  experience: string;
  type: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
  posted: string;
};

export const jobs: Job[] = [
  {
    id: "senior-recruiter-it",
    title: "Senior IT Recruiter",
    department: "Recruitment",
    location: "Mumbai",
    experience: "5-8 years",
    type: "Full-time",
    posted: "2026-06-20",
    description: "Join our technology practice as a Senior IT Recruiter and help leading enterprises build world-class engineering teams.",
    requirements: [
      "5+ years of IT recruitment experience",
      "Strong network in technology sector",
      "Experience with full-cycle recruitment",
      "Excellent communication and negotiation skills",
    ],
    responsibilities: [
      "Manage end-to-end recruitment for IT roles",
      "Build and maintain candidate pipelines",
      "Partner with client HR teams on hiring strategy",
      "Conduct technical screening and assessments",
    ],
  },
  {
    id: "campus-coordinator",
    title: "Campus Recruitment Coordinator",
    department: "Campus Recruitment",
    location: "Bangalore",
    experience: "2-4 years",
    type: "Full-time",
    posted: "2026-06-18",
    description: "Drive our campus recruitment programs across South India, building relationships with universities and managing placement drives.",
    requirements: [
      "2+ years in campus recruitment or HR",
      "Strong university network",
      "Event management experience",
      "Willingness to travel extensively",
    ],
    responsibilities: [
      "Plan and execute campus drives",
      "Build university partnerships",
      "Coordinate assessment logistics",
      "Manage graduate onboarding programs",
    ],
  },
  {
    id: "hr-consultant",
    title: "HR Consulting Associate",
    department: "Consulting",
    location: "Delhi NCR",
    experience: "3-5 years",
    type: "Full-time",
    posted: "2026-06-15",
    description: "Support our HR consulting practice with workforce planning, policy development, and compensation benchmarking projects.",
    requirements: [
      "3+ years in HR consulting or HRBP role",
      "Strong analytical and presentation skills",
      "Experience with compensation benchmarking",
      "MBA in HR or related field preferred",
    ],
    responsibilities: [
      "Conduct workforce planning analyses",
      "Develop HR policy frameworks",
      "Support compensation benchmarking projects",
      "Prepare client presentations and reports",
    ],
  },
  {
    id: "business-development",
    title: "Business Development Manager",
    department: "Sales",
    location: "Mumbai",
    experience: "4-7 years",
    type: "Full-time",
    posted: "2026-06-12",
    description: "Drive new business acquisition for NexusEdge's recruitment and staffing services across enterprise accounts.",
    requirements: [
      "4+ years in B2B sales, preferably in staffing/HR",
      "Proven track record of meeting sales targets",
      "Strong enterprise relationship building",
      "Excellent presentation skills",
    ],
    responsibilities: [
      "Identify and pursue new enterprise accounts",
      "Develop proposals and presentations",
      "Build long-term client relationships",
      "Achieve quarterly revenue targets",
    ],
  },
  {
    id: "content-marketing",
    title: "Content Marketing Specialist",
    department: "Marketing",
    location: "Remote",
    experience: "2-4 years",
    type: "Full-time",
    posted: "2026-06-10",
    description: "Create compelling content that positions NexusEdge as a thought leader in recruitment and talent acquisition.",
    requirements: [
      "2+ years in content marketing or journalism",
      "Excellent writing and editing skills",
      "SEO and content strategy experience",
      "Understanding of HR/recruitment industry",
    ],
    responsibilities: [
      "Write blog posts, case studies, and whitepapers",
      "Manage social media content calendar",
      "Optimize content for SEO",
      "Collaborate with design team on visual content",
    ],
  },
  {
    id: "operations-executive",
    title: "Operations Executive",
    department: "Operations",
    location: "Pune",
    experience: "1-3 years",
    type: "Full-time",
    posted: "2026-06-08",
    description: "Support day-to-day operations including interview coordination, documentation, and client reporting.",
    requirements: [
      "1+ years in operations or recruitment coordination",
      "Strong organizational skills",
      "Proficiency in MS Office and ATS tools",
      "Detail-oriented with excellent follow-through",
    ],
    responsibilities: [
      "Coordinate interview schedules",
      "Maintain recruitment documentation",
      "Generate client reports and dashboards",
      "Support bulk hiring logistics",
    ],
  },
];

export const departments = [...new Set(jobs.map((j) => j.department))];
export const locations = [...new Set(jobs.map((j) => j.location))];

export function getJobById(id: string) {
  return jobs.find((j) => j.id === id);
}
