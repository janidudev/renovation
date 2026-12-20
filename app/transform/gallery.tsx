"use client";
import { useRef, useState } from "react";
import Image from "next/image";
type Frame = { src: string; alt: string };
export function Gallery({ frames }: { frames: Frame[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, set] = useState(0),
    [open, setOpen] = useState(false);
  function move(step: number) {
    set((i) => (i + step + frames.length) % frames.length);
  }
  return (
    <>
      <div className="film" data-reveal-group>
        {frames.map((f, i) => (
          <button
            key={f.src}
            onClick={() => {
              set(i);
              setOpen(true);
              dialog.current?.showModal();
            }}
            aria-label={"Enlarge photograph " + (i + 1) + ": " + f.alt}
          >
            <Image
              src={f.src}
              alt={f.alt}
              width={760}
              height={590}
              sizes="(max-width:650px) 90vw, 35vw"
            />
            <span>↗</span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        aria-label="Project photographs"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        <div className="viewer">
          <button autoFocus onClick={() => dialog.current?.close()}>
            Close ×
          </button>
          {open && (
            <Image
              src={frames[current].src}
              alt={frames[current].alt}
              width={1600}
              height={1000}
              sizes="95vw"
            />
          )}
          <div>
            <button onClick={() => move(-1)} aria-label="Previous photograph">
              ←
            </button>
            <span aria-live="polite">
              {current + 1} / {frames.length} · {frames[current].alt}
            </span>
            <button onClick={() => move(1)} aria-label="Next photograph">
              →
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
