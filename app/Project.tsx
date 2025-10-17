'use client';

import React from 'react';
import ProjectShowcase from '@/components/projects/project-showcase';
import projectsData from './data/projects.json';

function Project() {
  const showcaseProjects = projectsData.map((p, idx) => ({
    index: idx,
    title: p.title,
    href: p.liveUrl || p.githubUrl,
    tags: p.tech.split(',').map((t) => t.trim()),
    image: { LIGHT: `/${p.image}` },
  }));

  return (
    <section className="relative py-24 z-10">
      <div className="text-center mb-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground">My Projects</h2>
        <p className="text-sm sm:text-base mt-3 max-w-2xl mx-auto text-muted-foreground">
          A collection of my recent work spanning web applications, ML apps, and tools.
        </p>
      </div>

      <ProjectShowcase projects={showcaseProjects} />
    </section>
  );
}

export default Project;
