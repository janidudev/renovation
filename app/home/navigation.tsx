"use client";
import { useEffect, useRef, useState } from "react";

import { usePathname } from "next/navigation";
import { slugs } from "./content";
import { Logo, Icon } from "./ui";
export function Header({ services }: { services: string[] }) {
  const path = usePathname();
  const [open, menu] = useState(false),
    [more, dropdown] = useState(false);
  const header = useRef<HTMLElement>(null),
    toggle = useRef<HTMLButtonElement>(null),
    sub = useRef<HTMLButtonElement>(null);
  function close() {
    menu(false);
    dropdown(false);
  }
  useEffect(() => {
    function outside(e: Event) {
      if (!header.current?.contains(e.target as Node)) close();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);
  return (
    <header
      ref={header}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          if (more) {
            dropdown(false);
            sub.current?.focus();
          } else if (open) {
            close();
            toggle.current?.focus();
          }
        }
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) close();
      }}
    >
      <a href="#main" className="skip">
        Skip to content
      </a>
      <div className="utility flex justify-center items-center">
        <a href="/service-areas">
          <Icon name="pin" size={15} />
          Servicing Sydney<span>&nbsp;&amp; surrounds</span>
        </a>
        <a href="/enquire">
          <Icon name="calendar" size={15} />
          Plan your renovation
        </a>
      </div>
      <div className="mast frame flex items-center justify-between">
        <Logo />
        <button
          className="toggle"
          ref={toggle}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => {
            menu(!open);
            dropdown(false);
          }}
        >
          <Icon name={open ? "close" : "menu"} size={26} />
        </button>
        <nav id="nav" aria-label="Main" className={open ? "opened" : ""}>
          <a aria-current={path === "/" ? "page" : undefined} href="/">
            Home
          </a>
          <div className="relative">
            <button
              ref={sub}
              className={path.startsWith("/services") ? "active" : ""}
              aria-expanded={more}
              aria-controls="dropdown"
              onClick={() => dropdown(!more)}
            >
              Services <Icon name="down" size={14} />
            </button>
            <div hidden={!more} id="dropdown">
              <a href="/services">All services</a>
              {services.map((name, i) => (
                <a key={i} href={"/services/" + slugs[i]}>
                  {name}
                </a>
              ))}
            </div>
          </div>
          <a
            aria-current={path === "/projects" ? "page" : undefined}
            href="/projects"
          >
            Projects
          </a>
          <a
            aria-current={path === "/design-studio" ? "page" : undefined}
            href="/design-studio"
          >
            Design Studio
          </a>
          <a
            aria-current={path === "/renovation-costs" ? "page" : undefined}
            href="/renovation-costs"
          >
            Renovation Costs
          </a>
          <a
            aria-current={path === "/about" ? "page" : undefined}
            href="/about"
          >
            About
          </a>
          <a
            aria-current={path === "/contact" ? "page" : undefined}
            href="/contact"
          >
            Contact
          </a>
        </nav>
        <a
          href={
            path.startsWith("/services/")
              ? "/enquire?service=" + path.split("/")[2]
              : "/enquire"
          }
          className="btn"
        >
          Request a Quote <Icon name="up" size={17} />
        </a>
      </div>
    </header>
  );
}
