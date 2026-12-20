import { Photo, Icon, Logo } from "./home/ui";
import { services, slugs, guideSlugs } from "./home/content";
const journey = [
  [
    "Your project brief",
    "Share your suburb, the rooms involved and what you hope to spend. A few photos help us understand the space.",
  ],
  [
    "Consultation & assessment",
    "Walk through the room together, take measurements and flag access, existing services and any building restrictions.",
  ],
  [
    "Design & finishes",
    "Compare layout options, then bring samples home to see how the timber, stone and fittings look in your light.",
  ],
  [
    "Quotation & approval",
    "Review an itemised scope with allowances, exclusions and a proposed schedule before you commit.",
  ],
  [
    "Renovation & coordination",
    "A project lead schedules trades and deliveries, keeps you updated and checks any changes with you first.",
  ],
  [
    "Inspection & handover",
    "Walk through the work, record items that need attention and collect the care instructions for your new surfaces and fittings.",
  ],
];
const faqs = [
  [
    "How much will my renovation cost?",
    "Size, access, cabinetry and relocated services all affect the cost. Try the illustrative calculator on the Renovation Costs page to compare scenarios before arranging a site assessment.",
  ],
  [
    "How long will the work take?",
    "Separate design and ordering time from the days your room will be out of use. The build schedule depends on trade availability, custom fabrication and the condition of the room.",
  ],
  [
    "What happens at a consultation?",
    "We measure the space and talk through your daily routines, frustrations, budget and wish list. Bring any plans or saved images that explain your ideas.",
  ],
  [
    "Can I stay at home during the work?",
    "That depends on access to a working bathroom, cooking facilities and separation from the work zone. Agree on a plan for interruptions and any time away before the build.",
  ],
  [
    "Can I choose my own materials?",
    "Yes. Bring your preferred samples or products so we can check dimensions, suitability and lead times together.",
  ],
  [
    "Who coordinates the trades?",
    "One project lead sequences the trades and confirms when deliveries and inspections should happen.",
  ],
  [
    "Which areas do you service?",
    "The concept covers ten Sydney regions, from the Northern Beaches to Sutherland Shire. Use the Service Areas checker for selected examples.",
  ],
  [
    "How do I get a formal quotation?",
    "A formal quotation follows a site visit and agreement on the plans, materials, inclusions and exclusions. This portfolio preview does not issue quotations.",
  ],
  [
    "Can I plan more than one room?",
    "Choose Whole home in the enquiry form. List the rooms in priority order, including any that need to stay in use while work is under way.",
  ],
  [
    "What warranties are available?",
    "Ask for the workmanship terms and individual manufacturer warranties in writing before accepting a quote. No warranty is offered by this demonstration.",
  ],
  [
    "Can I include photos of the room?",
    "Step five lets you preview images and PDF plans. Use sample files only. They stay in this browser tab.",
  ],
];
export const guides = [
  [
    "Kitchen planning",
    "How to read a kitchen quote",
    "mosman-detail",
    "Put the quotes side by side and highlight what each includes. Check demolition, disposal, appliance installation, plumbing, electrical work and making good adjacent walls or floors.",
    "Compare the joinery schedules drawer by drawer. Ask which hardware and internal fittings are included. Mark any allowances that could change when you choose a finish.",
  ],
  [
    "Materials",
    "Choosing a benchtop for daily use",
    "detail",
    "Start with what lands on your bench each day. If coffee rings or marks will bother you, ask for care instructions and test an offcut before choosing natural stone.",
    "Take a sample home. Look at it horizontally beside the cabinet colour at breakfast and again under your evening lighting. For strong veining, ask where joins will fall.",
  ],
  [
    "Bathrooms",
    "Finding space in a small bathroom",
    "glebe-detail",
    "Trace the door swing and the space you need to stand at the basin on a measured plan. Open the vanity drawers on paper too. A shallow drawer can be more useful than a deeper one that hits a door.",
    "Look for storage at eye level behind the mirror. A recessed cabinet can put daily items within reach and leave the basin clear without taking up floor space.",
  ],
  [
    "Kitchens",
    "Island, galley or peninsula?",
    "manly",
    "Start with the route from the front door to the fridge. Draw that line across your floor plan, then add the routes to the sink and the table. An island that cuts through all three deserves another look.",
    "A galley keeps the working zones close but can be hard to share. A peninsula gives you seating without needing a second walkway. Mark both options with tape and walk through carrying a full basket.",
    "Test the pinch points",
    "Can you draw the kitchen with every appliance door open? Check whether someone can pass behind the person loading the dishwasher and whether a stool blocks the pantry.",
  ],
  [
    "Bathrooms",
    "What changes a bathroom budget?",
    "bronte",
    "Two bathrooms of the same size can cost quite different amounts. Start with the work beneath the surfaces. Moving a waste point or repairing a damaged floor can affect several trades at once.",
    "Make a list of decisions that affect installation time. Mosaic sheets, wall niches and custom screens need more detailed set-out than a simple tiled wall. Price these individually so you can choose where to spend.",
    "Separate the upgrades",
    "What is included if the floor underneath the old tiles needs repair? Ask how the scope will be documented and priced before extra work begins.",
  ],
  [
    "Scheduling",
    "Planning time without a kitchen",
    "designer",
    "Build two calendars. One covers drawings, decisions and ordering. The other starts on the day the old kitchen comes out and ends when you can cook in the new one.",
    "Mark the dates for cabinet delivery, installation, final stone measurements and connection of appliances. A delay in the first can move the rest. Agree on when the old kitchen can safely be removed.",
    "Work backwards from installation",
    "Which items must be on site before demolition? Ask for a date to review supplier confirmations together and decide where to set up a temporary meal preparation area.",
  ],
  [
    "Apartments",
    "Preparing for an apartment renovation",
    "service1",
    "Measure the path from the loading area to your front door. A vanity that fits the wall may still be too large for the lift or the turn into the hallway.",
    "Ask the building manager for delivery windows, lift booking instructions, floor protection requirements and the process for reviewing plans. Include those details with your initial room measurements.",
    "Document access early",
    "Who books building access and handles common-area protection? Confirm how water interruptions are coordinated and where materials can wait between deliveries.",
  ],
  [
    "Materials",
    "Comparing tiles in your own light",
    "samples",
    "Look at several tiles together. One sample can hide colour changes across a batch and gives little sense of how often the printed pattern repeats.",
    "Stand the wall tile upright and lay the floor sample flat. View them beside your vanity finish in daylight and under the planned lights. Add grout samples before deciding whether you want the grid to stand out.",
    "Make a small sample board",
    "Where will the cut tiles land? Ask for a set-out that includes the shower niche, window and doorway so you can compare joint lines before ordering.",
  ],
];
export function Accordion({ items }: { items: string[][] }) {
  return (
    <div>
      {items.map(([title, answer], i) => (
        <details
          key={title}
          data-reveal={items === journey ? "fade" : undefined}
        >
          <summary>
            {items === journey && <span className="micro">0{i + 1}</span>}
            {title}
          </summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
export function Services({ compact = false }: { compact?: boolean }) {
  return (
    <section className="frame block-space" id="services">
      <div className="eyebrow">
        {compact
          ? "Forma Living Renovations · Portfolio concept"
          : "Our services"}
      </div>
      <h2 data-reveal>Spaces we renovate</h2>
      <div className="service-grid">
        {services
          .slice(0, compact ? 4 : undefined)
          .map(([title, desc, , alt], i) => (
            <article key={title} id={"service-" + i} data-reveal>
              <a className="tile" href={"/services/" + slugs[i]}>
                <span className="image">
                  <Photo
                    img={"service" + i}
                    alt={alt}
                    sizes="(max-width:540px) 91vw, (max-width:1000px) 44vw, 23vw"
                  />
                </span>
                <span className="title">
                  {title}
                  <Icon name="up" />
                </span>
              </a>
              <p>{desc}</p>
            </article>
          ))}
      </div>
    </section>
  );
}

export function Materials() {
  return (
    <section className="frame split block-space" id="materials">
      <div className="intro" data-reveal>
        <div className="eyebrow">Material library</div>
        <h2>In the details</h2>
        <p>
          Run a hand over natural oak and walnut. Hold brushed brass beside
          matte black hardware. The right combination often comes down to how a
          surface feels in use.
        </p>
        <p>
          We compare the movement in natural stone, from veined marble to banded
          travertine, with the quieter pattern of porcelain tiles.
        </p>
        <a className="text-link" href="#studio">
          Compare finishes <Icon name="up" size={17} />
        </a>
      </div>
      <div className="relative aspect-[3/2]" data-reveal="fade">
        <Photo
          img="samples"
          alt="Oak, walnut, stone, porcelain and metal samples arranged in daylight"
        />
      </div>
    </section>
  );
}

export function Why({ compact = false }: { compact?: boolean }) {
  return (
    <section className="frame block-space split" id="why">
      <div className="intro" data-reveal>
        <div className="eyebrow">Why Forma Living</div>
        <h2>
          {compact ? "From sketch to site" : "One team, from sketch to site"}
        </h2>
      </div>
      <div className="reasons" data-reveal>
        {[
          [
            "A plan for daily life",
            "Your routines shape the layout, from the height of a shelf to where the school bags land.",
          ],
          [
            "An itemised scope",
            "See what’s included, what you supply and which selections could affect the price.",
          ],
          [
            "Samples in your light",
            "Check the grain, sheen and edge of each material beside your own floors, in morning and evening light.",
          ],
          [
            "A clear point of contact",
            "One person coordinates the trades and keeps you informed about access, progress and decisions.",
          ],
        ].map(([name, copy]) => (
          <div key={name}>
            <h3>{name}</h3>
            {!compact && <p>{copy}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="frame split block-space" id="process">
      <div className="intro">
        <div className="eyebrow">How it works</div>
        <h2 data-reveal>The renovation process</h2>
      </div>
      <Accordion items={journey} />
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="stone">
      <div className="frame split reverse block-space">
        <div className="intro" data-reveal>
          <div className="eyebrow">About Forma Living</div>
          <h2>Designed around your day</h2>
          <p>
            Who makes the first coffee? Where do the towels dry? Before we draw
            a floor plan, we ask you to walk us through an ordinary day at home.
          </p>
          <p>
            A busy hallway might need a bench where children can take off their
            shoes. A kitchen might need a second way in. We trace those small
            moments on the plan before choosing finishes.
          </p>
          <a className="text-link" href="/enquire">
            Discuss your space <Icon name="up" size={17} />
          </a>
        </div>
        <div className="relative aspect-[3/2]" data-reveal="fade">
          <Photo
            img="designer"
            alt="A designer comparing a timber sample with a kitchen drawing"
          />
        </div>
      </div>
    </section>
  );
}

export function Guides({ limit = guides.length }: { limit?: number }) {
  return (
    <section id="guides" className="frame block-space">
      <div className="eyebrow">Renovation insights</div>
      <h2 data-reveal>Notes for homeowners</h2>
      <div className="project-grid">
        {guides.slice(0, limit).map(([category, title, img], i) => (
          <a
            key={title}
            className="tile"
            href={"/guides/" + guideSlugs[i]}
            data-reveal
          >
            <span className="image">
              <Photo img={img} alt="" sizes="(max-width:760px) 91vw, 31vw" />
            </span>
            <span className="micro">{category}</span>
            <span className="title">
              {title}
              <Icon name="up" />
            </span>
          </a>
        ))}
      </div>
      {limit < guides.length && (
        <a className="text-link guide-index-link" href="/guides">
          Browse all guides
        </a>
      )}
    </section>
  );
}

export function Faq() {
  return (
    <section className="frame split block-space" id="faq">
      <div className="intro">
        <div className="eyebrow">FAQ</div>
        <h2 data-reveal>Common questions</h2>
      </div>
      <Accordion items={faqs} />
    </section>
  );
}
export function Footer() {
  return (
    <footer id="contact" className="dark">
      <div className="frame">
        <div className="closing">
          <h2 data-reveal="fade">Let’s talk about your home.</h2>
          <div className="actions">
            <a className="btn" href="/enquire">
              Request a Quote <Icon />
            </a>
            <a className="text-link" href="/contact">
              Contact the Team <Icon name="up" size={17} />
            </a>
          </div>
        </div>
        <div className="foot-grid">
          <div>
            <Logo />
            <p>
              Sydney home renovations, from a single room to the whole house.
            </p>
          </div>
          <div>
            <h3>Services</h3>
            {services.map(([name], i) => (
              <a key={name} href={"/services/" + slugs[i]}>
                {name}
              </a>
            ))}
          </div>
          <div>
            <h3>Explore</h3>
            <a href="/projects">Projects</a>
            <a href="/before-and-after">Before &amp; after</a>
            <a href="/design-studio">Design Studio</a>
            <a href="/renovation-costs">Renovation costs</a>
            <a href="/guides">Guides</a>
          </div>
          <div>
            <h3>Contact</h3>
            <a href="/service-areas">Sydney service areas</a>
            <a href="/process">Our process</a>
            <a href="/faq">FAQ</a>
            <a href="/enquire">Prepare a quote brief</a>
          </div>
        </div>
        <div className="bottom">
          <span>
            © {new Date().getFullYear()} Forma Living Renovations · An
            independent portfolio concept by JaniduDev Studio
          </span>
          {["Privacy", "Terms"].map((title, i) => (
            <a key={title} href={i ? "/terms" : "/privacy"}>
              {title}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
