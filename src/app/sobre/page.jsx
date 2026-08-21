import { FaReact, FaNodeJs, FaGitAlt } from "react-icons/fa";
import {
  SiJavascript,
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiNextdotjs,
} from "react-icons/si";
import RevealOnScroll from "@/components/RevealOnScroll";
import Timeline from "@/components/Timeline";
import { timeline } from "@/data/timeline";

export const metadata = {
  title: "Sobre",
  description:
    "Conheça a trajetória de Arthur Stante, desenvolvedor front-end, e as tecnologias com as quais trabalha.",
};

const techStack = [
  { icon: FaReact, name: "React", color: "text-[#61DAFB]" },
  { icon: SiJavascript, name: "JavaScript", color: "text-[#F7DF1E]" },
  { icon: FaNodeJs, name: "Node.js", color: "text-[#339933]" },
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
  { icon: FaGitAlt, name: "Git", color: "text-[#F05032]" },
];

export default function Sobre() {
  return (
    <main className="min-h-screen px-6 py-16">
      <div className="max-w-3xl mx-auto">
        <RevealOnScroll>
          <p className="text-center text-sm text-zinc-500 dark:text-zinc-400 mb-2 uppercase tracking-wider">
            Sobre mim
          </p>
          <h1 className="text-3xl md:text-4xl font-bold font-heading mb-10 text-center text-zinc-900 dark:text-white">
            Um pouco da minha história
          </h1>
        </RevealOnScroll>

        <RevealOnScroll>
          <div className="space-y-4 text-zinc-600 dark:text-zinc-400 leading-relaxed mb-16">
            <p>
              Sou técnico de manutenção em equipamentos de informática,
              atualmente atuando no TJSP, mas minha trajetória com tecnologia
              vai além disso: sempre tive interesse genuíno por programação, e
              foi durante minha formação técnica que tive o primeiro contato
              real com desenvolvimento de software.
            </p>
            <p>
              Ao longo do caminho, o dia a dia profissional acabou me afastando
              da prática — algo comum a quem concilia trabalho e estudo. Hoje,
              retomo essa jornada com mais clareza sobre onde quero chegar:
              migrar para uma posição como desenvolvedor front-end, área que me
              motivou desde a formação e que venho revisando e aprofundando de
              forma consistente.
            </p>
            <p>
              Já convivo com tecnologia no meu trabalho atual — resolvendo
              problemas, lidando com equipamentos e usuários — e busco agora
              aplicar essa mesma resolução de problemas na construção de
              software.
            </p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll>
          <h2 className="text-xl font-semibold font-heading mb-8 text-zinc-900 dark:text-white">
            Trajetória
          </h2>
          <Timeline items={timeline} />
        </RevealOnScroll>

        <RevealOnScroll>
          <h2 className="text-xl font-semibold font-heading mt-16 mb-8 text-zinc-900 dark:text-white">
            Tecnologias
          </h2>
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-6">
            {techStack.map((tech) => (
              <div
                key={tech.name}
                className="flex flex-col items-center gap-2 group"
              >
                <tech.icon
                  size={28}
                  className={`${tech.color} group-hover:scale-110 transition-transform`}
                />
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </main>
  );
}
