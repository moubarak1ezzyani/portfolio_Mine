"use client";

import { motion } from "framer-motion";

const techCategories = [
  {
    category: "Languages",
    skills: ["Python", "Java", "JavaScript", "TypeScript", "C++", "SQL"],
  },
  {
    category: "AI/ML",
    skills: ["Scikit-Learn", "Pandas", "NumPy", "PyTorch", "TensorFlow", "Hugging Face", "OpenCV", "YOLO"],
  },
  {
    category: "Backend & APIs",
    skills: ["FastAPI", "Java Servlets"],
  },
  {
    category: "Frontend",
    skills: ["React.js", "Next.js", "Tailwind CSS", "JavaFX"],
  },
  {
    category: "Data & Infrastructure",
    skills: ["PostgreSQL", "ChromaDB", "Airflow", "Azure", "Docker", "Kubernetes", "GitHub Actions", "Terraform"],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function TechPills() {
  return (
    <section id="technologies" className="py-24 md:py-32 px-4 md:px-8 max-w-5xl mx-auto">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.h2 variants={itemVariants} className="text-3xl font-bold font-mono mb-12 flex items-center">
          Stack
        </motion.h2>

        <div className="flex flex-col gap-8">
          {techCategories.map((group, idx) => (
            <motion.div key={idx} variants={itemVariants} className="flex flex-col md:flex-row gap-4 md:gap-8 items-start">
              <h3 className="text-gray-300 w-48 shrink-0 font-medium font-sans mt-1">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-3 py-1 text-sm font-mono rounded-md bg-violet-500/10 text-violet-400 border border-violet-500/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
