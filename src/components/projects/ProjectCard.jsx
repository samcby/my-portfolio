import { useState } from "react";
import Image from "next/image";
import { ArrowUpRightIcon, ArrowsPointingOutIcon, LockClosedIcon, StarIcon } from "@heroicons/react/24/outline";
import Dialog from "@/components/ui/Dialog";
import ProjectDiagram from "./ProjectDiagram";

export default function ProjectCard({ project, compact }) {
  const {
    image, imageAlt, title, description, gitUrl, privateRepo, previewUrl,
    tag, year, period, featured, stack, linkLabel,
  } = project;
  const [expanded, setExpanded] = useState(false);
  const areas = tag.filter((name) => name !== "All");
  const hasPreview = previewUrl && previewUrl !== "/";

  return (
    <article className="rule flex h-full flex-col overflow-hidden rounded-xl border bg-[var(--page-bg)]">
      <div className="rule relative aspect-[2/1] border-b">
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
              className={project.diagram ? "object-contain p-3" : "object-contain"}
              sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 390px"
            />
            <span className="absolute bottom-2 right-2 rounded-md bg-slate-900/75 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              <ArrowsPointingOutIcon className="size-4" />
            </span>
          </button>
        ) : (
          <ProjectDiagram memory={stack.includes("Near-Data Processing")} />
        )}
      </div>
      <div className="flex flex-1 flex-col p-5 lg:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="eyebrow text-[0.72rem] tracking-normal">
            {areas.map((area, index) => (
              <span key={area} className="inline-block">
                {index > 0 && <span aria-hidden="true" className="mx-1.5 opacity-60">/</span>}
                {area}
              </span>
            ))}
          </p>
          {featured && !compact && (
            <span className="quiet inline-flex items-center gap-1 text-xs">
              <StarIcon className="accent size-3.5 fill-current" /> Featured
            </span>
          )}
        </div>
        <h3 className="text-[1.32rem] leading-[1.28]">{title}</h3>
        <p className="muted mt-3 flex-1 text-[0.92rem] leading-6">{description}</p>
        <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-1.5 text-xs">
          {stack.map((name) => (
            <li key={name} className="muted rounded bg-[var(--surface-bg)] px-2 py-1">{name}</li>
          ))}
        </ul>
        <div className="rule quiet mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t pt-4 text-[0.8rem]">
          <span className="tabular-nums">{period || year}</span>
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
