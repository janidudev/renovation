import { Panel } from "./experience";
import { Brand, Icon, Kicker, Photo, QuoteLink, TextLink, number } from "./ui";
import { services } from "./rooms";

export function Assurances() {
  return (
    <section className="assurances" aria-label="Included in our approach">
      <ul className="wrap">
        {(["home", "quote", "plan", "managed"] as const).map((name, i) => (
          <li key={name}>
            <Icon name={name} size={31} />
            {
              [
                "In-home consultations",
                "Itemised quotations",
                "Bespoke design",
                "Project management",
              ][i]
            }
          </li>
        ))}
      </ul>
    </section>
  );
}
const materials = [
  [
    "Natural oak & walnut",
    "Compare the open, pale grain of oak with the depth of walnut. See the veneer in a full door size before choosing its direction.",
  ],
  [
    "Natural stone & marble",
    "Look at the entire slab to decide where a vein should turn a corner or continue up the splashback.",
  ],
  [
    "Travertine & porcelain tiles",
    "Set two samples beside one another with a grout swatch. The joint can change how a whole wall reads.",
  ],
  [
    "Brushed brass & matte black",
    "Bring a handle and a tap sample into the same light. A small difference in sheen becomes clearer side by side.",
  ],
];
const stages = [
  [
    "Initial enquiry",
    "Share the room, suburb, budget and what is getting in your way. Include photos if they make the problem easier to see.",
  ],
  [
    "Consultation & assessment",
    "Walk through the room with a designer. We measure the space and check access, existing services and the features you want to keep.",
  ],
  [
    "Design & materials",
    "Review the proposed layout, open doors and drawers on the plan and compare samples in your own light.",
  ],
  [
    "Quotation & approval",
    "Read the itemised scope together. Confirm allowances, exclusions, timing and how any changes will be approved.",
  ],
  [
    "Build & coordination",
    "Your project lead schedules trades and deliveries, checks progress and tells you what to expect before each visit.",
  ],
  [
    "Inspection & handover",
    "Test fittings and storage together, record any outstanding items and collect care instructions and applicable warranty documents.",
  ],
];
const questions = [
  [
    "How much does a renovation cost?",
    "Room size, joinery, access and changes to plumbing all affect the total. Try the illustrative estimator above to compare options. A site visit and agreed scope are needed to price your room.",
  ],
  [
    "How long will it take?",
    "Set aside time for design, ordering and installation. Ask for a programme that shows when the room goes out of use, when essential fittings return and which deliveries could change those dates.",
  ],
  [
    "What happens during the consultation?",
    "We walk through how you use the room, take measurements and discuss priorities, timing and budget. A list of what frustrates you is as useful as a folder of inspiration.",
  ],
  [
    "Can I stay at home during the renovation?",
    "It depends on access and which rooms will be out of use. Plan for a working bathroom, a temporary food preparation area and a route away from building work before deciding.",
  ],
  [
    "Can I choose my own materials?",
    "Yes. Bring samples, product links or images so we can review sizes, suitability, lead times and who will arrange delivery.",
  ],
  [
    "Do you manage the different trades?",
    "A project lead coordinates the sequence of trades, orders and site visits. You have one contact for questions about the programme.",
  ],
  [
    "Which areas do you service?",
    "Our concept covers ten Sydney regions, from the Northern Beaches to the Sutherland Shire. Use the suburb checker above to see the areas listed.",
  ],
  [
    "How do I receive a formal quotation?",
    "A formal quotation follows a site assessment and agreement on drawings, fixtures and scope. The online estimate is an illustration. This portfolio preview does not issue quotations.",
  ],
  [
    "What warranties are available?",
    "Coverage varies by work and product. Ask for written terms, exclusions and supplier documents before approving a quote. No warranty is offered by this concept site.",
  ],
  [
    "Can I upload photographs of my existing room?",
    "Step five lets you preview room photos, inspiration or a PDF floor plan. Only use sample files here. They stay on your device and clear when you refresh the page.",
  ],
];
function Rows({
  rows,
  numbered = false,
}: {
  rows: string[][];
  numbered?: boolean;
}) {
  return (
    <div className="rows">
      {rows.map(([q, a], i) => (
        <details key={q}>
          <summary>
            {numbered && <span>{number(i)}</span>}
            {q}
            <Icon name="plus" size={20} />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
export function Materials() {
  return (
    <section id="materials" className="wrap section-space split">
      <div className="copy">
        <Kicker>Material library</Kicker>
        <h2>
          In the <em>details.</em>
        </h2>
        <p>Compare grain, texture and sheen before you commit to a finish.</p>
        <Rows rows={materials} />
      </div>
      <div className="frame">
        <Photo
          id="materials"
          alt="Overlapping travertine, fluted walnut, brass and marble samples"
        />
      </div>
    </section>
  );
}
export function Approach() {
  return (
    <>
      <section className="wrap section-space benefits">
        <Kicker>Why Ashford</Kicker>
        <h2>
          One team, from sketch <em>to site.</em>
        </h2>
        <div className="grid md:grid-cols-3">
          {[
            [
              "A plan you can test",
              "Try the layout against a busy morning. We check the route from the kettle to the fridge and agree what’s included before you sign off.",
            ],
            [
              "A considered finish",
              "See how two materials will meet at the corner of a bench. We work through samples, edges and joins with the people who will make them.",
            ],
            [
              "A clear point of contact",
              "One project lead coordinates trades and deliveries. You know who is arriving next, what decisions are due and when your room will be ready.",
            ],
          ].map(([title, body], i) => (
            <div key={title}>
              <span>{number(i)}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="wrap split section-space process" id="process">
        <div className="copy">
          <Kicker>Our process</Kicker>
          <h2>
            How it <em>works.</em>
          </h2>
          <TextLink href="#quote">Start your brief</TextLink>
        </div>
        <Rows numbered rows={stages} />
      </section>
      <section className="stone" id="about">
        <div className="wrap section-space split about">
          <div className="frame">
            <Photo
              id="joiner"
              alt="A craftsperson using a block plane to finish the edge of an oak board"
            />
          </div>
          <div className="copy">
            <Kicker>About Ashford</Kicker>
            <h2>
              Homes are made of <em>small rituals.</em>
            </h2>
            <p>
              Where do you set the groceries down? Who needs the basin first? At
              Ashford Kitchens &amp; Bathrooms, those are the questions we start
              with.
            </p>
            <p>
              We bring spatial planning, interior design and made-to-measure
              joinery together in Sydney homes. We stay with the work through
              installation, right down to the feel of the last drawer.
            </p>
            <TextLink href="#services">Explore our services</TextLink>
          </div>
        </div>
      </section>
      <section className="testimonial wrap section-space">
        <Kicker>Homeowner stories · Sample review</Kicker>
        <blockquote>
          “We used to take turns in the kitchen. Now one of us can cook while
          the other unpacks the shopping, and the kids still have somewhere to
          sit.”
        </blockquote>
        <p>Alex · Balmain · Kitchen renovation</p>
        <small>Fictional testimonial for demonstration only</small>
      </section>
    </>
  );
}
const guides = [
  [
    "Planning",
    "What goes into a kitchen quote?",
    "kitchen-detail",
    "Separate the work into three lists. Start with the parts built to fit the room, including the cabinets, benchtop and splashback. Note the finish inside the drawers as well as the doors.",
    "Next, list appliances by model. Check whether delivery, removal and connection appear alongside the price for the appliance itself.",
    "Finally, compare site work. Ask about protection, demolition, waste, floor repairs and painting. A low allowance on one line can change the total once selections are made.",
  ],
  [
    "Materials",
    "Choosing a benchtop in real light",
    "materials",
    "Take your two favourite samples home. Hold each one horizontally at bench height, then stand a splashback sample up behind it.",
    "Look again after sunset with the task lights on. A warm lamp can emphasise the honey tones in oak or shift the white in a stone surface.",
    "For a veined slab, ask to see the cutting plan. Mark the sink and cooktop openings so you know which parts of the pattern will remain.",
  ],
  [
    "Layouts",
    "More room in a small bathroom",
    "bathroom-detail",
    "Draw the room to scale and mark the door swing and the space needed to step out of the shower. Include the towel rail and any projecting handles.",
    "Mock up the depth of your preferred vanity with a cardboard box. Test the passage with a drawer pulled all the way out.",
    "Look at the wall above the basin. A recessed mirror cabinet can take bottles off the bench and let you choose a shallower vanity.",
  ],
];
export function Journal() {
  return (
    <>
      <section id="guides" className="stone">
        <div className="wrap section-space">
          <Kicker>Renovation insights</Kicker>
          <h2>
            Studio <em>notes.</em>
          </h2>
          <div className="guides grid md:grid-cols-3">
            {guides.map(([category, title, image, ...paragraphs]) => (
              <article key={title}>
                <Panel
                  title={title}
                  className="tile"
                  button={
                    <>
                      <span className="frame">
                        <Photo
                          id={image}
                          sizes="(max-width:768px) 90vw, 28vw"
                        />
                      </span>
                      <span className="tag">{category}</span>
                      <span className="tile-name">
                        {title}
                        <Icon name="diagonal" />
                      </span>
                    </>
                  }
                >
                  <div className="pad guide">
                    <Kicker>{category}</Kicker>
                    <h2>{title}</h2>
                    {paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </Panel>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="faq" className="wrap section-space split process">
        <div className="copy">
          <Kicker>Frequently asked questions</Kicker>
          <h2>
            Before you <em>begin.</em>
          </h2>
        </div>
        <Rows rows={questions} />
      </section>
    </>
  );
}
export function Closing() {
  return (
    <>
      <section className="closing relative isolate" id="contact">
        <Photo id="bronte" alt="" sizes="100vw" />
        <div className="wrap relative">
          <Kicker>Get in touch</Kicker>
          <h2>
            Let’s talk about <em>your space.</em>
          </h2>
          <div className="actions">
            <QuoteLink light />
            <Panel
              title="Contact the team"
              className="text-link"
              button={
                <>
                  Contact the Team <Icon name="diagonal" />
                </>
              }
            >
              <div className="pad guide">
                <Kicker>Contact</Kicker>
                <h2>Meet at home.</h2>
                <p>
                  In-home design consultations across Sydney are by appointment.
                  Start with your room, suburb and ideas for the space.
                </p>
                <p>
                  Ashford is a fictional studio. There is no staffed inbox,
                  phone number or booking calendar.
                </p>
                <a className="action" href="#quote">
                  Preview a quote <Icon />
                </a>
              </div>
            </Panel>
          </div>
        </div>
      </section>
    </>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-cols">
          <div>
            <Brand />
            <p>
              Kitchen, bathroom and laundry renovations and bespoke joinery
              across Sydney.
            </p>
          </div>
          <div>
            <h3>Services</h3>
            {services.map((s, i) => (
              <a href={"#service-" + i} key={s.name}>
                {s.name}
              </a>
            ))}
          </div>
          <div>
            <h3>Explore</h3>
            <a href="#projects">Projects</a>
            <a href="#compare">Before &amp; after</a>
            <a href="#studio">Design Studio</a>
            <a href="#costs">Renovation costs</a>
            <a href="#guides">Renovation guides</a>
          </div>
          <div>
            <h3>Contact</h3>
            <a href="#areas">Sydney service areas</a>
            <a href="#quote">Request a quote</a>
            <a href="#faq">FAQs</a>
            <p>Consultations by appointment</p>
          </div>
        </div>
        <div className="fine-print">
          <span>
            © {new Date().getFullYear()} Ashford Kitchens &amp; Bathrooms · A
            concept by JaniduDev Studio
          </span>
          <Panel title="Privacy" button="Privacy policy">
            <div className="pad guide">
              <h2>Privacy</h2>
              <p>
                This demo processes your selections and attachments in browser
                memory. Nothing in the quote form is sent to a business. Reload
                to clear the preview. Use only sample information.
              </p>
            </div>
          </Panel>
          <Panel title="Terms" button="Terms & conditions">
            <div className="pad guide">
              <h2>Terms</h2>
              <p>
                This portfolio demonstrates a fictional renovation studio. All
                project images are generated concepts. Estimates and service
                areas are examples only. No orders, bookings or agreements can
                be made here.
              </p>
            </div>
          </Panel>
          <a href="#home">
            Back to top <Icon className="-rotate-90" size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
