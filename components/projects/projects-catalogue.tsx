"use client";

import { useMemo, useState } from "react";
import { projectCategories, type Project, type ProjectCategory } from "@/types/project";
import { ProjectGrid } from "./project-grid";

type ProjectsCatalogueProps = Readonly<{ projects: readonly Project[] }>;
type ProjectFilter = "All Projects" | ProjectCategory;

export function ProjectsCatalogue({ projects }: ProjectsCatalogueProps) {
  const [filter, setFilter] = useState<ProjectFilter>("All Projects");
  const [query, setQuery] = useState("");
  const [hasInteracted, setHasInteracted] = useState(false);
  const visibleProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = filter === "All Projects" || project.categories.includes(filter);
      const matchesQuery = !normalizedQuery || [project.title, project.shortDescription, project.description, ...project.technologies].some((value) => value.toLowerCase().includes(normalizedQuery));
      return matchesCategory && matchesQuery;
    });
  }, [filter, projects, query]);

  return (
    <section className="projects-catalogue" aria-labelledby="project-grid-heading">

      <div className="catalogue-controls">
        <div className="filter-list" role="group" aria-label="Filter projects by category">
          {(["All Projects", ...projectCategories] as const).map((category) => (
            <button type="button" className={filter === category ? "filter-button is-active" : "filter-button"} onClick={() => { setHasInteracted(true); setFilter(category); }} aria-pressed={filter === category} key={category}>{category}</button>
          ))}
        </div>
        <label className="project-search"><span className="sr-only">Search projects</span><input type="search" value={query} onChange={(event) => { setHasInteracted(true); setQuery(event.target.value); }} placeholder="Search projects..." aria-describedby="project-results-count" /></label>
      </div>
      <h2 className="sr-only" id="project-grid-heading">Project grid</h2>
      <p className="project-results-count" id="project-results-count" aria-live="polite">{visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"} shown</p>
      {visibleProjects.length ? <ProjectGrid projects={visibleProjects} showStatus reveal={!hasInteracted} /> : <div className="empty-projects" role="status"><h3>No projects match those filters.</h3><p>Try clearing the search or choosing another category.</p></div>}
    </section>
  );
}
