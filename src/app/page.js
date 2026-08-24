import Image from "next/image";
import Link from "next/link";
import { Mail, ExternalLink, ArrowRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import {
  SiReact,
  SiJavascript,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiNextdotjs,
  SiGit,
} from "react-icons/si";
import RevealOnScroll from "@/components/RevealOnScroll";
import { projects } from "@/data/projects";

const techStack = [
  { icon: SiReact, name: "React", color: "text-[#61DAFB]" },
  { icon: SiJavascript, name: "JavaScript", color: "text-[#F7DF1E]" },
  { icon: SiNodedotjs, name: "Node.js", color: "text-[#339933]" },
  {
    icon: SiExpress,
    name: "Express",
    color: "text-zinc-700 dark:text-zinc-300",
  },
  { icon: SiMongodb, name: "MongoDB", color: "text-[#47A248]" },
  { icon: SiTailwindcss, name: "Tailwind", color: "text-[#06B6D4]" },
  {
    icon: SiNextdotjs,
    name: "Next.js",
    color: "text-zinc-900 dark:text-white",
  },
  { icon: SiGit, name: "Git", color: "text-[#F05032]" },
];

export default function Home() {
  return (
    <main className="relative px-6 overflow-hidden">
      {/* Section do texto e imagem */}
      <section className="relative min-h-screen flex items-center justify-center">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 dark:bg-blue-600 rounded-full blur-3xl opacity-20 dark:opacity-10 -z-10"></div>
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-cyan-400 dark:bg-cyan-600 rounded-full blur-3xl opacity-20 dark:opacity-10 -z-10"></div>
        <div className="max-w-4xl w-full grid md:grid-cols-2 gap-10 items-center">
          <div className="text-center md:text-left order-2 md:order-1">
            <span className="inline-flex items-center gap-2 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 text-xs font-medium px-3 py-1 rounded-full mb-4">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              Disponível para oportunidades
            </span>

            <p className="text-blue-600 dark:text-blue-400 font-medium mb-2">
              Olá, eu sou
            </p>
            <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300 bg-clip-text text-transparent">
                Arthur Stante
              </span>
            </h1>
            <p className="text-xl text-zinc-600 dark:text-zinc-300 mb-6">
              Desenvolvedor Front-end em formação
            </p>
            <p className="text-zinc-500 dark:text-zinc-400 mb-8">
              Técnico de TI em transição para desenvolvimento front-end, unindo
              experiência prática com tecnologia à paixão por construir
              interfaces web modernas e funcionais.
            </p>

            <div className="flex items-center justify-center md:justify-start gap-4 mb-8">
              <Link
                href="/projetos"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Ver projetos
              </Link>
              <Link
                href="/contato"
                className="border border-zinc-300 dark:border-zinc-600 dark:text-white px-6 py-3 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors"
              >
                Entrar em contato
              </Link>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-6 text-zinc-500 dark:text-zinc-400">
              <a
                href="https://github.com/ArthurSStante"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                <FaGithub size={22} />
              </a>
              <a
                href="https://www.linkedin.com/in/arthur-saltori-stante-b9b979289/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                <FaLinkedin size={22} />
              </a>
              <a
                href="mailto:arthursaltori@gmail.com"
                className="hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                <Mail size={22} />
              </a>
            </div>
          </div>
          <div className="order-1 md:order-2 flex justify-center">
            <div className="relative w-56 h-56 md:w-72 md:h-72">
              <div className="absolute inset-0 bg-blue-600 rounded-full blur-3xl opacity-20"></div>
              <Image
                src="/foto-perfil.jpg"
                alt="Arthur Stante"
                fill
                className="rounded-full object-cover border-4 border-white dark:border-zinc-800 shadow-xl relative"
                priority
              />
            </div>
          </div>
        </div>
      </section>
      <RevealOnScroll>
        <section className="border-t border-zinc-200 dark:border-zinc-800">
          <div className="max-w-4xl mx-auto px-6 py-12 grid grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-3xl font-bold font-heading text-blue-600 dark:text-blue-400">
                2+
              </p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                Projetos
              </p>
            </div>
            <div>
              <p className="text-3xl font-bold font-heading text-blue-600 dark:text-blue-400">
                8+
              </p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                Tecnologias
              </p>
            </div>
            <div>
              <p className="text-3xl font-bold font-heading text-blue-600 dark:text-blue-400">
                100%
              </p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                Dedicação
              </p>
            </div>
          </div>
        </section>
      </RevealOnScroll>
      <RevealOnScroll>
        <section className="border-t border-zinc-200 dark:border-zinc-800">
          <div className="max-w-4xl mx-auto px-6 py-12">
            <p className="text-center text-sm text-zinc-500 dark:text-zinc-400 mb-8 uppercase tracking-wider">
              Tecnologias que utilizo
            </p>
            <div className="grid grid-cols-4 md:grid-cols-8 gap-8">
              {techStack.map((tech) => (
                <div
                  key={tech.name}
                  className="flex flex-col items-center gap-2 group"
                >
                  <tech.icon
                    size={32}
                    className={`${tech.color} group-hover:scale-110 transition-transform`}
                  />
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </RevealOnScroll>
      <RevealOnScroll>
        <section className="border-t border-zinc-200 dark:border-zinc-800">
          <div className="max-w-4xl mx-auto px-6 py-16">
            <p className="text-center text-sm text-zinc-500 dark:text-zinc-400 mb-8 uppercase tracking-wider">
              Projeto em destaque
            </p>

            <div className="grid md:grid-cols-2 gap-8 items-center border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden hover:border-cyan-500 dark:hover:border-cyan-400 transition-colors">
              <div className="relative h-64 md:h-full min-h-[280px]">
                <Image
                  src={projects[0].image}
                  alt={projects[0].title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-6 md:pr-8">
                <h3 className="text-2xl font-bold font-heading mb-3 text-zinc-900 dark:text-white">
                  {projects[0].title}
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 mb-4">
                  {projects[0].description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {projects[0].tech.map((tech) => (
                    <span
                      key={tech}
                      className="bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 px-2 py-1 rounded text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <a
                    href={projects[0].demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors"
                  >
                    <ExternalLink size={16} /> Ver projeto
                  </a>
                  <Link
                    href="/projetos"
                    className="flex items-center gap-1 text-sm text-zinc-600 dark:text-zinc-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                  >
                    Ver todos <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </RevealOnScroll>
    </main>
  );
}
