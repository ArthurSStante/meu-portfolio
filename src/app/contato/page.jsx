import { Mail, Phone } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export const metadata = {
  title: "Contato | Arthur Saltori Stante",
  description:
    "Entre em contato com Arthur Saltori Stante através de email, LinkedIn, GitHub ou WhatsApp.",
};

export default function Contato() {
  return (
    <main className="min-h-screen px-6 py-16">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-3xl font-bold font-heading mb-4 text-zinc-900 dark:text-white">
          Vamos conversar?
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 mb-10">
          Estou aberto a oportunidades e sempre disponível para trocar uma ideia
          sobre tecnologia. Escolha o canal que preferir:
        </p>

        <div className="grid sm:grid-cols-2 gap-4">
          <a
            href="mailto:seu@email.com"
            className="flex items-center gap-3 border border-zinc-200 dark:border-zinc-700 rounded-lg p-4 hover:shadow-md transition-shadow dark:text-white"
          >
            <Mail size={20} className="text-blue-600 dark:text-blue-400" />
            <span>seu@email.com</span>
          </a>

          <a
            href="https://wa.me/55SEUNUMERO"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 border border-zinc-200 dark:border-zinc-700 rounded-lg p-4 hover:shadow-md transition-shadow dark:text-white"
          >
            <Phone size={20} className="text-green-600 dark:text-green-400" />
            <span>WhatsApp</span>
          </a>

          <a
            href="https://linkedin.com/in/SEU_LINKEDIN"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 border border-zinc-200 dark:border-zinc-700 rounded-lg p-4 hover:shadow-md transition-shadow dark:text-white"
          >
            <FaLinkedin
              size={20}
              className="text-blue-700 dark:text-blue-400"
            />
            <span>LinkedIn</span>
          </a>

          <a
            href="https://github.com/SEU_GITHUB"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 border border-zinc-200 dark:border-zinc-700 rounded-lg p-4 hover:shadow-md transition-shadow dark:text-white"
          >
            <FaGithub size={20} className="text-zinc-900 dark:text-zinc-300" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </main>
  );
}
