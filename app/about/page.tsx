import {
  Title,
  People,
  Picture,
  TeamSection,
  AccreditationsSection,
  ContactBlock,
} from "../transform/editorial";

export const metadata = {
  title: "About the team",
  description: "Meet the Melbourne builders behind Transform Homes.",
};

export default function Page() {
  return (
    <>
      <Title
        label="Our studio"
        title="The people who build your home."
        text="Owner-led design and construction across inner, northern and north-eastern Melbourne since 2006."
      />
      <People showLeadership={false} />
      <section className="wrap section-space">
        <div className="photo panoramic photo-team-group">
          <Picture
            file="team/team-group.webp"
            alt="The Transform Homes team outside their Thomastown premises"
            sizes="92vw"
          />
        </div>
      </section>
      <TeamSection />
      <AccreditationsSection />
      <ContactBlock />
    </>
  );
}
