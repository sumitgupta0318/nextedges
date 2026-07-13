export type FAQ = {
  question: string;
  answer: string;
  category: string;
};

export const faqs: FAQ[] = [
  { category: "General", question: "What industries does NexusEdge specialize in?", answer: "We serve 23+ industries including technology, BFSI, healthcare, manufacturing, retail, eCommerce, and emerging sectors like AI, cybersecurity, and SaaS. Our recruiters have deep domain expertise in each vertical." },
  { category: "General", question: "How is NexusEdge different from other recruitment agencies?", answer: "We combine dedicated industry-specialist recruiters, AI-powered screening, transparent real-time dashboards, and a 95% client retention rate. Our approach is consultative — we don't just fill positions, we build long-term talent partnerships." },
  { category: "Hiring", question: "What is your average time-to-hire?", answer: "Our average time-to-hire is 18-25 days for mid-level roles and 45-60 days for executive searches. Bulk hiring projects can deploy 100+ candidates within 30-45 days depending on role complexity and location." },
  { category: "Hiring", question: "Do you offer a replacement guarantee?", answer: "Yes. All permanent placements come with a 90-day replacement guarantee. If a candidate leaves or is terminated within this period, we will provide a replacement at no additional cost." },
  { category: "Hiring", question: "Can you handle confidential or executive searches?", answer: "Absolutely. Our executive search practice specializes in discreet CXO, board-level, and confidential searches with complete confidentiality protocols and global leadership networks." },
  { category: "Pricing", question: "How does your pricing model work?", answer: "We offer flexible engagement models including contingency, retained search, project-based, and dedicated recruiter arrangements. Pricing is customized based on role level, volume, and engagement type. Contact us for a tailored proposal." },
  { category: "Pricing", question: "Is there a minimum engagement requirement?", answer: "We work with organizations of all sizes — from startups hiring their first employee to enterprises filling hundreds of positions. There is no strict minimum; we tailor our engagement to your needs." },
  { category: "Candidates", question: "How can I apply for jobs through NexusEdge?", answer: "Visit our Careers page to browse current openings and apply directly. You can also submit your resume through our contact form, and our team will match you with relevant opportunities." },
  { category: "Candidates", question: "Do you charge candidates any fees?", answer: "Never. NexusEdge's services are entirely free for job seekers. We are compensated by our client organizations, and we are committed to ethical recruitment practices." },
  { category: "Process", question: "What does your hiring process look like?", answer: "Our 11-step process covers requirement gathering, strategy, sourcing, screening, assessment, interview coordination, offer rollout, joining, and post-joining support. You receive full visibility at every stage." },
];
