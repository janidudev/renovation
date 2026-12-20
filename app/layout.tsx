import { Header } from "./transform/header";
import { Footer } from "./transform/editorial";
import { ScrollReveals } from "./transform/scroll-reveals";
import { site } from "@/lib/site";
import "./style.css";
import "./transform.css";

export const metadata = {
  metadataBase: new URL(site.origin),
  title: {
    default: "Transform Homes | Melbourne renovations and extensions",
    template: "%s | Transform Homes",
  },
  description:
    "Explore Melbourne kitchens, bathrooms, extensions and new homes by Transform Homes. Meet the builders and discuss your renovation.",
  openGraph: {
    title: "Transform Homes | Melbourne renovations & extensions",
    description:
      "Kitchen, bathroom and whole-home renovations in inner, northern and north-eastern Melbourne.",
    images: ["/images/transform-homes/hero/hero-kitchen.webp"],
  },
  robots: { index: false, follow: false },
  icons: {
    icon: "/images/transform-homes/brand/logos/favicon-dark-32x32.webp",
    apple: "/images/transform-homes/brand/logos/apple-touch-icon-180x180.webp",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU">
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ScrollReveals />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HomeAndConstructionBusiness",
              name: "Transform Homes",
              telephone: "03 9000 0123",
              areaServed: "Melbourne",
              address: {
                "@type": "PostalAddress",
                streetAddress: "16 Latitude Boulevard",
                addressLocality: "Thomastown",
                addressRegion: "VIC",
                addressCountry: "AU",
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
