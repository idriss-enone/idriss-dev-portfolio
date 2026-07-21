import { useMemo, useState } from 'react';
import { ProjectCard } from './ProjectCard';
import { Section } from '@/components/ui/Section';
import { projects } from '@/lib/data';

const ALL = 'Tous';

export function Projects() {
  const categories = useMemo(
    () => [ALL, ...Array.from(new Set(projects.map((p) => p.category)))],
    [],
  );

  const [activeCategory, setActiveCategory] = useState<string>(ALL);

  const filtered =
    activeCategory === ALL
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <Section id="projects" index="03" title="Projets">
      {/* Boutons de filtre */}
      <div
        role="group"
        aria-label="Filtrer les projets par thématique"
        className="mb-8 flex flex-wrap gap-2"
      >
        {categories.map((category) => {
          const isActive = category === activeCategory;

          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveCategory(category)}
              className="rounded-full border px-4 py-1.5 font-mono text-xs transition-colors"
              style={{
                borderColor: isActive ? 'var(--accent-primary)' : 'var(--border)',
                backgroundColor: isActive ? 'var(--accent-primary)' : 'transparent',
                color: isActive ? 'var(--on-cta)' : 'var(--text-secondary)',
              }}
            >
              {category}
            </button>
          );
        })}
      </div>
      {/* Annonce le nombre de résultats aux lecteurs d'écran après un filtrage,
          sans déplacer leur focus ni les interrompre */}
      <p role="status" aria-live="polite" className="sr-only">
        {filtered.length} projet{filtered.length > 1 ? 's' : ''} affiché
        {filtered.length > 1 ? 's' : ''}
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}
