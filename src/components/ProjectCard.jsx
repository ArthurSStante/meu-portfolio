import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const ProjectCard = ({ project }) => {
  return (
    <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
      <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
      <p className="text-gray-600 mb-4">{project.description}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {project.tech.map((tech) => (
          <span
            key={tech}
            className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-4 text-sm">
        <a
          href={project.repoFront}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-gray-600 hover:text-blue-600"
        >
          <FaGithub size={16} /> Front-end
        </a>

        {project.repoApi && (
          <a
            href={project.repoApi}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-gray-600 hover:text-blue-600"
          >
            <FaGithub size={16} /> API
          </a>
        )}

        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-blue-600 hover:underline ml-auto"
          >
            <ExternalLink size={16} /> Ver projeto
          </a>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
