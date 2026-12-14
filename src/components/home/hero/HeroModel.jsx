"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowsRightLeftIcon } from "@heroicons/react/24/outline";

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
          sizes="(max-width: 639px) 90vw, (max-width: 1280px) 45vw, 565px"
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
        <span className="quiet pointer-events-none absolute inset-x-0 bottom-0 text-center text-xs">
          Drag to rotate<span className="motion-reduce:hidden"> &middot; Tap to hop</span>
        </span>
      )}
    </>
  );
}

export default function HeroModel({ illustration }) {
  const [showChip, setShowChip] = useState(false);
  return (
    <div className="relative mx-auto aspect-[6/5] w-full max-w-[360px] sm:max-w-none">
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
        className="icon-button absolute right-0 top-0"
      >
        <ArrowsRightLeftIcon className="size-[18px]" />
      </button>
    </div>
  );
}
