import { areas, projects } from "@/lib/transform";
import { notFound } from "next/navigation";
import { Title, Picture, ContactBlock } from "../../transform/editorial";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.toLowerCase() }));
}
async function area({ params }: Props) {
  const { slug } = await params;
  return areas.find((a) => a.toLowerCase() === slug) ?? notFound();
}
export async function generateMetadata(p: Props) {
  return { title: "Renovating in " + (await area(p)) };
}
export default async function Page(p: Props) {
  const name = await area(p),
    home = projects.find((x) => x.location.startsWith(name));
  return (
    <>
      <Title
        label="Melbourne service areas"
        title={"Renovating in " + name}
        text="Tell us where your home is and what you would like to change. The team can review the address and talk through the next steps."
      />
      {home && (
        <section className="wrap spread section-space lined">
          <div className="photo" data-reveal>
            <Picture file={home.cover} alt={home.name} />
          </div>
          <div data-reveal>
            <small>{home.category}</small>
            <h2>{home.name}</h2>
            <p>{home.story}</p>
            <a className="under" href={"/projects/" + home.slug}>
              Explore local project ↗
            </a>
          </div>
        </section>
      )}
      <ContactBlock />
    </>
  );
}
