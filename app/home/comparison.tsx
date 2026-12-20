"use client";
import { photoUrl } from "./photos";
import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import { rooms, type projects } from "./content";
import { Icon } from "./ui";
export function Switch({
  options,
  value,
  set,
  label,
}: {
  options: string[];
  value: number;
  set: (i: number) => void;
  label: string;
}) {
  return (
    <div className="switch" role="group" aria-label={label}>
      {options.map((name, i) => (
        <button key={name} aria-pressed={i === value} onClick={() => set(i)}>
          {name}
        </button>
      ))}
    </div>
  );
}
export function Comparison({
  items,
  storyLink,
}: {
  items: typeof projects;
  storyLink: boolean;
}) {
  const [index, select] = useState(0);
  const p = items[index];
  return (
    <section className="frame split block-space" id="compare">
      <div className="intro">
        <div className="eyebrow">Concept transformations</div>
        <h2 data-reveal>Before &amp; after</h2>
        {items.length > 1 && (
          <Switch
            options={items.map(({ room }) => rooms[room])}
            value={index}
            set={select}
            label="Compare rooms"
          />
        )}
        <p data-reveal="fade">
          {storyLink
            ? p.story
            : "Move the divider to compare the original layout with the proposed finishes."}
        </p>
        {storyLink && (
          <a className="text-link" href={"/projects/" + p.img}>
            View {p.name} <Icon name="up" size={16} />
          </a>
        )}
      </div>
      <ComparisonFrame key={p.img} project={p} />
    </section>
  );
}

function ComparisonFrame({ project }: { project: (typeof projects)[number] }) {
  const [position, move] = useState(50);
  const [loaded, setLoaded] = useState(0);
  const [failed, setFailed] = useState(false);
  const slider = useRef<HTMLInputElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const ready = loaded === 3;
  const room = rooms[project.room];
  const sizes = "(max-width: 900px) 88vw, 55vw";

  function moveToPointer(event: PointerEvent<HTMLDivElement>) {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    move(
      Math.round(
        Math.max(0, Math.min(100, ((event.clientX - left) / width) * 100)),
      ),
    );
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!ready || event.button !== 0 || !event.isPrimary) return;
    event.preventDefault();
    slider.current?.focus({ preventScroll: true });
    event.currentTarget.setPointerCapture(event.pointerId);
    if (event.pointerType === "touch") {
      touchStart.current = { x: event.clientX, y: event.clientY };
    } else {
      moveToPointer(event);
    }
  }

  function drag(event: PointerEvent<HTMLDivElement>) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const start = touchStart.current;
    if (
      start &&
      Math.abs(event.clientX - start.x) <=
        Math.max(6, Math.abs(event.clientY - start.y))
    )
      return;
    touchStart.current = null;
    moveToPointer(event);
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    const start = touchStart.current;
    if (
      start &&
      Math.hypot(event.clientX - start.x, event.clientY - start.y) <= 6
    )
      moveToPointer(event);
    touchStart.current = null;
  }

  return (
    <div
      className="compare"
      data-ready={ready}
      data-wide={project.img === "mosman"}
      onPointerDown={startDrag}
      onPointerMove={drag}
      onPointerUp={endDrag}
      onLostPointerCapture={() => {
        touchStart.current = null;
      }}
    >
      <div className="compare-images">
        <Image
          src={photoUrl(project.img)}
          alt={project.alt}
          sizes={sizes}
          fill
          onLoad={() => setLoaded((parts) => parts | 1)}
          onError={() => setFailed(true)}
        />
        <div
          className="compare-before"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={photoUrl(project.img + "-old")}
            alt={project.beforeAlt}
            sizes={sizes}
            fill
            onLoad={() => setLoaded((parts) => parts | 2)}
            onError={() => setFailed(true)}
          />
        </div>
      </div>
      {!ready && (
        <p className="compare-status" role="status">
          {failed ? "This comparison could not load." : "Loading comparison…"}
        </p>
      )}
      {ready && (
        <>
          {position > 0 && <span className="compare-label">Before</span>}
          {position < 100 && (
            <span className="compare-label compare-label-after">After</span>
          )}
          <i
            className="compare-divider"
            aria-hidden="true"
            style={{ left: `${position}%` }}
          />
          <i
            className="compare-handle"
            aria-hidden="true"
            style={{ left: `clamp(23px, ${position}%, calc(100% - 23px))` }}
          >
            ↔
          </i>
          <input
            ref={slider}
            aria-label={`${room} before and after comparison`}
            aria-valuetext={`${position}% before, ${100 - position}% after`}
            type="range"
            min={0}
            max={100}
            value={position}
            onChange={(event) => move(+event.target.value)}
          />
        </>
      )}
    </div>
  );
}
