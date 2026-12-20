import { Comparison } from "./comparison";
import { type ReactNode } from "react";
import { projects, rooms, transformations } from "./content";
import { Icon, Photo } from "./ui";

function Story({
  id,
  children,
  style,
}: {
  id: number;
  children: ReactNode;
  style: string;
}) {
  return (
    <a className={style} href={"/projects/" + projects[id].img}>
      {children}
    </a>
  );
}
export function Projects({
  room,
  exclude,
  featured = false,
}: {
  room?: number;
  exclude?: string;
  featured?: boolean;
}) {
  return (
    <section className="frame block-space" id="projects">
      <div className="eyebrow">Concept portfolio</div>
      <h2 data-reveal>
        {room === undefined
          ? featured
            ? "Selected projects"
            : "The collection"
          : "Related concepts"}
      </h2>
      <div className="project-grid">
        {projects.map(
          (p, i) =>
            (!featured || p.img !== "manly") &&
            (room === undefined || p.room === room) &&
            p.img !== exclude && (
              <article id={"project-" + p.img} key={i} data-reveal="project">
                <Story id={i} style="tile">
                  <span className="image">
                    <Photo
                      img={p.img}
                      alt={p.alt}
                      sizes="(max-width:760px) 92vw, 31vw"
                    />
                  </span>
                  <span className="title">
                    {p.name}
                    <Icon name="up" />
                  </span>
                  <span className="caption">
                    {rooms[p.room]} · {p.style}
                    <br />
                    {p.materials}
                  </span>
                </Story>
              </article>
            ),
        )}
      </div>
    </section>
  );
}

export function Compare({
  fixed,
  project,
  storyLink = true,
}: {
  fixed?: number;
  project?: number;
  storyLink?: boolean;
}) {
  const selected =
    project ?? (fixed === undefined ? undefined : transformations[fixed]);
  const indexes = selected === undefined ? transformations : [selected];
  return (
    <Comparison
      items={indexes.map((index) => projects[index])}
      storyLink={storyLink}
    />
  );
}
