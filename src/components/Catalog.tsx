"use client";

import { useMemo, useState } from 'react';
import { categories } from '@/data/categories';
import { projects } from '@/data/projects';
import ProjectCard from './ProjectCard';

export default function Catalog(): JSX.Element {
  const [activeCategoryId, setActiveCategoryId] = useState<string>('cozinhas');

  const visibleProjects = useMemo(
    () => projects.filter((p) => p.categoryId === activeCategoryId),
    [activeCategoryId]
  );

  return (
    <section id="catalogo" className="mx-auto max-w-6xl px-4">
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveCategoryId(cat.id)}
            className={
              'rounded-full border px-4 py-2 text-sm transition-colors ' +
              (activeCategoryId === cat.id
                ? 'border-gray-900 bg-gray-900 text-white'
                : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50')
            }
            aria-pressed={activeCategoryId === cat.id}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
