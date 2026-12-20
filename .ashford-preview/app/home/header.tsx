"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Brand, Icon, Kicker, QuoteLink, number } from "./ui";
import { services, projects } from "./rooms";

export function Header() {
  const [menu, setMenu] = useState(false),
    [more, setMore] = useState(false);
  const bar = useRef<HTMLElement>(null),
    toggle = useRef<HTMLButtonElement>(null),
    drop = useRef<HTMLButtonElement>(null);
  function close() {
    setMenu(false);
    setMore(false);
  }
  useEffect(() => {
    function outside(e: Event) {
      if (!bar.current?.contains(e.target as Node)) close();
    }
    document.addEventListener("focusin", outside);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("focusin", outside);
      document.removeEventListener("pointerdown", outside);
    };
  }, []);
  return (
    <header
      id="home"
      ref={bar}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          if (more) {
            setMore(false);
            drop.current?.focus();
          } else if (menu) {
            close();
            toggle.current?.focus();
          }
        }
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) close();
      }}
    >
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="utility flex items-center justify-center">
        <a href="#areas">
          <Icon name="pin" size={15} />
          Servicing Sydney<span>&nbsp;&amp; surrounds</span>
        </a>
        <a href="#quote">
          <Icon name="calendar" size={15} />
          Free in-home consultations
        </a>
      </div>
      <div className="mast flex items-center justify-between">
        <Brand />
        <button
          type="button"
          ref={toggle}
          className="toggle"
          aria-label={menu ? "Close menu" : "Open menu"}
          aria-expanded={menu}
          aria-controls="navigation"
          onClick={() => {
            setMenu(!menu);
            setMore(false);
          }}
        >
          <Icon name={menu ? "close" : "menu"} size={26} />
        </button>
        <nav id="navigation" aria-label="Main" className={menu ? "opened" : ""}>
          <a aria-current="page" href="#home">
            Home
          </a>
          <div className="relative">
            <button
              type="button"
              ref={drop}
              className="flex items-center gap-1.5"
              aria-expanded={more}
              aria-controls="services-menu"
              onClick={() => setMore(!more)}
            >
              Services <Icon name="chevron" size={14} />
            </button>
            <div hidden={!more} id="services-menu">
              <a href="#services">All services</a>
              {services.map((s, i) => (
                <a key={s.name} href={"#service-" + i}>
                  {s.name}
                </a>
              ))}
            </div>
          </div>
          <a href="#projects">Projects</a>
          <a href="#studio">Design Studio</a>
          <a href="#costs">Renovation Costs</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <QuoteLink />
      </div>
    </header>
  );
}

export function Hero() {
  const [slide, show] = useState(0);
  const project = projects[slide];
  return (
    <section
      className="hero relative isolate"
      aria-label="Featured design concepts"
    >
      <picture key={project.id} className={slide ? "changed" : undefined}>
        {slide === 0 && (
          <>
            <source
              media="(max-width: 700px)"
              type="image/avif"
              srcSet="/ashford/mosman-mobile.avif"
            />
            <source
              media="(max-width: 700px)"
              type="image/webp"
              srcSet="/ashford/mosman-mobile.webp"
            />
            <source type="image/avif" srcSet="/ashford/mosman.avif" />
          </>
        )}
        <Image
          src={"/ashford/" + project.id + ".webp"}
          alt={project.alt}
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          unoptimized
          className="object-cover"
        />
      </picture>
      <div className="wrap hero-inner relative">
        <div className="hero-copy">
          <Kicker>Sydney renovation specialists</Kicker>
          <h1>
            Thoughtfully designed.
            <br />
            <em>Beautifully built.</em>
          </h1>
          <p className="hero-lede">
            Bespoke kitchens, bathrooms, laundries and custom joinery, designed
            and built across Sydney.
          </p>
          <div className="actions">
            <QuoteLink light label="Request a Free Quote" />
            <a className="text-link" href="#projects">
              Explore Our Projects <Icon name="down" size={16} />
            </a>
          </div>
        </div>
        <div className="slide-controls flex items-center justify-between">
          <div className="flex items-center gap-3">
            {[-1, 1].map((n) => (
              <button
                key={n}
                type="button"
                className="round"
                aria-label={n === 1 ? "Next project" : "Previous project"}
                onClick={() => show((slide + n + 3) % 3)}
              >
                <Icon className={n === -1 ? "rotate-180" : ""} size={20} />
              </button>
            ))}
            <div className="progress flex items-center" aria-hidden="true">
              {number(slide)}
              <span>
                <i style={{ width: ((slide + 1) / 3) * 100 + "%" }} />
              </span>
              03
            </div>
          </div>
          <a
            className="slide-title"
            href={"#project-" + project.id}
            aria-live="polite"
          >
            {project.name}
            <Icon name="diagonal" size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
