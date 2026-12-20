"use client";
import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";

const links = [
  ["Services", "/services"],
  ["Projects", "/projects"],
  ["Process", "/process"],
  ["About", "/about"],
  ["Guides", "/guides"],
  ["Contact", "/contact"],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  const isHome = pathname === "/";
  const overlay = isHome && !scrolled && !open;

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    function onOutside(e: MouseEvent | TouchEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("touchstart", onOutside);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("touchstart", onOutside);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className={"mast" + (isHome ? " is-home" : "")}
      data-scrolled={scrolled}
      data-overlay={overlay}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <a className="skip" href="#main">
        Skip to content
      </a>
      <a href="/" className="mark">
        Transform Homes
      </a>
      <nav id="primary" aria-label="Main navigation" data-open={open}>
        {links.map(([n, u]) => {
          const active = pathname === u || pathname.startsWith(u + "/");
          return (
            <a
              key={u}
              href={u}
              aria-current={active ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {n}
            </a>
          );
        })}
        <div className="nav-mobile-extra">
          <a href="tel:0390000123" onClick={() => setOpen(false)}>
            Call 03 9000 0123
          </a>
          <a
            className="action"
            href="/enquire"
            onClick={() => setOpen(false)}
          >
            Discuss your renovation ↗
          </a>
        </div>
      </nav>
      <div className="mast-actions">
        <a className="mastcta" href="/enquire">
          <span className="cta-full">Make an enquiry</span>
          <span className="cta-short">Enquire</span>
          <span aria-hidden="true">↗</span>
        </a>
        <button
          ref={trigger}
          type="button"
          aria-controls="primary"
          aria-expanded={open}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setOpen((v) => !v)}
          className="menub"
        >
          <span>{open ? "Close" : "Menu"}</span>
          <span aria-hidden="true">{open ? "×" : "☰"}</span>
        </button>
      </div>
    </header>
  );
}
