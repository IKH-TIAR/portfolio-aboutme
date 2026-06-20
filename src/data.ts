import { Project, Experience, SkillCategory } from "./types";

export const profileDetails = {
  name: "Ikhtiar Hossen",
  title: "AI Engineer",
  subtitle: "Intelligent Automation & Multi-Agent Workflows",
  location: "Dhaka, Bangladesh",
  phone: "+8801785565418",
  email: "ikhti407@gmail.com",
  linkedin: "linkedin.com/in/ikh-tiar",
  github: "github.com/IKH-TIAR",
  summary: "AI Engineer focused on building zero-touch intelligent automation. Ships production agentic workflows, RAG pipelines, and LLM systems using Python, Go, LangChain, LangGraph, and N8N. Has cut manual work by over 90% across hiring, content, e-commerce, and lead generation.",
};

export const experiences: Experience[] = [
  {
    id: "exp-1",
    role: "Junior AI Developer",
    company: "Joint Venture AI (JVAI)",
    location: "Dhaka, Bangladesh",
    period: "February 2026 – Present",
    bullets: [
      "Cut content production time from 4 hours to 15 minutes per post by building a 10-node n8n workflow that generates one SEO article daily with zero human input.",
      "Eliminated manual data entry for a hiring pipeline that processes 50+ applicants weekly from Indeed. Extracts structured candidate data and auto-populates ClickUp tasks with custom fields, statuses, and assigned reviewers.",
      "Handles 200+ daily product queries through a WhatsApp e-commerce bot. An LLM agent queries live Odoo inventory via API and returns real-time stock, pricing, and variant details in natural language.",
      "Enriches 500+ prospects monthly with contact metadata through a lead generation scraper, then triggers personalized cold email sequences automatically.",
      "Shipped a CV-based PDF field detection system that identifies signature-required regions in unstructured documents for a production client.",
      "Integrated RAG pipelines using LangChain, Qdrant, and MongoDB Atlas into client applications for document-grounded, context-aware AI responses.",
      "Connected AI agents to third-party platforms via REST APIs and webhooks to automate cross-system data flows."
    ]
  },
  {
    id: "exp-2",
    role: "Trainee AI Developer",
    company: "Joint Venture AI (JVAI)",
    location: "Dhaka, Bangladesh",
    period: "November 2025 – January 2026",
    bullets: [
      "Cut photography costs by 70% by recreating 100+ e-commerce product images daily using advanced prompt engineering, while keeping catalog consistency intact.",
      "Prototyped LLM-based automation features and iterated them into production tools based on direct team feedback."
    ]
  }
];

export const education = {
  institution: "Daffodil International University",
  location: "Dhaka, Bangladesh",
  degree: "BSc in Software Engineering, Major in Data Science",
  period: "2021 – 2025",
  gpa: "3.92 / 4.00"
};

export const projects: Project[] = [
  {
    id: "proj-1",
    title: "E-Commerce Backend",
    description: "Production-ready, highly extennsible REST API built in Go using clean layered architecture and domain-driven design guidelines.",
    bullets: [
      "Built a production-ready REST API in Go with HMAC-SHA256 JWT auth and full product CRUD backed by PostgreSQL.",
      "Applied clean layered architecture: config, infra, repository, domain services, and HTTP delivery fully separated for testability and extensibility.",
      "Implemented Repository pattern with ports/adapters so handlers depend on interfaces, not concrete DB code.",
      "Applied light DDD: entities in domain/, application services in user/ and product/ packages, adapter-backed ports for cross-boundary communication."
    ],
    technologies: ["Go", "PostgreSQL", "sqlx", "JWT", "godotenv"],
    githubUrl: "https://github.com/IKH-TIAR"
  },
  {
    id: "proj-2",
    title: "YouTube Video Chatbot",
    description: "Full-stack Retrieval-Augmented Generation (RAG) platform that indexes transcripts to let users chat directly with video content.",
    bullets: [
      "Built a full-stack RAG application. FastAPI backend fetches YouTube transcripts, generates Gemini embeddings, and stores them in Qdrant. JavaScript frontend provides a conversational UI.",
      "Implemented multi-turn context management via session-aware history injection and context-aware LLM query generation."
    ],
    technologies: ["FastAPI", "LangChain", "Qdrant", "Gemini Embeddings", "JavaScript"],
    githubUrl: "https://github.com/IKH-TIAR"
  }
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    skills: ["Python", "Go", "C", "C++"]
  },
  {
    title: "Frameworks & AI",
    skills: ["FastAPI", "LangChain", "LangGraph", "PyTorch", "Hugging Face"]
  },
  {
    title: "Databases & Vector Stores",
    skills: ["PostgreSQL", "MongoDB Atlas", "Qdrant", "Chroma"]
  },
  {
    title: "Tools & Platforms",
    skills: ["Git", "GitHub", "N8N", "Make"]
  }
];
