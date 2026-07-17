"use client";

import { motion } from "framer-motion";
import { ExternalLink, Folder } from "lucide-react";
import { FaGithub } from "react-icons/fa";

interface ProjectProps {
  title: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  externalUrl?: string;
}

export function ProjectCard({ title, description, techStack, githubUrl, externalUrl }: ProjectProps) {
  return (
    <div className="group relative flex flex-col justify-between h-full bg-[var(--color-structural)] bg-opacity-80 backdrop-blur-sm rounded-xl p-6 md:p-8 border border-gray-800 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_-15px_rgba(139,92,246,0.2)] hover:border-violet-500/30 z-10">
      
      <div>
        <div className="flex justify-between items-center mb-6">
          <Folder className="text-[var(--color-accent)]" size={36} strokeWidth={1.5} />
          <div className="flex gap-4 items-center">
            {githubUrl && (
              <a href={githubUrl} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-[var(--color-accent)] transition-colors">
                <FaGithub size={20} />
              </a>
            )}
            {externalUrl && (
              <a href={externalUrl} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-[var(--color-accent)] transition-colors">
                <ExternalLink size={20} />
              </a>
            )}
          </div>
        </div>
        
        <h3 className="text-xl font-bold font-mono text-gray-200 mb-3 group-hover:text-[var(--color-accent)] transition-colors">
          {githubUrl ? (
            <a href={githubUrl} target="_blank" rel="noopener noreferrer">
              {title}
            </a>
          ) : (
            title
          )}
        </h3>
        
        <p className="text-sm text-gray-400 leading-relaxed mb-6">
          {description}
        </p>
      </div>

      <ul className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-mono text-gray-500 mt-auto">
        {techStack.map((tech, idx) => (
          <li key={idx}>{tech}</li>
        ))}
      </ul>
    </div>
  );
}

const projects: ProjectProps[] = [
  {
    title: "Facial Emotion API",
    description: "is a REST API that helps UX startups measure user reactions by automatically classifying facial emotions from uploaded images.",
    techStack: ["FastAPI", "Python", "PostgreSQL", "TensorFlow", "GitHub Actions", "OpenCV"],
    githubUrl: "https://github.com/moubarak1ezzyani/Facial-Emotion-API.git"
  },
  {
    title: "Hybrid-Analyzer",
    description: "is a fullstack platform that helps media monitoring agencies automate article analysis by chaining zero-shot classification and generative AI synthesis.",
    techStack: ["FastAPI", "Next.js", "Python", "TypeScript", "PostgreSQL", "Hugging Face API", "Google Gemini API", "Docker"],
    githubUrl: "https://github.com/moubarak1ezzyani/Hybrid-AI-Orchestrator-API.git"
  },
  {
    title: "RetentionAI",
    description: "is a fullstack application that helps HR managers mitigate employee turnover by predicting resignation probabilities and automatically generating personalized retention action plans.",
    techStack: ["FastAPI", "Next.js", "Python", "TypeScript", "PostgreSQL", "Scikit-learn", "Hugging Face API", "Docker"],
    githubUrl: "https://github.com/moubarak1ezzyani/Retention-AI-API.git"
  },
  {
    title: "Smart LogiTrack",
    description: "is a predictive logistics platform that helps urban transport startups to improve arrival time visibility by utilizing a distributed ETL pipeline and machine learning to estimate trip durations.",
    techStack: ["Python", "FastAPI", "PySpark", "Airflow", "PostgreSQL", "SQLAlchemy", "Docker"],
    githubUrl: "https://github.com/moubarak1ezzyani/Smart-LogiTrack.git"
  },
  {
    title: "RAG-IT-Support-Assistant",
    description: "is an intelligent RAG assistant that helps IT technicians to quickly resolve incidents and answer FAQs by querying vectorized PDF documentation through a secure API.",
    techStack: ["Python", "FastAPI", "LangChain", "ChromaDB", "PostgreSQL", "MLflow", "Kubernetes", "GitHub Actions"],
    githubUrl: "https://github.com/moubarak1ezzyani/RAG-IT-Support-Assistant.git"
  },
  {
    title: "NLP-Ticket-Classification-MLOps",
    description: "is a batch MLOps pipeline that helps IT support teams to automate ticket routing by classifying customer emails using NLP embeddings and vector search.",
    techStack: ["Python", "Hugging Face", "ChromaDB", "Evidently AI", "Kubernetes", "Prometheus", "Grafana", "GitHub Actions"],
    githubUrl: "https://github.com/moubarak1ezzyani/NLP-Ticket-Classification-MLOps.git"
  },
  {
    title: "HR-Pulse",
    description: "is an end-to-end MLOps pipeline that helps recruiters evaluate market competitiveness by automatically extracting skills from raw job descriptions and predicting salary ranges using NLP.",
    techStack: ["Python", "FastAPI", "Next.js", "Azure AI", "Azure SQL", "Terraform", "Docker", "OpenTelemetry"],
    githubUrl: "https://github.com/moubarak1ezzyani/HR-Pulse-Azure-MLOps-.git"
  },
  {
    title: "Career Pathfinder AI",
    description: "is an AI-powered platform that helps job seekers to prepare for interviews by matching CVs to job descriptions, generating simulated technical questions, and tracking real-time facial emotions.",
    techStack: ["Python", "FastAPI", "Next.js", "PostgreSQL", "Qwen 2.5", "OpenCV", "TensorFlow", "Docker"],
    githubUrl: "https://github.com/moubarak1ezzyani/Career-Pathfinder-AI.git"
  }
];

export default function FeaturedProjects() {
  return (
    <section id="projects" className="py-24 md:py-32 px-4 md:px-8 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold font-mono mb-12 flex items-center">
          Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, idx) => (
            <ProjectCard key={idx} {...project} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
