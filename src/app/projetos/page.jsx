import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import RevealOnScroll from "@/components/RevealOnScroll";

export const metadata = {
  title: "Projetos",
  description:
    "Confira os projetos desenvolvidos por Arthur Stante, incluindo aplicações fullstack com React, Node.js e MongoDB.",
};

export default function Projetos() {
  return (
    <main className="min-h-screen px-6 py-16">
      <div className="max-w-4xl mx-auto">
        <RevealOnScroll>
          <p className="text-center text-sm text-zinc-500 dark:text-zinc-400 mb-2 uppercase tracking-wider">
            Portfólio
          </p>
          <h1 className="text-3xl md:text-4xl font-bold font-heading mb-2 text-center text-zinc-900 dark:text-white">
            Projetos
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400 mb-10 text-center">
            Alguns dos projetos que venho desenvolvendo para praticar e
            aprofundar meus conhecimentos.
          </p>
        </RevealOnScroll>

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <RevealOnScroll key={project.id} className="h-full">
              <ProjectCard project={project} />
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </main>
  );
}
