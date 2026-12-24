"use client";

import { useDeferredValue, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRightIcon, MagnifyingGlassIcon, Squares2X2Icon, ListBulletIcon } from "@heroicons/react/24/outline";
import PageTitle from "@/components/ui/PageTitle";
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
  const [view, setView] = useState("list");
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

  const list = !compact && view === "list";
  const filtering = Boolean(searchTerm || tag !== "All");
  const categorySelect = (
    <select
      aria-label="Filter projects by focus area"
      value={tag}
      onChange={(event) => setTag(event.target.value)}
      className={compact
        ? "field w-auto max-w-full py-2 pl-3 text-sm max-sm:min-w-0 max-sm:flex-1 max-sm:pl-2"
        : "field min-w-0 flex-1 px-2 text-sm lg:hidden"}
    >
      {tagOptions.map((item) => (
        <option key={item} value={item}>
          {item === "All" ? "All areas" : tagLabels[item] || item}
        </option>
      ))}
    </select>
  );

  return (
    <section id="projects" className={compact ? "pb-[var(--section-space)] pt-12 lg:pt-14" : ""}>
      {compact ? (
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <h2 className="section-title">
            {filteredProjects.some((project) => !project.featured) ? "Projects" : "Featured Projects"}
          </h2>
          <div className="flex w-full flex-wrap items-center justify-between gap-x-3 gap-y-3 sm:w-auto sm:gap-x-5">
            {categorySelect}
            <Link className="text-link gap-1 text-sm" href="/projects">
              <span>View all {PROJECT_DATA.length} projects</span> <ArrowRightIcon className="size-4" strokeWidth={2} />
            </Link>
          </div>
        </div>
      ) : (
        <>
          <PageTitle title="My Projects">
            <p className="quiet text-sm font-semibold tabular-nums">
              {PROJECT_DATA.length} projects &middot; {featuredCount} featured &middot; {tagOptions.length - 1} focus areas
            </p>
          </PageTitle>
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative w-full lg:flex-1">
              <label htmlFor="project-search" className="sr-only">Search projects</label>
              <MagnifyingGlassIcon className="quiet pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2" />
              <input
                id="project-search"
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search projects or skills"
                aria-describedby="project-results"
                className="field pl-12 max-xs:placeholder:text-sm"
              />
            </div>
            {categorySelect}
            <label htmlFor="project-sort" className="sr-only">Sort projects</label>
            <select
              id="project-sort"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="field w-[8.5rem] px-2 text-sm sm:w-48 sm:px-4"
            >
              <option value="newest">Newest first</option>
              <option value="featured">Featured first</option>
              <option value="alphabetical">A-Z</option>
            </select>
            <div role="group" aria-label="Project layout" className="rule hidden rounded-lg border p-1 md:flex">
              {[["list", ListBulletIcon], ["grid", Squares2X2Icon]].map(([mode, Icon]) => (
                <button
                  key={mode}
                  type="button"
                  aria-label={mode === "list" ? "List view" : "Grid view"}
                  title={mode === "list" ? "List view" : "Grid view"}
                  aria-pressed={view === mode}
                  onClick={() => setView(mode)}
                  className="icon-button size-10 rounded-md aria-pressed:bg-[var(--accent-soft)] aria-pressed:text-[var(--accent)]"
                >
                  <Icon className="size-5" />
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      {!compact && (
        <div role="group" aria-label="Filter projects by focus area" className="rule mt-4 hidden flex-wrap gap-x-6 border-b lg:flex xl:gap-x-8">
          {tagOptions.map((item) => (
            <button
              type="button"
              key={item}
              aria-pressed={item === tag}
              onClick={() => setTag(item)}
              className="tab-link"
            >
              {tagLabels[item] || item}
            </button>
          ))}
        </div>
      )}
      {!compact && (
        <div className={filtering ? "quiet my-5 flex flex-wrap items-center justify-between gap-2 text-sm" : "sr-only"}>
          <p id="project-results" role="status" className="min-w-0 [overflow-wrap:anywhere]">
            Showing {filteredProjects.length} project{filteredProjects.length === 1 ? "" : "s"}
            {deferredSearchTerm ? ` for "${deferredSearchTerm}"` : ""}.
          </p>
          {filtering && (
            <button type="button" className="text-link text-sm" onClick={reset}>Clear filters</button>
          )}
        </div>
      )}

      {filteredProjects.length ? (
        <ul className={list
          ? "rule divide-y divide-[var(--surface-border)] border-b"
          : `grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 ${!compact && !filtering ? "mt-8" : ""}`}
        >
          {filteredProjects.map((project) => (
            <li key={project.id} className="project-card-shell min-w-0">
              <ProjectCard project={project} compact={compact} list={list} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="muted py-14 text-center">No projects match this category and search. Try another keyword.</p>
      )}
    </section>
  );
}
