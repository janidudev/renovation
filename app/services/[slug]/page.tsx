import { notFound } from "next/navigation";
import { services, projects, root } from "@/lib/transform";
import { Title, Picture, FAQ, ContactBlock } from "../../transform/editorial";
export const revalidate = 900;
export const dynamicParams = false;
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
async function service({ params }: Props) {
  const { slug } = await params;
  return services.find((s) => s.slug === slug) ?? notFound();
}
export async function generateMetadata(p: Props) {
  const s = await service(p);
  return {
    title: s.title,
    description: s.text,
    openGraph: {
      title: s.title,
      description: s.text,
      images: [root + s.photo],
    },
  };
}
export default async function Page(props: Props) {
  const s = await service(props),
    p = projects.find((p) => p.slug === s.project)!;
  return (
    <>
      <Title label="Design & build · Melbourne" title={s.title} text={s.text} />
      <div className="wrap panoramic photo">
        <Picture file={s.photo} alt={s.alt} sizes="92vw" priority />
      </div>
      <section className="wrap section-space spread">
        <div data-reveal>
          <small>Planning your project</small>
          <h2>Where to begin.</h2>
          <a className="action" href={"/enquire?service=" + s.slug}>
            Discuss your renovation ↗
          </a>
        </div>
        <ol data-reveal-group>
          {s.points.map((t, i) => (
            <li key={t}>
              <small>0{i + 1}</small>
              <p>{t}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="wrap spread section-space lined">
        <div className="photo" data-reveal>
          <Picture file={p.cover} alt={p.name} />
        </div>
        <div data-reveal>
          <small>Related project</small>
          <h2>{p.name}</h2>
          <p>{p.story}</p>
          <a className="under" href={"/projects/" + p.slug}>
            View project ↗
          </a>
        </div>
      </section>
      <FAQ />
      <ContactBlock />
    </>
  );
}
