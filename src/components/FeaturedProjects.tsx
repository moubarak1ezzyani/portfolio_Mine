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
          {title}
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
    description: "REST API classifying facial emotions for UX startups. Provides fast inference for real-time analysis.",
    techStack: ["FastAPI", "Python", "PostgreSQL", "TensorFlow", "OpenCV"],
  },
  {
    title: "Hybrid-Analyzer",
    description: "Platform automating article analysis with zero-shot classification & Generative AI.",
    techStack: ["Next.js", "FastAPI", "Python", "Hugging Face", "Gemini API"],
  },
  {
    title: "RetentionAI",
    description: "HR app predicting resignation probabilities and generating retention plans.",
    techStack: ["Next.js", "FastAPI", "Scikit-learn", "PostgreSQL"],
  },
  {
    title: "Smart LogiTrack",
    description: "Predictive logistics platform using distributed ETL & ML for trip durations.",
    techStack: ["PySpark", "Airflow", "FastAPI", "PostgreSQL"],
  },
  {
    title: "RAG-IT-Support",
    description: "Intelligent RAG querying vectorized PDFs for IT Support Assistance.",
    techStack: ["LangChain", "ChromaDB", "MLflow", "Kubernetes"],
  },
  {
    title: "Career Pathfinder AI",
    description: "Interview prep platform matching CVs and tracking facial emotions in real-time.",
    techStack: ["Next.js", "Qwen 2.5", "OpenCV", "TensorFlow"],
  },
  {
    title: "HR-Pulse & NLP MLOps",
    description: "End-to-end MLOps pipelines for HR-Pulse & NLP-Ticket-Classification.",
    techStack: ["Azure AI", "Terraform", "Prometheus", "Grafana"],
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
