"use client";
import { useState } from "react";
import Image from "next/image";

type ProjectItem = {
  slug: string;
  name: string;
  location: string;
  category: string;
  cover: string;
  story: string;
};

const filters = [
  { key: "all", label: "All projects" },
  { key: "renovation", label: "Renovations & extensions" },
  { key: "new-build", label: "New home builds" },
] as const;

export function ProjectsFilter({
  items,
  root,
}: {
  items: ProjectItem[];
  root: string;
}) {
  const [active, setActive] = useState<(typeof filters)[number]["key"]>("all");

  const filtered = items.filter((p) => {
    if (active === "all") return true;
    const isNewBuild = p.category.toLowerCase().includes("new");
    return active === "new-build" ? isNewBuild : !isNewBuild;
  });

  return (
    <>
      <div className="filter-bar" role="group" aria-label="Filter projects by category">
        {filters.map((f) => {
          const count = items.filter((p) => {
            if (f.key === "all") return true;
            const isNewBuild = p.category.toLowerCase().includes("new");
            return f.key === "new-build" ? isNewBuild : !isNewBuild;
          }).length;
          return (
            <button
              key={f.key}
              type="button"
              className={"filter-btn" + (active === f.key ? " is-active" : "")}
              aria-pressed={active === f.key}
              onClick={() => setActive(f.key)}
            >
              {f.label} <span>({count})</span>
            </button>
          );
        })}
      </div>
      <div className="works" data-reveal-group>
        {filtered.map((p) => (
          <article key={p.slug}>
            <a href={"/projects/" + p.slug}>
              <div className="photo">
                <Image
                  fill
                  src={root + p.cover}
                  alt={p.name}
                  sizes="(max-width:720px) 94vw, 32vw"
                />
              </div>
              <small>{p.category}</small>
              <h3>
                {p.location}
                <span>↗</span>
              </h3>
            </a>
            <p>{p.story}</p>
            <a className="under" href={"/projects/" + p.slug}>
              View project ↗
            </a>
          </article>
        ))}
      </div>
    </>
  );
}
