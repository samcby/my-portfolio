"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import TIMELINE_ITEMS from "@/data/timelineItems";
import Dialog from "@/components/ui/Dialog";

function MilestoneLogo({ item }) {
  // Show only the emblem on the left of each school's full wordmark.
  const wordmarks = {
    "/images/hsfz-logo.png": { backgroundSize: "459% auto", backgroundPosition: "5px center", backgroundColor: "#154887" },
    "/images/UCLA_Samueli_ECE_block_cmyk.svg": { backgroundSize: "317% auto", backgroundPosition: "left center", backgroundColor: "#3679bc" },
  };
  if (wordmarks[item.logo]) {
    return (
      <span
        aria-hidden="true"
        className="block size-11 shrink-0 rounded-full bg-no-repeat"
        style={{ backgroundImage: `url(${item.logo})`, ...wordmarks[item.logo] }}
      />
    );
  }
  return (
    <Image
      src={item.logo}
      alt=""
      className="rule size-11 shrink-0 rounded-full border bg-white object-contain p-0.5"
      width={44}
      height={44}
    />
  );
}

export default function TimelineDynamics() {
  const [selected, setSelected] = useState(null);

  return (
    <section aria-labelledby="timeline-title">
      <h2 id="timeline-title" className="section-title mb-8">My Timeline</h2>
      <ol id="milestones">
        {TIMELINE_ITEMS.map((item) => (
          <li key={item.date + item.title} className="group relative grid items-start gap-x-4 pl-[3.75rem] sm:gap-x-6 sm:pl-[4.25rem] md:grid-cols-[12rem_2.75rem_minmax(0,1fr)] md:pl-0 lg:grid-cols-[calc(23%-2.75rem)_2.75rem_minmax(0,1fr)]">
            <p className="quiet mb-1 text-[0.8125rem] font-bold tabular-nums md:mb-0 md:pt-3">
              {item.date}
            </p>
            <div className="absolute inset-y-0 left-0 md:relative md:col-start-2 md:h-full">
              <span aria-hidden="true" className="absolute bottom-0 left-[21px] top-11 w-px bg-[var(--surface-border)] group-last:hidden" />
              <MilestoneLogo item={item} />
            </div>
            <div className="max-w-[47rem] pb-10 group-last:pb-0 md:pt-1.5">
              <h3 className="text-lg leading-snug sm:text-xl">{item.title}</h3>
              <p className="accent mt-1.5 text-sm font-semibold leading-6">{item.location}</p>
              <p className="muted mt-2 text-[0.9375rem] leading-[1.7]">{item.description}</p>
              {item.details && (
                <button
                  type="button"
                  className="text-link mt-1.5 py-1.5 text-sm"
                  aria-label={`View details for ${item.title}`}
                  aria-haspopup="dialog"
                  onClick={() => setSelected(item)}
                >
                  View details <ArrowRightIcon className="size-4" />
                </button>
              )}
            </div>
          </li>
        ))}
      </ol>

      {selected && (
        <Dialog title={selected.title} onClose={() => setSelected(null)}>
          <div className="rule mb-5 flex items-center gap-4 border-b pb-5 text-sm">
            <MilestoneLogo item={selected} />
            <div>
              <p className="font-semibold">{selected.date}</p>
              <p className="muted">{selected.location}</p>
            </div>
          </div>
          <p className="muted whitespace-pre-line text-[0.95rem] leading-7 [overflow-wrap:anywhere]">
            {selected.details.split(/(https:\/\/doi\.org\/\S+)/).map((part) =>
              part.startsWith("https://doi.org/") ? (
                <a key={part} className="accent underline" href={part} target="_blank" rel="noopener noreferrer">{part}</a>
              ) : part
            )}
          </p>
        </Dialog>
      )}
    </section>
  );
}
