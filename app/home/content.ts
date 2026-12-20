export const rooms = [
  "Kitchen",
  "Bathroom",
  "Laundry",
  "Custom joinery",
  "Whole home",
];
export const services = [
  [
    "Kitchen renovations",
    "A better path from pantry to prep, with cabinetry made for the way you cook.",
    "Start with the distance between fridge, sink and hob. We plan storage around what you reach for most, then coordinate appliances, lighting, stonework and installation.",
    "Oak cabinetry, a stone island and upholstered stools beneath a paper pendant",
  ],
  [
    "Bathroom renovations",
    "Comfortable clearances, soft lighting and storage within reach.",
    "We map the door swing, shower entry and vanity before selecting tiles. Plumbing, waterproofing, joinery and fittings are planned together.",
    "Stone bathroom with a floating timber vanity",
  ],
  [
    "Laundry renovations",
    "Room to sort, wash and fold, even behind a pair of doors.",
    "We work from appliance dimensions and ventilation needs to fit a deep sink, a folding surface and concealed storage into your space.",
    "Sunlit laundry with fitted cupboards",
  ],
  [
    "Custom joinery",
    "Built-in wardrobes, libraries and storage that follow the lines of your home.",
    "From the first measured drawing to the final hinge adjustment, we consider shelf spans, grain direction, hardware and the way each door opens.",
    "Full-height timber doors beside open shelving and a trailing plant",
  ],
  [
    "Home renovations",
    "Connect the rooms you use most, from the kitchen to the courtyard.",
    "Follow the path from the front door to the back garden. We plan the openings, floors, lighting and storage as one brief, then work out which rooms can be renovated together.",
    "Oak dining table beside a sliding door to a brick courtyard",
  ],
];
export const projects = [
  {
    name: "Mosman Residence",
    room: 0,
    img: "mosman",
    beforeAlt: "Pine kitchen with a laminate breakfast bar and metal stools",
    detailAlt: "Mitred marble edge over fluted walnut",
    highlight:
      "The veining turns down the end panel. Recessing the walnut front leaves knee space for three stools.",
    style: "Contemporary",
    materials: "Walnut, marble & brass",
    alt: "Sunlit walnut kitchen with a veined marble waterfall island and three woven stools",
    story:
      "The island faces the garden so the cook can stay in the conversation. A wall of full-height cabinetry brings the pantry and ovens together, keeping the long stone surface clear.",
  },
  {
    name: "Bronte House",
    room: 1,
    img: "bronte",
    beforeAlt: "Pink inset bath and vanity below a garden window",
    detailAlt: "Brass bath fittings on vein-cut travertine",
    highlight:
      "The tapware sits below the sill, keeping the view clear. The stone runs horizontally to echo the wide window.",
    style: "Coastal",
    materials: "Travertine, oak & brass",
    alt: "Freestanding bath below a tree-lined picture window and oak vanity",
    story:
      "The bath sits low enough to leave the garden in view. A freestanding bath replaces the boxed-in tub, while a floating vanity opens up the floor and hides everyday clutter.",
  },
  {
    name: "Balmain Terrace",
    room: 2,
    img: "balmain",
    beforeAlt:
      "Low cream cupboards and a washing machine beside a tiled splashback",
    detailAlt: "Apron sink with a brass mixer and sage doors",
    highlight:
      "A deep ceramic bowl sits close to the front edge so there is less reaching when soaking linen.",
    style: "Modern heritage",
    materials: "Sage lacquer, ceramic & oak",
    alt: "Sage laundry cabinets with a white ceramic sink and stacked appliances",
    story:
      "Stacking the appliances frees up a folding bench beside the sink. A single timber shelf keeps baskets within reach without blocking daylight from the side window.",
  },
  {
    name: "Paddington Library",
    room: 3,
    img: "paddington",
    beforeAlt: "Freestanding pine bookcase against a bare wall",
    detailAlt: "Walnut shelving and ribbed cupboard doors beside a linen chair",
    highlight:
      "The open bays vary in height. A continuous row of doors below hides papers without interrupting the grain.",
    style: "Mid-century",
    materials: "Walnut & linen",
    alt: "Fitted walnut library with a linen reading chair",
    story:
      "A bare wall beside a favourite chair becomes a quiet reading corner. Open shelves frame books and ceramics, with low ribbed doors concealing cables and paperwork.",
  },
  {
    name: "Manly Pavilion",
    room: 0,
    img: "manly",
    beforeAlt:
      "Square pine island and fluorescent ceiling light beside garden doors",
    detailAlt: "Pale oak battens following the curved island end",
    highlight:
      "Narrow battens follow the radius of the stone. The stools tuck in on the straight side, clear of the terrace doors.",
    style: "Soft minimalism",
    materials: "Pale oak & marble",
    alt: "Pale oak kitchen with a curved island and two pendant lights",
    story:
      "A square-edged laminate bench interrupted the route to the garden. A rounded oak end softens that corner, with seating tucked beneath the overhang and task lighting above.",
  },
  {
    name: "Glebe Ensuite",
    room: 1,
    img: "glebe",
    beforeAlt: "White vanity beside a shower curtain in a blue tiled ensuite",
    detailAlt: "Black tapware against olive tiles above a stone basin",
    highlight:
      "A wall mixer gives back space on the vanity. Light from the sconces catches the uneven glaze of the narrow tiles.",
    style: "Modernist",
    materials: "Glazed tile, walnut & black steel",
    alt: "Olive glazed tiles and a walnut vanity under a round mirror",
    story:
      "A narrow ensuite needed a generous basin without sacrificing circulation. The wall-hung vanity keeps the floor visible and vertical green tiles draw the eye towards the ceiling.",
  },
  {
    name: "Ashfield Bungalow",
    room: 4,
    img: "ashfield",
    beforeAlt:
      "Carpeted lounge with floral chairs and a narrow doorway to the dining room",
    detailAlt: "Floating walnut cupboard and matching wall panels",
    highlight:
      "The low cabinet stops short of the original window. Its shadow line keeps the new floor visible right up to the wall.",
    style: "Federation revival",
    materials: "Blackbutt, walnut & linen",
    alt: "Open living and dining room with a long walnut cabinet facing the courtyard",
    story:
      "A narrow doorway once separated family meals from the garden. The new opening connects the kitchen, dining table and sitting room. A single run of floorboards ties all three together.",
  },
];
export const transformations = [4, 1, 2, 3, 6];

export const slugs = [
  "kitchen-renovations",
  "bathroom-renovations",
  "laundry-renovations",
  "custom-joinery",
  "home-renovations",
];
export const guideSlugs = [
  "reading-a-kitchen-quote",
  "choosing-benchtops",
  "small-bathrooms",
  "kitchen-layouts",
  "bathroom-costs",
  "renovation-timelines",
  "apartment-renovations",
  "tiles-and-finishes",
];
export const slugify = (name: string) =>
  name.toLowerCase().replaceAll(" ", "-");
