import { ExternalLink } from 'lucide-react';
import { GithubIcon } from '@/components/ui/icons/GithubIcon';
import { Badge } from '@/components/ui/Badge';
import type { Project } from '@/lib/types';

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="corner-bracket border-border bg-surface flex flex-col gap-4 rounded-lg border p-6 transition-transform hover:-translate-y-1">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-mono text-lg font-semibold">
          <a
            href={project.href}
            target="_blank"
            rel="noreferrer"
            className="hover:underline"
          >
            {project.title}
          </a>
        </h3>
        <div className="flex shrink-0 gap-3">
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              aria-label={`Code source de ${project.title} sur GitHub`}
              className="transition-opacity hover:opacity-70"
            >
              <GithubIcon className="h-5 w-5" />
            </a>
          )}
          <a
            href={project.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`Voir ${project.title} en ligne`}
            className="transition-opacity hover:opacity-70"
          >
            <ExternalLink className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </div>
      <p className="text-text-secondary text-sm leading-relaxed">{project.description}</p>

      <ul className="mt-auto flex flex-wrap gap-2" aria-label="Technologies utilisées">
        {project.stack.map((tech) => (
          <li key={tech}>
            <Badge>{tech}</Badge>
          </li>
        ))}
      </ul>
    </article>
  );
}
