import Link from "next/link";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-2xl text-center">
        <p className="text-blue-600 dark:text-blue-400 font-medium mb-3">
          Olá, eu sou
        </p>
        <h1 className="text-5xl font-bold font-heading mb-4 text-gray-900 dark:text-white">
          Arthur Saltori Stante
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
          Desenvolvedor Front-end
        </p>
        <p className="text-gray-500 dark:text-gray-400 mb-10">
          Construo interfaces web modernas e funcionais, com foco em experiência
          do usuário e boas práticas de desenvolvimento.
        </p>

        <div className="flex items-center justify-center gap-4 mb-10">
          <Link
            href="/projetos"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Ver projetos
          </Link>
          <Link
            href="/contato"
            className="border border-gray-300 dark:border-gray-600 dark:text-white px-6 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            Entrar em contato
          </Link>
        </div>

        <div className="flex items-center justify-center gap-6 text-gray-500 dark:text-gray-400">
          <a
            href="https://github.com/SEU_GITHUB"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-900 dark:hover:text-white"
          >
            <FaGithub size={22} />
          </a>
          <a
            href="https://linkedin.com/in/SEU_LINKEDIN"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-900 dark:hover:text-white"
          >
            <FaLinkedin size={22} />
          </a>
          <a
            href="mailto:seu@email.com"
            className="hover:text-gray-900 dark:hover:text-white"
          >
            <Mail size={22} />
          </a>
        </div>
      </div>
    </main>
  );
}
