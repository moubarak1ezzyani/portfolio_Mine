import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="py-12 px-4 md:px-8 mt-20 border-t border-gray-800/50">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        <p className="text-gray-500 text-sm font-mono text-center md:text-left">
          Designed & Built by <span className="text-gray-300">Moubarak EZZYANI</span>
        </p>

        <div className="flex items-center gap-6">
          <a
            href="https://github.com/moubarak1ezzyani"
            target="_blank"
            rel="noreferrer"
            className="text-gray-500 hover:text-[var(--color-accent)] transition-colors duration-300"
            aria-label="GitHub"
          >
            <FaGithub size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/moubarak-ezzyani-00a450247/"
            target="_blank"
            rel="noreferrer"
            className="text-gray-500 hover:text-[var(--color-accent)] transition-colors duration-300"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={20} />
          </a>
          <a
            href="mailto:moubarak.ezzyani@gmail.com"
            className="text-gray-500 hover:text-white transition-colors duration-300 flex items-center gap-2 group"
          >
            <Mail size={20} className="group-hover:text-[var(--color-accent)] transition-colors" />
            <span className="font-mono text-sm relative after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[var(--color-accent)] after:transition-all after:duration-300 group-hover:after:w-full group-hover:drop-shadow-[0_0_8px_rgba(139,92,246,0.8)]">
              moubarak.ezzyani@gmail.com
            </span>
          </a>
        </div>
        
      </div>
    </footer>
  );
}
