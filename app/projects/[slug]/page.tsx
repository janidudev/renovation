import { notFound } from "next/navigation";
import { projects, root, caption } from "@/lib/transform";
import { Title, Picture, SectionTitle, ContactBlock } from "../../transform/editorial";
import { Gallery } from "../../transform/gallery";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
async function project({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await project(props);
  return {
    title: p.name,
    description: p.story,
    openGraph: { title: p.name, images: [root + p.cover] },
  };
}
export default async function Page(props: Props) {
  const p = await project(props);
  return (
    <>
      <Title
        label={p.location + " · " + p.category}
        title={p.name}
        text={p.story}
      />
      <div className="photo panoramic wrap">
        <Picture file={p.cover} alt={p.name} sizes="92vw" priority />
      </div>
      <section className="wrap section-space">
        <SectionTitle
          label="Project gallery"
          title="Inside the project."
          href={"/enquire?project=" + encodeURIComponent(p.name)}
          link="Discuss a similar project"
        />
        <Gallery
          frames={p.photos.map((f) => ({ src: root + f, alt: caption(f) }))}
        />
      </section>
      <ContactBlock />
    </>
  );
}
