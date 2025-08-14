import type { Project } from '@/data/projects';

type ProjectCardProps = { project: Project };

export default function ProjectCard({ project }: ProjectCardProps): JSX.Element {
  return (
    <article className="group overflow-hidden rounded-lg border bg-white shadow-sm">
      <div className="aspect-[4/3] w-full overflow-hidden bg-gray-100">
        <img
          src={project.imageUrl}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900">{project.title}</h3>
        <p className="mt-1 text-sm text-gray-600 line-clamp-2">{project.shortDescription}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-700">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
