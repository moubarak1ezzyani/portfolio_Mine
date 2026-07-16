"use client";

import { motion } from "framer-motion";

export default function Navbar() {
  const links = [
    { name: "About", href: "#about" },
    { name: "Stack", href: "#technologies" },
    { name: "Projects", href: "#projects" },
    { name: "Education", href: "#academic" },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-[var(--color-dominant)] bg-opacity-50 backdrop-blur-md border-b border-gray-800/50"
    >
      <nav className="max-w-5xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        <a href="#about" className="font-mono font-bold text-[var(--color-accent)] text-xl tracking-tighter hover:text-white transition-colors">
          ME.
        </a>
        <ul className="hidden md:flex gap-6 items-center">
          {links.map((link, i) => (
            <li key={i}>
              <a
                href={link.href}
                className="text-sm font-mono text-gray-400 hover:text-[var(--color-accent)] transition-colors"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  );
}
