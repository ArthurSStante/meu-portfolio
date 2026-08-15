import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

export default function Projetos() {
  return (
    <main className="min-h-screen px-6 py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">Projetos</h1>
        <p className="text-gray-600 mb-10">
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
