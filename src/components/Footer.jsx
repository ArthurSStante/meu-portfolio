import Link from "next/link";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-4xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="font-heading font-semibold text-zinc-900 dark:text-white">
            Arthur Stante
          </p>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            Desenvolvido com Next.js e Tailwind CSS
          </p>
        </div>

        <div className="flex items-center gap-6 text-zinc-500 dark:text-zinc-400">
          <a
            href="https://github.com/ArthurSStante"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
          >
            <FaGithub size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/arthur-saltori-stante-b9b979289/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
          >
            <FaLinkedin size={20} />
          </a>
          <a
            href="mailto:arthursaltori@gmail.com"
            className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
          >
            <Mail size={20} />
          </a>
        </div>
      </div>

      <div className="border-t border-zinc-200 dark:border-zinc-800">
        <p className="text-center text-xs text-zinc-400 dark:text-zinc-500 py-4">
          © {year} Arthur Stante. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
