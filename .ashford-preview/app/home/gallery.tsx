import type { ReactNode } from "react";
import { Attach, Panel } from "./experience";
import { Icon, Kicker, Photo, number } from "./ui";
import { projects, rooms, services } from "./rooms";

export function Services() {
  return (
    <section id="services" className="wrap section-space">
      <Kicker>Our services</Kicker>
      <div className="section-head">
        <h2>
          Rooms we <em>renovate.</em>
        </h2>
        <p>
          From the first layout to the final fit, one team brings design,
          materials and trades together.
        </p>
      </div>
      <div className="services-grid grid grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <article key={s.name} id={"service-" + i}>
            <Panel
              title={s.name}
              className="tile"
              button={
                <>
                  <span className="frame">
                    <Photo
                      id={s.image}
                      alt={s.alt}
                      sizes="(max-width:1023px) 46vw, 22vw"
                    />
                  </span>
                  <span className="tile-name">
                    {s.name}
                    <Icon name="diagonal" />
                  </span>
                </>
              }
            >
              <div className="frame">
                <Photo id={s.image} alt={s.alt} />
              </div>
              <div className="pad">
                <Kicker>Service {number(i)}</Kicker>
                <h2>{s.name}</h2>
                <p>{s.detail}</p>
                <ul>
                  {s.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Attach data={{ room: i }}>Request a Free Quote</Attach>
              </div>
            </Panel>
            <p>{s.intro}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
export function Story({
  index,
  children,
  style = "text-link",
}: {
  index: number;
  children: ReactNode;
  style?: string;
}) {
  const p = projects[index];
  return (
    <Panel title={p.name} className={style} button={children}>
      <div className="frame">
        <Photo id={p.id} alt={p.alt} />
      </div>
      <div className="pad">
        <Kicker>Concept project · {rooms[p.room]}</Kicker>
        <h2>{p.name}</h2>
        <p>{p.story}</p>
        <p>
          <strong>{p.style}</strong> · {p.materials}
        </p>
        <Attach data={{ room: p.room, project: p.name }}>
          Request a similar renovation
        </Attach>
      </div>
    </Panel>
  );
}
export function Projects() {
  return (
    <section id="projects" className="stone">
      <div className="wrap section-space">
        <Kicker>Concept portfolio</Kicker>
        <div className="section-head">
          <h2>
            Selected <em>projects.</em>
          </h2>
          <a className="text-link" href="#compare">
            See before &amp; after <Icon name="down" size={16} />
          </a>
        </div>
        <div className="project-grid">
          {projects.map((p, i) => (
            <article id={"project-" + p.id} key={p.id}>
              <Story index={i} style="tile">
                <span className="frame">
                  <Photo
                    id={p.id}
                    alt={p.alt}
                    sizes={
                      "(max-width:700px) 92vw, " +
                      (i === 0 || i === 3 || i === 4 ? "51vw" : "35vw")
                    }
                  />
                </span>
                <span className="tile-name">
                  {p.name}
                  <Icon name="diagonal" size={23} />
                </span>
                <span className="caption">
                  {rooms[p.room]} · {p.style} <span> / </span> {p.materials}
                </span>
              </Story>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
