import { Mail, Phone } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import RevealOnScroll from "@/components/RevealOnScroll";

export const metadata = {
  title: "Contato",
  description:
    "Entre em contato com Arthur Stante através de email, LinkedIn, GitHub ou WhatsApp.",
};

export default function Contato() {
  return (
    <main className="min-h-screen px-6 py-16">
      <div className="max-w-2xl mx-auto text-center">
        <RevealOnScroll>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-2 uppercase tracking-wider">
            Contato
          </p>
          <h1 className="text-3xl md:text-4xl font-bold font-heading mb-4 text-zinc-900 dark:text-white">
            Vamos conversar?
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400 mb-10">
            Estou aberto a oportunidades e sempre disponível para trocar uma
            ideia sobre tecnologia. Escolha o canal que preferir:
          </p>
        </RevealOnScroll>

        <RevealOnScroll>
          <div className="grid sm:grid-cols-2 gap-4">
            <a
              href="mailto:seu@email.com"
              className="flex items-center gap-3 border border-zinc-200 dark:border-zinc-800 rounded-lg p-4 hover:border-cyan-500 dark:hover:border-cyan-400 hover:shadow-md transition-all text-zinc-900 dark:text-white"
            >
              <Mail size={20} className="text-cyan-600 dark:text-cyan-400" />
              <span>arthursaltori@gmail.com</span>
            </a>

            <a
              href="https://wa.me/5516993230603"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 border border-zinc-200 dark:border-zinc-800 rounded-lg p-4 hover:border-cyan-500 dark:hover:border-cyan-400 hover:shadow-md transition-all text-zinc-900 dark:text-white"
            >
              <Phone size={20} className="text-cyan-600 dark:text-cyan-400" />
              <span>WhatsApp</span>
            </a>

            <a
              href="https://www.linkedin.com/in/arthur-saltori-stante-b9b979289/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 border border-zinc-200 dark:border-zinc-800 rounded-lg p-4 hover:border-cyan-500 dark:hover:border-cyan-400 hover:shadow-md transition-all text-zinc-900 dark:text-white"
            >
              <FaLinkedin
                size={20}
                className="text-cyan-600 dark:text-cyan-400"
              />
              <span>LinkedIn</span>
            </a>

            <a
              href="https://github.com/ArthurSStante"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 border border-zinc-200 dark:border-zinc-800 rounded-lg p-4 hover:border-cyan-500 dark:hover:border-cyan-400 hover:shadow-md transition-all text-zinc-900 dark:text-white"
            >
              <FaGithub
                size={20}
                className="text-cyan-600 dark:text-cyan-400"
              />
              <span>GitHub</span>
            </a>
          </div>
        </RevealOnScroll>
      </div>
    </main>
  );
}
