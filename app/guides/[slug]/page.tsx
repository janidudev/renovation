import { notFound } from "next/navigation";
import { guideSlugs } from "../../home/content";
import { guidePhotos, guideAlt, root } from "@/lib/transform";
import { guides } from "@/lib/transform-guides";
import { Title, Picture } from "../../transform/editorial";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return guideSlugs.map((slug) => ({ slug }));
}
async function index({ params }: Props) {
  const i = guideSlugs.indexOf((await params).slug);
  return i < 0 ? notFound() : i;
}
export async function generateMetadata(p: Props) {
  const i = await index(p);
  return {
    title: guides[i][1],
    description: guides[i][3],
    openGraph: { title: guides[i][1], images: [root + guidePhotos[i]] },
  };
}
export default async function Page(p: Props) {
  const i = await index(p),
    g = guides[i];
  return (
    <>
      <Title label={"Journal · " + g[0]} title={g[1]} />
      <div className="wrap panoramic photo">
        <Picture
          file={guidePhotos[i]}
          alt={guideAlt[i]}
          priority
          sizes="92vw"
        />
      </div>
      <article className="article section-space" data-reveal>
        <p>{g[3]}</p>
        <h2>{g[5] || "Before you decide"}</h2>
        <p>{g[4]}</p>
        {g[6] && <p>{g[6]}</p>}
        <a className="under" href="/guides">
          Back to the journal ↗
        </a>
      </article>
    </>
  );
}
