"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, ArrowsPointingOutIcon, PauseIcon, PlayIcon,
} from "@heroicons/react/24/outline";
import Dialog from "@/components/ui/Dialog";
import HOBBIES from "@/data/hobbiesData";

const SLIDE_MS = 5000;
const number = (n) => String(n).padStart(2, "0");

export default function Interest() {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [paused, setPaused] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [hidden, setHidden] = useState(false);
  const hobby = HOBBIES[index];
  const playing = !paused && !hovered && !hidden && !expanded;

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setPaused(motion.matches);
    const updateVisibility = () => setHidden(document.hidden);
    updateMotion();
    updateVisibility();
    motion.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      motion.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setIndex((index + 1) % HOBBIES.length), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [index, playing]);

  function step(delta) {
    setIndex((i) => (i + delta + HOBBIES.length) % HOBBIES.length);
  }

  function handleKeys(event) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    step(event.key === "ArrowLeft" ? -1 : 1);
  }

  function controls(showPlayback = false) {
    return (
      <div className="flex shrink-0 items-center gap-2">
        <span className="quiet mr-1 hidden font-mono text-xs sm:block" aria-hidden="true">
          {number(index + 1)} / {number(HOBBIES.length)}
        </span>
        <button type="button" className="icon-button rule rounded-full border" aria-label="Previous hobby" onClick={() => step(-1)}>
          <ArrowLeftIcon className="size-[18px]" />
        </button>
        {showPlayback && (
          <button
            type="button"
            className="icon-button rule rounded-full border"
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            title={paused ? "Play slideshow" : "Pause slideshow"}
            onClick={() => {
              setHovered(false);
              setPaused(!paused);
            }}
          >
            {paused ? <PlayIcon className="size-4" /> : <PauseIcon className="size-4" />}
          </button>
        )}
        <button type="button" className="icon-button rule rounded-full border" aria-label="Next hobby" onClick={() => step(1)}>
          <ArrowRightIcon className="size-[18px]" />
        </button>
      </div>
    );
  }

  return (
    <section
      aria-label="Hobby gallery"
      aria-roledescription="carousel"
      onKeyDown={handleKeys}
      onFocus={(event) => {
        if (event.target.matches(":focus-visible")) setPaused(true);
      }}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      className="grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(16rem,1fr)] md:grid-rows-[auto_1fr] md:gap-x-9 lg:gap-x-14"
    >
      <p className="muted -mt-2 text-sm md:col-start-2 md:row-start-1 md:mt-0 md:max-w-xs md:text-lg md:leading-7">
        A few things I make time for outside the lab.
      </p>
      <figure className="min-w-0 md:col-start-1 md:row-span-2 md:row-start-1">
        <button
          type="button"
          aria-label={`View full photo: ${hobby.title}`}
          aria-haspopup="dialog"
          onClick={() => setExpanded(true)}
          className="group relative block aspect-[6/5] w-full cursor-zoom-in overflow-hidden rounded-xl bg-[var(--surface-bg)] sm:aspect-[3/2] md:aspect-auto md:h-[clamp(22rem,34vw,29rem)]"
        >
          {HOBBIES.map((item, i) => {
            // Keep the adjacent frames ready to crossfade in either direction.
            const distance = Math.abs(i - index);
            if (distance > 1 && distance !== HOBBIES.length - 1) return null;
            return (
              <Image
                key={item.id}
                src={item.image}
                alt={i === index ? item.imageAlt : ""}
                fill
                priority={i === 0 && index === 0}
                sizes="(max-width: 767px) 90vw, (max-width: 1280px) 58vw, 740px"
                style={{ objectPosition: item.position }}
                className={`object-cover transition-[opacity,transform] duration-700 motion-safe:group-hover:scale-[1.025] ${i === index ? "opacity-100" : "opacity-0"}`}
              />
            );
          })}
          {playing && (
            <span
              key={hobby.id}
              aria-hidden="true"
              className="slide-progress absolute inset-x-0 bottom-0 h-1 origin-left bg-white/90"
              style={{ animationDuration: SLIDE_MS + "ms" }}
            />
          )}
          <span className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-slate-950/50 text-white group-hover:bg-slate-950/75">
            <ArrowsPointingOutIcon className="size-5" />
          </span>
        </button>
        <figcaption className="mt-6 min-h-[10.5rem] sm:min-h-[9rem]">
          <div className="flex items-start justify-between gap-2">
            <h2 aria-live={playing ? "off" : "polite"} className="display pt-1 text-[1.65rem] leading-tight sm:text-4xl">{hobby.title}</h2>
            {controls(true)}
          </div>
          <p className="muted mt-2 max-w-[36rem] text-[0.96rem] leading-6">{hobby.description}</p>
          {hobby.links && (
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
              {hobby.links.map((link) =>
                link.href ? (
                  <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="text-link text-sm">
                    {link.label} <ArrowUpRightIcon className="size-4" />
                  </a>
                ) : (
                  <span key={link.label} className="quiet text-sm">{link.label}</span>
                )
              )}
            </div>
          )}
        </figcaption>
      </figure>
      <ol className="rule grid grid-cols-7 content-start gap-x-2 md:col-start-2 md:row-start-2 md:grid-cols-1 md:border-t">
        {HOBBIES.map((item, i) => (
          <li key={item.id} className="rule md:border-b">
            <button
              type="button"
              aria-pressed={i === index}
              title={item.title}
              onClick={() => setIndex(i)}
              className={`group flex w-full items-center gap-4 text-left font-semibold hover:text-[var(--accent)] md:py-3 lg:text-[1.0625rem] ${i === index ? "accent" : "muted"}`}
            >
              <span aria-hidden="true" className="hidden font-mono text-xs tabular-nums lg:block">{number(i + 1)}</span>
              <span className="relative aspect-square w-full shrink-0 overflow-hidden rounded-md group-aria-pressed:ring-2 group-aria-pressed:ring-[var(--accent)] group-aria-pressed:ring-offset-2 group-aria-pressed:ring-offset-[var(--page-bg)] md:aspect-auto md:h-12 md:w-16 md:group-aria-pressed:ring-0 md:group-aria-pressed:ring-offset-0">
                <Image src={item.image} alt="" fill sizes="64px" className="object-cover" style={{ objectPosition: item.position }} />
              </span>
              <span className="sr-only md:not-sr-only">{item.title}</span>
              <ArrowRightIcon className={`ml-auto hidden size-5 md:block ${i === index ? "" : "opacity-0 group-hover:opacity-60"}`} />
            </button>
          </li>
        ))}
      </ol>
      {expanded && (
        <Dialog title={hobby.title} wide onClose={() => setExpanded(false)}>
          <div className="relative h-[60dvh]">
            <Image src={hobby.image} alt={hobby.imageAlt} fill sizes="(max-width: 1024px) 90vw, 960px" className="object-contain" />
          </div>
          <div className="mt-5 flex justify-center">{controls()}</div>
        </Dialog>
      )}
    </section>
  );
}
