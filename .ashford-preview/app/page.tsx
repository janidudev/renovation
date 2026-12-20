import type { Metadata } from "next";
import { Header, Hero } from "./home/header";
import { Experience } from "./home/experience";
import { Services, Projects } from "./home/gallery";
import { Compare, Studio } from "./home/explore";
import { Areas, Costs } from "./home/planning";
import {
  Assurances,
  Materials,
  Approach,
  Journal,
  Closing,
  Footer,
} from "./home/editorial";
import { Quote } from "./home/quote";
const title =
  "Sydney Kitchen & Bathroom Renovations | Ashford Kitchens & Bathrooms";
const description =
  "Explore Ashford’s Sydney kitchen, bathroom, laundry and custom joinery concepts. Compare finishes, estimate a renovation budget and prepare a design brief.";
export const metadata: Metadata = {
  icons: { icon: "/ashford/icon.svg" },
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_AU",
    title,
    description,
    url: "/",
    images: [
      { url: "/ashford/mosman.webp", alt: "Mosman House kitchen concept" },
    ],
  },
};
export default function Home() {
  return (
    <Experience>
      <link rel="preload" as="image" type="image/avif" href="/ashford/mosman-mobile.avif" media="(max-width: 700px)" fetchPriority="high"/>
      <link rel="preload" as="image" type="image/avif" href="/ashford/mosman.avif" media="(width > 700px)" fetchPriority="high"/>
      <Header />
      <main id="main">
        <Hero />
        <Assurances />
        <Services />
        <Projects />
        <Compare />
        <Studio />
        <Materials />
        <Costs />
        <Approach />
        <Areas />
        <Journal />
        <Quote />
        <Closing />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Ashford Kitchens & Bathrooms",
            description:
              "A fictional Sydney renovation studio concept by JaniduDev Studio.",
            inLanguage: "en-AU",
          }),
        }}
      />
    </Experience>
  );
}
