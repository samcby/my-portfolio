import { useState } from "react";
import Image from "next/image";
import { ArrowUpRightIcon, ArrowsPointingOutIcon, LockClosedIcon, StarIcon } from "@heroicons/react/24/outline";
import Dialog from "@/components/ui/Dialog";
import ProjectDiagram from "./ProjectDiagram";

export default function ProjectCard({ project, compact, list }) {
  const {
    image, imageAlt, title, description, gitUrl, privateRepo, previewUrl,
    tag, year, period, featured, stack, linkLabel,
  } = project;
  const [expanded, setExpanded] = useState(false);
  const areas = tag.filter((name) => name !== "All");
  const Title = compact ? "h3" : "h2";
  const hasPreview = previewUrl && previewUrl !== "/";

  return (
    <article className={list
      ? "grid gap-5 py-8 md:grid-cols-[34%_1fr] md:items-start md:gap-10 lg:gap-12"
      : "flex h-full flex-col gap-5"}
    >
      <div className="project-figure">
        {image ? (
          <button
            type="button"
            className="group absolute inset-0 block w-full cursor-zoom-in overflow-hidden bg-white focus-visible:-outline-offset-4"
            aria-label={`Enlarge image for ${title}`}
            aria-haspopup="dialog"
            onClick={() => setExpanded(true)}
          >
            <Image
              src={image}
              alt={imageAlt || title}
              fill
              className={project.diagram ? "object-contain p-4" : "object-contain p-2"}
              sizes={list
                ? "(max-width: 767px) 90vw, (max-width: 1300px) 31vw, 405px"
                : "(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 390px"}
            />
            <span className="absolute bottom-2 right-2 rounded-md bg-slate-900/75 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              <ArrowsPointingOutIcon className="size-4" />
            </span>
          </button>
        ) : (
          <ProjectDiagram memory={stack.includes("Near-Data Processing")} />
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="mb-2.5 flex items-start gap-2">
          <p className="eyebrow text-[0.6875rem] tracking-[0.045em]">
            {areas.map((area, index) => (
              <span key={area} className="inline-block">
                {index > 0 && <span aria-hidden="true" className="mx-1.5 opacity-60">&middot;</span>}
                {area}
              </span>
            ))}
          </p>
          {featured && !compact && (
            <span title="Featured" className="quiet ml-auto inline-flex items-center gap-1 text-xs font-semibold">
              <StarIcon className="accent size-4 fill-current" />
              <span className={list ? "sr-only lg:not-sr-only" : "sr-only"}>Featured</span>
            </span>
          )}
        </div>
        <Title className={list ? "text-xl leading-snug lg:text-2xl" : "text-[1.32rem] leading-snug"}>{title}</Title>
        <p className="muted mt-3 max-w-[74ch] flex-1 text-[0.9375rem] leading-[1.7]">{description}</p>
        <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-1.5 text-xs font-semibold">
          {stack.map((name) => (
            <li key={name} className="muted rounded-md bg-[var(--surface-bg)] px-2 py-1">{name}</li>
          ))}
        </ul>
        <div className="quiet mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.8125rem] font-semibold">
          <span className="mr-auto tabular-nums">{period || year}</span>
          {gitUrl && !privateRepo ? (
            <a href={gitUrl} target="_blank" rel="noopener noreferrer" className="text-link gap-1 text-[0.83rem]">
              {linkLabel || "View details"} <ArrowUpRightIcon className="size-4" />
            </a>
          ) : privateRepo ? (
            <span className="inline-flex items-center gap-1"><LockClosedIcon className="size-4" /> Private repository</span>
          ) : (
            <span>Details available on request</span>
          )}
          {hasPreview && (
            <a href={previewUrl} target="_blank" rel="noopener noreferrer" className="text-link text-sm">
              Live preview <ArrowUpRightIcon className="size-4" />
            </a>
          )}
        </div>
      </div>
      {expanded && (
        <Dialog title={title} onClose={() => setExpanded(false)} wide>
          <a href={image} target="_blank" rel="noopener noreferrer" className="block cursor-zoom-in" aria-label="Open original image in a new tab">
            <Image
              src={image}
              alt={imageAlt || title}
              width={960}
              height={540}
              unoptimized
              className="mx-auto h-auto max-h-[68dvh] w-auto object-contain"
            />
          </a>
        </Dialog>
      )}
    </article>
  );
}
