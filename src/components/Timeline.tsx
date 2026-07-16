"use client";

import { motion } from "framer-motion";

const timelineItems = [
  {
    type: "Degree",
    title: "Bachelor's degree in Software Engineering",
    institution: "Ibn Zohr University (Agadir)",
    date: "Graduated",
  },
  {
    type: "Certification",
    title: "Intensive Bootcamp Certificate in AI Development",
    institution: "Simplon Maghreb",
    date: "Completed",
  },
];

export default function Timeline() {
  return (
    <section id="academic" className="py-24 md:py-32 px-4 md:px-8 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold font-mono mb-12 flex items-center">
          Education
        </h2>

        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-800 before:to-transparent">
          {timelineItems.map((item, idx) => (
            <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-800 bg-[var(--color-structural)] group-hover:border-[var(--color-accent)] group-hover:bg-violet-500/10 text-gray-500 group-hover:text-[var(--color-accent)] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_10px_rgba(0,0,0,0.5)] transition-colors duration-300">
                <span className="w-3 h-3 rounded-full bg-current"></span>
              </div>
              
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-xl bg-[var(--color-structural)] bg-opacity-50 border border-gray-800/50 backdrop-blur-sm group-hover:border-gray-700 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                  <span className="text-[var(--color-accent)] font-mono text-sm">{item.type}</span>
                  <span className="text-gray-500 font-mono text-sm">{item.date}</span>
                </div>
                <h3 className="font-bold text-gray-200 text-lg mb-1">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.institution}</p>
              </div>

            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
