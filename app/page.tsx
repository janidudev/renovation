import {
  Hero,
  TrustBar,
  ServiceGrid,
  Works,
  Experience,
  Interiors,
  Process,
  People,
  Testimonial,
  Journal,
  FAQ,
  ContactBlock,
} from "./transform/editorial";
export const metadata = { alternates: { canonical: "/" } };
export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServiceGrid />
      <Works />
      <Experience />
      <Interiors />
      <Process />
      <People />
      <Testimonial />
      <Journal />
      <FAQ />
      <ContactBlock />
    </>
  );
}
