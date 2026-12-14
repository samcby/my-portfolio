"use client";

import { useDeferredValue, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRightIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import ProjectCard from "./ProjectCard";
import PROJECT_DATA from "@/data/projectData";

const tagOptions = [...new Set(PROJECT_DATA.flatMap((project) => project.tag))];
const featuredCount = PROJECT_DATA.filter((project) => project.featured).length;

const tagLabels = {
  "IC DESIGN": "IC Design",
  "COMPUTER ARCHITECTURE": "Computer Architecture",
  "MACHINE LEARNING": "Machine Learning",
  "HARDWARE ACC": "Hardware Acceleration",
  EMBEDDED: "Embedded",
};

export default function ProjectsSection({ compact = false }) {
  const [tag, setTag] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState(compact ? "featured" : "newest");
  const deferredSearchTerm = useDeferredValue(searchTerm);

  const filteredProjects = useMemo(() => {
    const normalizedSearch = deferredSearchTerm.trim().toLowerCase();

    const projects = PROJECT_DATA.filter((project) => {
      const matchesTag = tag === "All" || project.tag.includes(tag);
      const haystack = [
        project.title, project.description, project.year, project.period,
        ...project.stack, ...project.tag, ...project.tag.map((item) => tagLabels[item]),
      ]
        .join(" ")
        .toLowerCase();
      const matchesSearch = normalizedSearch === "" || haystack.includes(normalizedSearch);

      return matchesTag && matchesSearch;
    });

    projects.sort((a, b) => {
      if (sortBy === "alphabetical") {
        return a.title.localeCompare(b.title);
      }

      if (sortBy === "featured" && a.featured !== b.featured) {
        return Number(b.featured) - Number(a.featured);
      }

      const ongoingDiff = Number(Boolean(b.ongoing)) - Number(Boolean(a.ongoing));
      if (ongoingDiff !== 0) return ongoingDiff;

      if (a.ongoing && b.ongoing) {
        const startDateDiff = (b.startDate || "").localeCompare(a.startDate || "");
        if (startDateDiff !== 0) return startDateDiff;
      }

      const yearDiff = (b.year || 0) - (a.year || 0);
      return yearDiff !== 0 ? yearDiff : (a.id || 0) - (b.id || 0);
    });

    if (compact) {
      const featuredProjects = projects.filter((project) => project.featured);
      return (featuredProjects.length > 0 ? featuredProjects : projects).slice(0, 3);
    }

    return projects;
  }, [compact, deferredSearchTerm, sortBy, tag]);

  function reset() {
    setSearchTerm("");
    setTag("All");
  }

  const categorySelect = (
    <select
      aria-label="Filter projects by focus area"
      value={tag}
      onChange={(event) => setTag(event.target.value)}
      className={compact
        ? "field w-auto max-w-full py-2 pl-3 text-sm"
        : "field min-w-0 flex-1 px-2 text-sm sm:hidden"}
    >
      {tagOptions.map((item) => (
        <option key={item} value={item}>
          {item === "All" ? "All areas" : tagLabels[item] || item}
        </option>
      ))}
    </select>
  );

  return (
    <section id="projects" className={compact ? "pb-14 pt-12 lg:pb-20 lg:pt-14" : ""}>
      {compact ? (
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
          <h2 className="section-title">
            {filteredProjects.some((project) => !project.featured) ? "Projects" : "Featured Projects"}
          </h2>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            {categorySelect}
            <Link className="text-link text-sm" href="/projects">
              View all {PROJECT_DATA.length} projects <ArrowRightIcon className="size-4" strokeWidth={2} />
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h1 className="page-heading">My Projects</h1>
            <p className="muted text-sm tabular-nums sm:text-base">
              {PROJECT_DATA.length} projects &middot; {featuredCount} featured &middot; {tagOptions.length - 1} focus areas
            </p>
          </div>
          <div className="mb-5 mt-6 flex flex-wrap gap-3 sm:mt-8">
            <div className="relative w-full sm:flex-1">
              <label htmlFor="project-search" className="sr-only">Search projects</label>
              <MagnifyingGlassIcon className="quiet pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2" />
              <input
                id="project-search"
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search projects or skills"
                aria-describedby="project-results"
                className="field pl-12"
              />
            </div>
            {categorySelect}
            <label htmlFor="project-sort" className="sr-only">Sort projects</label>
            <select
              id="project-sort"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="field w-[8.5rem] px-2 text-sm sm:w-52 sm:px-4 sm:text-base"
            >
              <option value="newest">Newest first</option>
              <option value="featured">Featured first</option>
              <option value="alphabetical">A-Z</option>
            </select>
          </div>
        </>
      )}

      {!compact && (
        <div role="group" aria-label="Filter projects by focus area" className="hidden flex-wrap gap-2 sm:flex">
          {tagOptions.map((item) => (
            <button
              type="button"
              key={item}
              aria-pressed={item === tag}
              onClick={() => setTag(item)}
              className="rule muted rounded-md border px-3 py-2 text-sm font-semibold hover:border-[var(--accent)] hover:text-[var(--accent)] aria-pressed:border-[var(--text-primary)] aria-pressed:bg-[var(--text-primary)] aria-pressed:text-[var(--page-bg)]"
            >
              {tagLabels[item] || item}
            </button>
          ))}
        </div>
      )}
      {!compact && (
        <div className="quiet my-5 flex flex-wrap items-center justify-between gap-2 text-sm">
          <p id="project-results" role="status" className="min-w-0 [overflow-wrap:anywhere]">
            Showing {filteredProjects.length} project{filteredProjects.length === 1 ? "" : "s"}
            {deferredSearchTerm ? ` for "${deferredSearchTerm}"` : ""}.
          </p>
          {(searchTerm || tag !== "All") && (
            <button type="button" className="text-link text-sm" onClick={reset}>Clear filters</button>
          )}
        </div>
      )}

      {filteredProjects.length ? (
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <li key={project.id} className="project-card-shell min-w-0">
              <ProjectCard project={project} compact={compact} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="muted py-14 text-center">No projects match this category and search. Try another keyword.</p>
      )}
    </section>
  );
}
