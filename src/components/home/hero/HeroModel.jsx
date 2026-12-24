"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowsRightLeftIcon, CpuChipIcon, CubeIcon } from "@heroicons/react/24/outline";

function MilkFrog() {
  const canvas = useRef(null);
  const model = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const element = canvas.current;
    async function mount() {
      const [{ createScene }, file] = await Promise.all([
        import("./model/scene"),
        fetch("/frog.glb", { signal }).then((response) => {
          if (!response.ok) throw new Error("Milk frog model unavailable");
          return response.arrayBuffer();
        }),
      ]);
      if (signal.aborted) return;
      model.current = await createScene(element, file, signal, () => setReady(true));
    }
    mount().catch(() => {
      // The first frame remains visible if WebGL or the model is unavailable.
      if (!signal.aborted) setReady(false);
    });
    return () => {
      controller.abort();
      model.current?.dispose();
      model.current = null;
    };
  }, []);

  return (
    <>
      {!ready && (
        <Image
          src="/images/milk-frog.png"
          alt="A yellow milk frog with a cream belly standing on a blue chip"
          fill
          priority
          sizes="(max-width: 767px) 400px, (max-width: 1320px) 44vw, 580px"
        />
      )}
      <button
        type="button"
        disabled={!ready}
        aria-label="Interactive milk frog. Use arrow keys to rotate, Enter to hop and face forward."
        className={`absolute inset-0 rounded-xl ${ready ? "" : "invisible"}`}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            model.current?.turn(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
        onClick={(event) => model.current?.hop(event.detail === 0)}
      >
        <canvas ref={canvas} aria-hidden="true" className="block size-full cursor-grab touch-pan-y active:cursor-grabbing" />
      </button>
      {ready && (
        <span className="quiet pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center gap-1.5 text-xs">
          <ArrowsRightLeftIcon className="size-4" /> Drag to rotate<span className="motion-reduce:hidden"> &middot; Tap to hop</span>
        </span>
      )}
    </>
  );
}

export default function HeroModel({ illustration }) {
  const [showChip, setShowChip] = useState(false);
  return (
    <div className="relative isolate mx-auto aspect-[6/5] w-full max-w-[400px] md:max-w-none">
      {!showChip && (
        <svg aria-hidden="true" className="hero-traces" viewBox="0 0 720 600" fill="none" stroke="currentColor">
          <g id="leads" strokeWidth="1.2">
            <path d="M0 140h115l79 79h53m-247-57h106l81 81h77M0 285h123l20-20h75M0 312h64l44 44h104M0 335h57l43 43h52M0 446h80l52-52h103"/>
            {[[247,219],[264,243],[218,265],[212,356],[152,378],[235,394],[123,285],[80,446]].map(([x,y]) =>
              <circle key={x} cx={x} cy={y} r="3.5" fill="var(--surface-bg)" />
            )}
          </g>
          <use href="#leads" transform="translate(720, 0) scale(-1, 1)" />
        </svg>
      )}
      {showChip ? (
        <div className="absolute inset-0 grid place-items-center">{illustration}</div>
      ) : (
        <MilkFrog />
      )}
      <button
        type="button"
        aria-label={showChip ? "Show interactive milk frog" : "Show chip illustration"}
        title={showChip ? "Show milk frog" : "Show chip illustration"}
        onClick={() => setShowChip(!showChip)}
        className="quiet absolute right-0 top-0 flex min-h-10 items-center gap-1.5 rounded-lg px-2 text-xs font-bold hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
      >
        {showChip ? <CubeIcon className="size-[18px]" /> : <CpuChipIcon className="size-[18px]" />}
        {showChip ? "3D view" : "Chip view"}
      </button>
    </div>
  );
}
