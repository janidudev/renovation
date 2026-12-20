import { site } from "@/lib/site";
import { Icon, Photo } from "./home/ui";
import { photoUrl } from "./home/photos";
import { services, slugs, projects } from "./home/content";
export type Params = { params: Promise<{ slug: string }> };
export function meta(
  path: string,
  title: string,
  description: string,
  img = "mosman",
) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      images: [photoUrl(img)],
    },
  };
}
export function Head({
  title,
  text,
  parent,
  img,
  room,
  project,
}: {
  title: string;
  text: string;
  parent?: [string, string];
  img?: string;
  room?: number;
  project?: string;
}) {
  return (
    <div className="frame">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              ["Home", "/"],
              ...(parent ? [parent] : []),
              [title, ""],
            ].map(([name, path], i) => ({
              "@type": "ListItem",
              position: i + 1,
              name,
              item: path ? new URL(path, site.origin).href : undefined,
            })),
          }),
        }}
      />
      <div className="crumb">
        <a href="/">Home</a> /{" "}
        {parent && (
          <>
            <a href={parent[1]}>{parent[0]}</a> /{" "}
          </>
        )}
        {title}
      </div>
      <div className={img ? "feature" : "page-head"}>
        <div>
          {img && (
            <div className="eyebrow">
              {project ? "Concept project" : "Sydney • Design & build"}
            </div>
          )}
          <h1>{title}</h1>
          <p>{text}</p>
          {room !== undefined && (
            <a
              className="btn"
              href={
                "/enquire?service=" +
                slugs[room] +
                (project ? "&project=" + project : "")
              }
            >
              {project ? "Request a similar renovation" : "Request a quote"}{" "}
              <Icon />
            </a>
          )}
        </div>
        {img && (
          <div className="feature-image">
            <Photo
              img={img}
              alt={
                projects.find((p) => p.img + "-detail" === img)?.detailAlt ??
                projects.find((p) => p.img === img)?.alt ??
                (
                  {
                    detail: "Fluted oak cabinetry under a veined stone bench",
                    samples: "Stone, metal and timber samples in natural light",
                    designer:
                      "Designer drawing a kitchen plan beside timber samples",
                  } as Record<string, string>
                )[img] ??
                services.find((_, i) => img === "service" + i)?.[3] ??
                title
              }
            />
          </div>
        )}
      </div>
    </div>
  );
}
export function Reading({
  title,
  label,
  rows,
}: {
  title: string;
  label: string;
  rows: string[][];
}) {
  return (
    <section className="frame split block-space reading">
      <div className="intro" data-reveal>
        <div className="eyebrow">{label}</div>
        <h2>{title}</h2>
      </div>
      <div>
        {rows.map(([h, p]) => (
          <div key={h} data-reveal="fade">
            <h3>{h}</h3>
            <p>{p}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
export function Related({ room }: { room: number }) {
  return (
    <section className="frame block-space split">
      <h2 data-reveal>Other services</h2>
      <div className="directory">
        {services.map(
          ([name], i) =>
            i !== room && (
              <a key={i} href={"/services/" + slugs[i]}>
                {name}
                <Icon name="up" />
              </a>
            ),
        )}
      </div>
    </section>
  );
}
