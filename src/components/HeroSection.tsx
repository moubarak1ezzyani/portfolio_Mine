"use client";

import { motion } from "framer-motion";
import { Download, ChevronRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="about" className="min-h-[80vh] flex flex-col justify-center pb-24 md:pb-32 pt-32 md:pt-40 px-4 md:px-8 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-[var(--color-accent)] font-mono mb-4 text-sm md:text-base">
          Hi, my name is
        </h2>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-sans tracking-tight mb-4">
          Moubarak EZZYANI.
        </h1>
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold font-sans text-gray-400 mb-8 flex items-center">
          Software & AI Engineer<span className="animate-pulse ml-1 text-[var(--color-accent)]">_</span>
        </h1>
        
        <p className="text-base md:text-lg text-gray-400 max-w-2xl mb-10 leading-relaxed">
          Crafting high-performing intelligent systems and clean, scalable code. 
          Turning complex logic into smooth, production-ready products. I bridge the gap 
          between advanced artificial intelligence and robust architecture.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <motion.a
            href="https://github.com/moubarak1ezzyani"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-[var(--color-accent)] text-white rounded-lg font-medium transition-colors hover:bg-violet-600 shadow-[0_0_15px_rgba(139,92,246,0.3)] hover:shadow-[0_0_25px_rgba(139,92,246,0.5)]"
          >
            View My Work <ChevronRight size={18} />
          </motion.a>
          
          <motion.a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center gap-2 px-8 py-3 border border-[var(--color-accent)] text-[var(--color-accent)] rounded-lg font-medium transition-colors hover:bg-[var(--color-accent)] hover:bg-opacity-10"
          >
            Download Resume <Download size={18} />
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
