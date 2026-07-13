export type Testimonial = {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  image: string;
};

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "VP Human Resources",
    company: "PayStream Technologies",
    content: "NexusEdge transformed our hiring velocity. They filled 150+ engineering roles in under 6 months with candidates who not only had the right skills but truly fit our culture. Their transparency and weekly reporting gave us complete confidence.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: 2,
    name: "Rajesh Mehta",
    role: "Chief People Officer",
    company: "MediCare Hospitals",
    content: "When we needed 300+ healthcare professionals across multiple cities, NexusEdge delivered ahead of schedule. Their bulk hiring capabilities and credential verification process were exceptional.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: 3,
    name: "Ananya Krishnan",
    role: "Head of Talent Acquisition",
    company: "Global Manufacturing Corp",
    content: "The executive search for our CDO was handled with utmost discretion and professionalism. NexusEdge presented candidates who were not just qualified but visionary leaders ready to drive transformation.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: 4,
    name: "Vikram Patel",
    role: "Director HR",
    company: "InfoSys Solutions",
    content: "Their campus recruitment program built us a sustainable pipeline of 500+ graduates annually. The employer branding support and structured assessment framework set a new standard for our campus hiring.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: 5,
    name: "Sneha Reddy",
    role: "CEO",
    company: "CloudNine SaaS",
    content: "As a fast-growing SaaS startup, we needed recruiters who understood our pace and technical requirements. NexusEdge's dedicated team became an extension of our HR department.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: 6,
    name: "Arjun Desai",
    role: "Managing Director",
    company: "Capital Finance Group",
    content: "Financial services recruitment requires nuance and compliance awareness. NexusEdge's specialized BFSI practice delivered candidates who understood regulatory frameworks from day one.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80",
  },
];
