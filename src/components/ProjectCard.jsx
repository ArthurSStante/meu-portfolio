import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const ProjectCard = ({ project }) => {
  return (
    <div className="h-full flex flex-col border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden hover:border-cyan-500 dark:hover:border-cyan-400 hover:shadow-md transition-all">
      {project.image && (
        <div className="relative w-full aspect-video border-b border-zinc-200 dark:border-zinc-800">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(min-width: 640px) 50vw, 100vw"
            className="object-cover object-top"
          />
        </div>
      )}

      <div className="flex flex-col flex-1 p-6">
        <h3 className="text-xl font-semibold font-heading mb-2 text-zinc-900 dark:text-white">
          {project.title}
        </h3>
        <p className="text-zinc-600 dark:text-zinc-400 mb-4">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 px-2 py-1 rounded text-xs"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 text-sm mt-auto">
          <a
            href={project.repoFront}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-zinc-600 dark:text-zinc-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
          >
            <FaGithub size={16} /> Front-end
          </a>

          {project.repoApi && (
            <a
              href={project.repoApi}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-zinc-600 dark:text-zinc-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
            >
              <FaGithub size={16} /> API
            </a>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-cyan-600 dark:text-cyan-400 hover:underline ml-auto"
            >
              <ExternalLink size={16} /> Ver projeto
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
