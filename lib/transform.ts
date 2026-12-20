import captions from "./transform-captions.json";
import projects from "./transform-projects.json";
export { projects };
export const root = "/images/transform-homes/";

export const services = [
  {
    slug: "kitchen-renovations",
    title: "Kitchen renovations",
    scope: "Layouts, custom joinery & stone",
    photo: "services/designbuild.webp",
    alt: "Timber cabinetry and a long marble island opening to the terrace",
    text: "A kitchen shaped around the way you cook, gather and move through the house.",
    points: [
      "Walk through a busy evening and locate the places where preparation, storage and circulation compete.",
      "Compare island and wall layouts against appliance doors, seating and the path outdoors.",
      "Review cabinet internals, benchtop joins and task lighting alongside the working drawings.",
    ],
    project: "eltham-1",
  },
  {
    slug: "bathroom-renovations",
    title: "Bathroom renovations",
    scope: "Wet areas, vanities & daylight",
    photo: "services/bathroom2-page-secondary-image.webp",
    alt: "Brass wall-mounted tap above a curved basin",
    text: "Considered layouts, tactile finishes and a place for the things you reach for every morning.",
    points: [
      "Map the door swing, shower entry and the space in front of the basin.",
      "Consider where towels dry, which toiletries need storage and how daylight reaches the mirror.",
      "Discuss access to alternative facilities and the sequence from strip-out to the final fittings.",
    ],
    project: "preston-1",
  },
  {
    slug: "home-renovations",
    title: "Home renovations",
    scope: "Whole-home & heritage updates",
    photo: "services/service-page-secondary-image.webp",
    alt: "Established Melbourne home behind a leafy front garden",
    text: "Keep the parts of your home you love and rethink the rooms that no longer serve you.",
    points: [
      "Identify the character and materials worth keeping before choosing what to open up.",
      "Look at sightlines between existing rooms and the way sunlight moves through the house.",
      "Discuss which spaces can remain in use and how work may be staged.",
    ],
    project: "princes-hill-1",
  },
  {
    slug: "home-extensions",
    title: "Home extensions",
    scope: "Additions & indoor–outdoor living",
    photo: "services/renovationsextensions.webp",
    alt: "Covered timber deck connected to the kitchen through sliding doors",
    text: "More room to live, with a thoughtful connection between the original house and the garden.",
    points: [
      "Begin with what extra space will let your household do.",
      "Explore how the new roofline, windows and materials meet the existing home.",
      "Review the connection to the garden alongside the indoor layout.",
    ],
    project: "ivanhoe-1",
  },
  {
    slug: "new-home-builds",
    title: "New home builds",
    scope: "Ground-up architectural residences",
    photo: "projects/montmorency-1/02-staircase-with-built-in-office-shelving.webp",
    alt: "Architectural timber staircase with built-in office shelving and copper uprights in Montmorency",
    text: "A home designed from the ground up around your site, your household and your plans.",
    points: [
      "Bring your site details and talk through your priorities for daily living.",
      "Consider orientation, access and the relationship between shared and private rooms.",
      "Resolve plans, engineering and selections before the detailed proposal.",
    ],
    project: "montmorency-1",
  },
];

export const steps = [
  [
    "Discovery",
    "Meet Greg or Clive to discuss the site, your household, budget and brief.",
    "process/step-1.webp",
    "Builder and homeowner standing inside timber framing during early construction",
  ],
  [
    "Preliminary estimate",
    "Review an early estimate before committing to detailed design.",
    "process/step-2.webp",
    "Greg reviewing architectural drawings at a table with a homeowner",
  ],
  [
    "Design and selections",
    "Resolve drawings, materials, fixtures and the documentation for approvals.",
    "process/step-3.webp",
    "Reviewing finishes, colour swatches and project documentation together",
  ],
  [
    "Proposal and agreement",
    "Review the fixed-price proposal, agreed scope and construction schedule.",
    "process/step-4.webp",
    "Directors reviewing construction schedules and project specifications in the office",
  ],
  [
    "Construction",
    "Follow the build with your project manager, scheduled updates and site meetings.",
    "process/step-5.webp",
    "Builders reviewing architectural plans together on site",
  ],
  [
    "Handover",
    "Walk through the finished home together and discuss its care and maintenance.",
    "process/step-6.webp",
    "Finished timber staircase and vertical joinery detail at handover",
  ],
] as const;

export const questions = [
  [
    "Where do you build?",
    "The team works across inner, northern and north-eastern Melbourne. Share your suburb so the team can confirm your address.",
  ],
  [
    "Can I bring my own plans?",
    "Yes. Bring the drawings to discovery so the team can review your objectives and identify what still needs to be documented.",
  ],
  [
    "When will I receive a price and schedule?",
    "An early estimate follows discovery. The detailed proposal and schedule follow the drawings, selections and specifications.",
  ],
  [
    "How do I stay involved during construction?",
    "Your project manager coordinates progress updates and arranges site visits. Discuss access and any periods away before work starts.",
  ],
  [
    "How do fixed-price contracts work?",
    "Once drawings, engineering and selections are resolved during design, we prepare a fixed-price building proposal with clear allowances and a realistic schedule before site work begins.",
  ],
];

export const teamMembers = [
  { name: "Greg", role: "Owner", photo: "team/greg.webp" },
  { name: "Clive", role: "Owner", photo: "team/clive.webp" },
  { name: "Jacquie", role: "Office Manager", photo: "team/jacquie.webp" },
  { name: "Dale", role: "Project Coordinator", photo: "team/dale.webp" },
  { name: "Amy", role: "Project Estimator", photo: "team/amy.webp" },
  { name: "Matt", role: "Project Supervisor", photo: "team/matt.webp" },
  { name: "Oliver", role: "Project Supervisor", photo: "team/oliver.webp" },
  { name: "James", role: "Project Carpenter", photo: "team/james.webp" },
  { name: "Lachlan", role: "Project Carpenter", photo: "team/fin.webp" },
  { name: "Zac", role: "Project Carpenter", photo: "team/zac.webp" },
  { name: "Jesse", role: "Project Carpenter", photo: "team/jesse.webp" },
  { name: "John", role: "Project Labourer", photo: "team/john.webp" },
  { name: "Tavis", role: "Project Labourer", photo: "team/tavis.webp" },
] as const;

export const accreditations = [
  {
    name: "Master Builders Victoria",
    photo: "brand/accreditations/vertical-master-builder-rgb.webp",
  },
  {
    name: "Master Builders Green Living",
    photo: "brand/accreditations/master-builders-green-living.webp",
  },
  {
    name: "Building and Plumbing Commission",
    photo: "brand/accreditations/logo-bpc-primary.webp",
  },
  {
    name: "Sustainable Builders Alliance",
    photo: "brand/accreditations/sustainable-builders-alliance-sba-logo.webp",
  },
  {
    name: "Association of Professional Builders",
    photo: "brand/accreditations/apb-logo.webp",
  },
] as const;

export const clientTestimonials = [
  {
    name: "Sophie",
    suburb: "Princes Hill",
    photo: "projects/princes-hill-1/thumbnail.webp",
    projectSlug: "princes-hill-1",
    quote:
      "Clive and the team from Transform Homes have provided excellent and highly professional building services. The tradespeople always arrive on time and things go to schedule. Any issues are dealt with efficiently and I would highly recommend Transform Homes for any building needs, big or small.",
  },
  {
    name: "Jeremy B",
    suburb: "Travancore",
    photo: "projects/travancore-1/hero.webp",
    projectSlug: "travancore-1",
    quote:
      "Transform Homes proved to be the perfect choice. They had fantastic attention to detail, were always friendly and responsive and were happy to explain the details of the renovation. Our renovation has transformed our house into a home and we're loving it.",
  },
  {
    name: "Helen & David",
    suburb: "Ivanhoe",
    photo: "projects/ivanhoe-1/thumbnail.webp",
    projectSlug: "ivanhoe-1",
    quote:
      "Our major renovation that was really a rebuild was completed just over a year ago. When we think of Greg and Transform Homes, terms like integrity, reliability, and capability come to mind. The communication was excellent and the pricing was transparent and reasonable.",
  },
  {
    name: "Tina",
    suburb: "Melbourne",
    photo: "testimonials-and-guide/testimonial-tina.webp",
    quote:
      "Transform Homes recently completed a substantial renovation for me and I couldn't be more delighted with the results. They were the most professional in their response and instilled a sense of trust. They kept a daily diary which I found invaluable in tracking progress on the build.",
  },
  {
    name: "Simon & Andrea",
    suburb: "Brunswick",
    photo: "projects/brunswick-1/thumbnail.webp",
    projectSlug: "brunswick-1",
    quote:
      "Greg and Clive provided us with practical ideas and solutions from the design process through to completion. The level of granularity in the cost estimate gave us real comfort that the project would be managed to budget with no surprises. The quality of the build is apparent and the guys do not cut corners.",
  },
  {
    name: "Peter & Jenny",
    suburb: "Blackburn",
    photo: "projects/blackburn-1/thumbnail.webp",
    projectSlug: "blackburn-1",
    quote:
      "It is a completely new double storey house in Blackburn and Greg and his team at Transform Homes did an absolutely great job. The build was done on time and because his quote was very detailed there were no surprises and we came in under budget. Customer service is second to none.",
  },
  {
    name: "Emine G",
    suburb: "Melbourne",
    photo: "testimonials-and-guide/testimonial-emine-g.webp",
    quote:
      "Greg and the team at Transform Homes saved my half finished house after it was abandoned by a previous builder. From the start, Greg has been super helpful, honest and fair. The trades used have gone above and beyond to produce really beautiful finishes — thank you for restoring my faith in the building industry.",
  },
  {
    name: "Dennis & Gaye",
    suburb: "Melbourne",
    photo: "testimonials-and-guide/testimonial-dennis-and-gaye.webp",
    quote:
      "Transform Homes are a dream to work with; they maintain constant communication and respect the client's decisions. They work as a tight-knit team of specialist contractors and subcontractors and they all take great pride in their finished work.",
  },
  {
    name: "Mike & Sam",
    suburb: "Melbourne",
    photo: "testimonials-and-guide/testimonial-mike-and-sam.webp",
    quote:
      "From the start, through the process of quotation right until handover, Greg and his team displayed nothing but professionalism. Greg Paull is honest, reliable, straight up and most importantly he really cares about the end result. We had no hesitation engaging Greg to work on another project for us.",
  },
  {
    name: "Rohan & Antoinette",
    suburb: "Coburg",
    photo: "projects/coburg-1/hero.webp",
    projectSlug: "coburg-1",
    quote:
      "Clive worked with us over many months refining what we were looking to build. The build started right on time and the professionalism of the team (shout out to Oliver, our site manager) was obvious throughout. The build was completed months before our contracted finish date and the quality was exceptional.",
  },
  {
    name: "Mary-Ann & Lee",
    suburb: "Diamond Creek",
    photo: "projects/diamond-creek-1/thumbnail.webp",
    projectSlug: "diamond-creek-1",
    quote:
      "Working with Greg and Matthew, the Project Manager, has been an absolute pleasure from start to finish. They helped us stay on budget with fair and clear guidance, kept us informed every two weeks, and made every decision collaboratively with the utmost professionalism.",
  },
] as const;

export const guidePhotos = [
  "blog/pc-and-ps-items-explained-what-they-mean-for-your-melbourne-build.webp",
  "process/step-3.webp",
  "blog/how-does-communication-work-during-my-3-4-week-bathroom-renovation.webp",
  "homepage/whatwedo-1.webp",
  "blog/do-i-need-a-building-permit-for-a-bathroom-renovation-in-victoria.webp",
  "blog/the-planning-phase-where-great-custom-builds-are-won-or-lost.webp",
  "blog/i-have-my-own-plans-will-transform-homes-build-these.webp",
  "services/bathroom2-page-secondary-image.webp",
];

export const guideAlt = [
  "Builders reviewing a project at their desk",
  "Finish samples and drawings spread on a table",
  "Twin basins beneath mirrored bathroom cabinets",
  "A sculptural kitchen island beside timber cabinetry",
  "A vanity with deep storage drawers",
  "Hands reviewing a building plan",
  "Rolled architectural drawings on a desk",
  "Brass fittings above a softly curved basin",
];

export const areas = [
  "Brunswick",
  "Eltham",
  "Greensborough",
  "Ivanhoe",
  "Preston",
  "Reservoir",
  "Yarrambat",
];

export function caption(path: string) {
  const description = (captions as Record<string, string>)[path];
  if (description) return description;
  const text = path
    .split("/")
    .pop()!
    .replace(/^\d+-/, "")
    .replace(/\.webp$/, "")
    .replaceAll("-", " ");
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export const featured = ["eltham-1", "brunswick-1", "preston-1"].map((s) =>
  projects.find((p) => p.slug === s)!
);
