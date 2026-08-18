import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

export const metadata = {
  title: "Projetos | Arthur Saltori Stante",
  description:
    "Confira os projetos desenvolvidos por Arthur Saltori Stante, incluindo aplicações fullstack com React, Node.js e MongoDB.",
};

export default function Projetos() {
  return (
    <main className="min-h-screen px-6 py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold font-heading mb-2 text-zinc-900 dark:text-white">
          Projetos
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 mb-10">
          Alguns dos projetos que venho desenvolvendo para praticar e aprofundar
          meus conhecimentos.
        </p>

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </main>
  );
}
