export const rooms = [
  "Kitchen",
  "Bathroom",
  "Laundry",
  "Custom joinery",
] as const;
export const services = [
  {
    name: "Kitchen renovations",
    image: "kitchen-detail",
    alt: "Arched brass tap against bookmatched marble",
    intro:
      "Island benches, pantries and cabinetry planned around the way you cook.",
    detail:
      "We map the steps from fridge to sink to cooktop, then fit drawers and work surfaces around that journey. Bring appliance sizes and a list of the things that currently live on the bench.",
    includes: [
      "Layout and lighting plan",
      "Custom cabinetry and appliance integration",
      "Benchtops, splashbacks and installation",
    ],
  },
  {
    name: "Bathroom renovations",
    image: "bathroom-detail",
    alt: "Stone basin and brass spout beside a curved mirror",
    intro:
      "Walk-in showers, fitted vanities and lighting for a quieter morning routine.",
    detail:
      "We plan for door swings, towel rails and the space to move around a wet floor. The position of each drain is considered before tile sizes and screen details are settled.",
    includes: [
      "Spatial planning and fixture selection",
      "Plumbing, waterproofing and tiling",
      "Vanities, mirrors and shower screens",
    ],
  },
  {
    name: "Laundry renovations",
    image: "willoughby",
    alt: "Built-in olive laundry with brass fittings and two appliances",
    intro: "A place to wash, fold and put things away, even in a narrow room.",
    detail:
      "A small laundry works best when there is a place for everything from a tall broom to a loaded basket. Start with the depth of your appliances, including hoses, and how far their doors open.",
    includes: [
      "Appliance and ventilation planning",
      "Sinks, benchtops and splashbacks",
      "Tall cupboards and integrated storage",
    ],
  },
  {
    name: "Custom joinery",
    image: "paddington",
    alt: "Walnut shelves and cupboards in a sunlit reading room",
    intro:
      "Libraries, wardrobes and built-ins made to the dimensions of your home.",
    detail:
      "Show us the pieces you want to keep on view and the things you want tucked away. We plan shelf depths, power access, hardware and grain direction around them.",
    includes: [
      "Measure and joinery drawings",
      "Veneer, colour and hardware selection",
      "Fabrication, installation and adjustments",
    ],
  },
];
export const projects = [
  {
    id: "mosman",
    name: "Mosman House",
    room: 0,
    style: "Contemporary",
    materials: "Walnut, marble & brushed brass",
    alt: "Walnut kitchen with a marble waterfall island, rush stools and a brass pendant",
    story:
      "Three stools turn a prep bench into a place for breakfast. The pantry disappears into a wall of walnut, leaving the long marble surface free for cooking and conversation.",
    highlight: "A fluted island front and a flush pantry wall",
  },
  {
    id: "bronte",
    name: "Bronte Retreat",
    room: 1,
    style: "Coastal",
    materials: "Travertine, oak & brass",
    alt: "Freestanding bath overlooking a leafy garden beside an oak vanity",
    story:
      "Moving the bath to the garden window brings the daylight into an enclosed room. A long bank of vanity drawers leaves space on the bench for two people to get ready.",
    highlight: "A framed garden view and concealed storage",
  },
  {
    id: "paddington",
    name: "Paddington Library",
    room: 3,
    style: "Mid-century",
    materials: "Walnut, linen & oak",
    alt: "A reading chair in front of a wall of bespoke walnut shelves",
    story:
      "Freestanding shelves left an awkward gap beside the window. A wall of fitted joinery now frames a collection of ceramics and books, with low doors to hide the paperwork.",
    highlight: "Full-height shelving and push-to-open cupboards",
  },
  {
    id: "balmain",
    name: "Balmain Terrace",
    room: 0,
    style: "Organic modern",
    materials: "Natural oak, porcelain & brass",
    alt: "Rounded oak island beneath a sculpted pendant in a garden kitchen",
    story:
      "The old square island caught everyone on the way to the garden. Rounding the ends opens that route without losing a generous preparation surface.",
    highlight: "Curved oak battens, deep drawers and a porcelain top",
  },
  {
    id: "glebe",
    name: "Glebe Ensuite",
    room: 1,
    style: "Modernist",
    materials: "Glazed tile, walnut & limestone",
    alt: "Round mirror above a limestone basin against deep green tiles",
    story:
      "The old vanity ran all the way to the floor. Lifting the cabinet and using a single deep drawer gives the small room breathing space and keeps towels out of sight.",
    highlight: "A floating vanity, honed basin and glazed wall tiles",
  },
  {
    id: "willoughby",
    name: "Willoughby Cottage",
    room: 2,
    style: "Modern heritage",
    materials: "Sage lacquer, porcelain & brass",
    alt: "Sage laundry cabinets framing a stone folding bench above two white machines",
    story:
      "Keeping the machines side by side left room for a full-width folding bench. New overhead storage takes detergents off the worktop, close to the sink.",
    highlight: "A continuous folding surface and a deeper underbench sink",
  },
];
export const comparisons = [3, 4, 5, 2];
