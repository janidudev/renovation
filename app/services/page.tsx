import { Title, ServiceGrid, ContactBlock } from "../transform/editorial";
export const metadata = {
  title: "Our services",
  description:
    "Explore kitchens, bathrooms, renovations, extensions and new homes in Melbourne.",
};
export default function Page() {
  return (
    <>
      <Title
        label="Design and build · Melbourne"
        title="Our services."
        text="From targeted kitchen and bathroom renovations to seamless home extensions and custom new builds — each project is planned around how your household actually lives, with clear pricing and owner-led supervision from start to handover."
      />
      <ServiceGrid showHeading={false} />
      <ContactBlock />
    </>
  );
}
