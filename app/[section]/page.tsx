import { notFound } from "next/navigation";
import { pages } from "../pages";
import {
  Title,
  Works,
  Process,
  ProcessDetailed,
  FAQ,
  ContactBlock,
  Journal,
  Interiors,
} from "../transform/editorial";
import { Studio, Estimator } from "../home/planning";
import { areas } from "@/lib/transform";
import { live } from "@/lib/delivery";

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(pages).map((section) => ({ section }));
}
type Props = { params: Promise<{ section: string }> };
export async function generateMetadata({ params }: Props) {
  const [title, description] = pages[(await params).section] ?? notFound();
  return { title, description, openGraph: { title, description } };
}

export default async function Page({ params }: Props) {
  const { section } = await params;
  const [title, text] = pages[section] ?? notFound();
  const content: Record<string, React.ReactNode> = {
    projects: (
      <>
        <Works all />
        <ContactBlock />
      </>
    ),
    process: (
      <>
        <Process />
        <ProcessDetailed />
        <ContactBlock />
      </>
    ),
    guides: (
      <>
        <Journal all />
        <ContactBlock />
      </>
    ),
    faq: (
      <>
        <FAQ />
        <ContactBlock />
      </>
    ),
    contact: <ContactBlock />,
    "before-and-after": (
      <>
        <Interiors />
        <ContactBlock />
      </>
    ),
    "design-studio": <Studio />,
    "renovation-costs": <Estimator />,
    "service-areas": (
      <>
        <div className="wrap regions section-space" data-reveal-group>
          {areas.map((a) => (
            <a
              className="area-chip"
              key={a}
              href={"/service-areas/" + a.toLowerCase()}
            >
              <span>{a}</span>
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
        <ContactBlock />
      </>
    ),
    privacy: (
      <article className="article section-space" data-reveal>
        <h2>Your enquiry details</h2>
        <p>
          {live
            ? "Submitting an enquiry shares the details you enter with the configured project team so they can respond."
            : "The demonstration form keeps what you type in browser memory. It clears when you leave and sends no enquiry."}
        </p>
        <p>
          Planning selections may appear in the address bar when you add them to
          an enquiry. Hosting services may retain technical request logs.
        </p>
      </article>
    ),
    terms: (
      <article className="article section-space" data-reveal>
        <h2>Private design concept</h2>
        <p>
          This independent proposal uses Transform Homes photography and
          branding for private review. Project photographs belong to their
          respective rights holders. Budget and palette tools are illustrative
          planning aids.
        </p>
      </article>
    ),
  };
  return (
    <>
      <Title label="Transform Homes" title={title} text={text} />
      {content[section]}
    </>
  );
}
