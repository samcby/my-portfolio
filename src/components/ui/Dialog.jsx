"use client";

import { useLayoutEffect, useRef } from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";

export default function Dialog({ title, onClose, children, wide = false }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const dialog = ref.current;
    const trigger = document.activeElement;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = oldOverflow;
      if (trigger instanceof HTMLElement && trigger.isConnected) {
        trigger.focus({ preventScroll: true });
      }
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="dialog-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className={`m-auto max-h-[90dvh] w-[92%] overflow-y-auto overscroll-contain rounded-xl bg-[var(--page-bg)] text-[var(--text-primary)] shadow-xl backdrop:bg-slate-950/60 ${wide ? "max-w-5xl" : "max-w-xl"}`}
    >
      <div className="p-5 sm:p-8">
        <div className="mb-5 flex items-start justify-between gap-4">
          <h3 id="dialog-title" className="pt-1 text-xl sm:text-2xl">{title}</h3>
          <button type="button" aria-label="Close dialog" onClick={onClose} className="icon-button -mr-1 shrink-0">
            <XMarkIcon className="size-6" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
