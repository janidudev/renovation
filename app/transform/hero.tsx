"use client";
import { useState, useEffect } from "react";

const scenes = [
  {
    id: "living",
    num: "01",
    label: "Living & Deck",
    caption: "Indoor–outdoor living · Melbourne, VIC",
    desktop: "/images/transform-homes/hero/hero-living.webp",
    mobile: "/images/transform-homes/hero/hero-living-mobile.webp",
    alt: "Warm timber-lined outdoor deck opening through wide glass doors into a contemporary island kitchen",
  },
  {
    id: "kitchen",
    num: "02",
    label: "Kitchen",
    caption: "Custom kitchen & butler’s pantry · Melbourne, VIC",
    desktop: "/images/transform-homes/hero/hero-kitchen.webp",
    mobile: "/images/transform-homes/hero/hero-kitchen-mobile.webp",
    alt: "Dark cabinetry kitchen island paired with warm timber floors and full-height joinery",
  },
  {
    id: "bathroom",
    num: "03",
    label: "Bathroom",
    caption: "Timber vanity & walk-in shower · Melbourne, VIC",
    desktop: "/images/transform-homes/hero/hero-bathroom.webp",
    mobile: "/images/transform-homes/hero/hero-bathroom-mobile.webp",
    alt: "Custom timber floating vanity with stone vessel basin and matte black tapware",
  },
  {
    id: "facade",
    num: "04",
    label: "Exterior",
    caption: "Second-storey extension & deck · Melbourne, VIC",
    desktop: "/images/transform-homes/hero/hero-facade.webp",
    mobile: "/images/transform-homes/hero/hero-facade-mobile.webp",
    alt: "Two-storey Melbourne renovation with timber pergola, upper addition and glass pool balustrade",
  },
] as const;

export function Hero() {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);

  function goTo(next: number) {
    setActive((cur) => {
      if (cur !== next) setPrev(cur);
      return next;
    });
  }

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActive((cur) => {
        setPrev(cur);
        return (cur + 1) % scenes.length;
      });
    }, 8000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = scenes[active];

  return (
    <section
      className="hero-stage"
      aria-label="Transform Homes showcase"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="hero-slides" aria-hidden="true">
        {scenes.map((scene, idx) => {
          const isActive = idx === active;
          const isPrev = idx === prev;
          return (
            <picture
              key={scene.id}
              className={
                "hero-slide" +
                (isActive ? " is-active" : "") +
                (isPrev ? " is-prev" : "")
              }
            >
              <source media="(max-width:720px)" srcSet={scene.mobile} />
              <img
                src={scene.desktop}
                alt={isActive ? scene.alt : ""}
                loading="eager"
                fetchPriority={idx === 0 ? "high" : "auto"}
                decoding="sync"
              />
            </picture>
          );
        })}
      </div>

      <div className="hero-scrim" aria-hidden="true" />

      <div className="wrap th-hero-inner">
        <div className="th-hero-copy">
          <small className="hero-eyebrow">
            <i />
            Melbourne · Design & build since 2006
          </small>
          <h1>
            Room for <em>living.</em>
          </h1>
          <p>
            Kitchen, bathroom and whole-home renovations designed around the way
            your household actually lives — owner-led from first sketch to
            handover.
          </p>
          <div className="th-hero-actions">
            <a className="hero-btn-primary" href="#enquiry">
              Discuss your renovation <span aria-hidden="true">↗</span>
            </a>
            <a className="hero-btn-link" href="/projects">
              Explore our projects <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="hero-meta">
          <span className="hero-caption">{current.caption}</span>
          <div
            className="hero-switcher"
            role="tablist"
            aria-label="Select featured room view"
          >
            {scenes.map((scene, idx) => (
              <button
                key={scene.id}
                type="button"
                role="tab"
                aria-selected={idx === active}
                className={"hero-tab" + (idx === active ? " is-active" : "")}
                onClick={() => {
                  goTo(idx);
                  setPaused(true);
                }}
              >
                <span>{scene.num}</span>
                <strong>{scene.label}</strong>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
