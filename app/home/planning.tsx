"use client";
import { useState } from "react";
import { rooms, slugify } from "./content";
import { Switch } from "./comparison";
import { Photo, Icon } from "./ui";
import { Attach } from "./attach";
const palettes = [
  [
    ["manly", "Natural oak", "Marble", "Marble", "Limestone", "Brushed brass"],
    [
      "kitchen-walnut",
      "Walnut",
      "Travertine",
      "Travertine",
      "Smoked oak",
      "Brushed brass",
    ],
    [
      "kitchen-sage",
      "Sage",
      "White porcelain",
      "Finger tiles",
      "Light oak",
      "Brushed brass",
    ],
  ],
  [
    [
      "bronte",
      "Natural oak",
      "Travertine",
      "Travertine",
      "Travertine",
      "Brushed brass",
    ],
    [
      "bath-walnut",
      "Walnut",
      "White marble",
      "White marble",
      "White marble",
      "Matte black",
    ],
    ["bath-sage", "Sage", "Limestone", "Glazed green", "Limestone", "Chrome"],
  ],
];
export function Studio() {
  const [room, setRoom] = useState(0),
    [palette, set] = useState(0);
  const [img, ...finishes] = palettes[room][palette];
  const labels = [
    "Cabinetry",
    "Benchtop",
    room ? "Wall tiles" : "Splashback",
    "Floor",
    "Tapware",
  ];
  const selection = finishes.map((f, i) => labels[i] + " — " + f).join(", ");
  return (
    <section id="studio" className="stone">
      <div className="frame block-space split reverse">
        <div className="intro">
          <div className="eyebrow">Design Studio</div>
          <h2 data-reveal>Find your palette</h2>
          <Switch
            options={rooms.slice(0, 2)}
            label="Room preview"
            value={room}
            set={setRoom}
          />
          <div
            className="swatches"
            role="group"
            aria-label="Finish combinations"
          >
            {["Natural oak", "Walnut", "Sage"].map((name, i) => (
              <button
                key={name}
                aria-pressed={i === palette}
                onClick={() => set(i)}
              >
                <span />
                {name}
              </button>
            ))}
          </div>
          <dl aria-live="polite">
            {finishes.map((f, i) => (
              <div key={i}>
                <dt>{labels[i]}</dt>
                <dd>{f}</dd>
              </div>
            ))}
          </dl>
          <Attach selection={{ room, palette: selection }}>
            Add palette to quote
          </Attach>
        </div>
        <figure>
          <div className="relative aspect-[3/2]">
            <Photo
              key={img}
              img={img}
              alt={
                rooms[room] +
                " photograph illustrating the selected colour family"
              }
            />
          </div>
          <figcaption>
            Photographic inspiration · Listed finishes are suggested
            combinations.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
const pricing = {
  base: [31000, 25500, 14500, 8500, 120000],
  range: [0.85, 1.2],
  choices: [
    {
      name: "Room size",
      items: ["Compact", "Medium", "Large"],
      factors: [0.84, 1, 1.28],
    },
    {
      name: "Existing condition",
      items: ["Sound", "Worn", "Needs repairs"],
      factors: [1, 1.08, 1.22],
    },
    {
      name: "Finish level",
      items: ["Essential", "Refined", "Premium"],
      factors: [0.9, 1, 1.32],
    },
    {
      name: "Layout",
      items: ["Keep existing", "Reconfigure"],
      factors: [1, 1.19],
    },
    {
      name: "Custom cabinetry",
      items: ["Minimal", "Standard", "Extensive"],
      factors: [0.94, 1, 1.18],
    },
    {
      name: "Appliances",
      items: ["Retain or supply own", "New appliances"],
      extra: [0, 5500],
    },
    {
      name: "Additional work",
      items: ["None", "Lighting", "Flooring", "Lighting & flooring"],
      extra: [0, 1800, 3200, 5000],
    },
  ],
};
export function Estimator({ initial = 0 }: { initial?: number }) {
  const [room, setRoom] = useState(initial),
    [values, set] = useState([1, 0, 1, 0, 1, 0, 0]);
  const appliance = room === 0 || room === 2 || room === 4;
  const fields = pricing.choices.filter(
    (f) => appliance || f.name !== "Appliances",
  );
  const total = pricing.choices.reduce(
    (cost, f, i) =>
      !appliance && f.name === "Appliances"
        ? cost
        : cost * (f.factors?.[values[i]] ?? 1) + (f.extra?.[values[i]] ?? 0),
    pricing.base[room],
  );
  const range = pricing.range
    .map(
      (x) =>
        "$" + (Math.round((total * x) / 500) * 500).toLocaleString("en-AU"),
    )
    .join(" – ");
  const scope = fields
    .map(
      (f) =>
        (room === 4 && f.name === "Room size" ? "Home size" : f.name) +
        " · " +
        f.items[values[pricing.choices.indexOf(f)]],
    )
    .join(", ");
  return (
    <section id="costs" className="dark">
      <div className="frame block-space split">
        <div className="intro" data-reveal>
          <div className="eyebrow">Renovation costs</div>
          <h2>Plan your budget</h2>
          <p>
            Adjust the scope for an illustrative estimate in Australian dollars.
            Final pricing depends on an on-site assessment and approved scope.
          </p>
        </div>
        <div className="fields">
          <label>
            Renovation type
            <select value={room} onChange={(e) => setRoom(+e.target.value)}>
              {rooms.map((r, i) => (
                <option key={r} value={i}>
                  {r}
                </option>
              ))}
            </select>
          </label>
          {fields.map((f) => {
            const i = pricing.choices.indexOf(f);
            return (
              <label key={i}>
                {room === 4 && i === 0 ? "Home size" : f.name}
                <select
                  value={values[i]}
                  onChange={(e) =>
                    set(values.map((v, j) => (i === j ? +e.target.value : v)))
                  }
                >
                  {f.items.map((item, j) => (
                    <option key={item} value={j}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>
            );
          })}
          <div className="result">
            <div>
              <span>Illustrative range · AUD</span>
              <output>{range}</output>
            </div>
            <Attach selection={{ room, estimate: range + " · " + scope }}>
              Add to quote
            </Attach>
          </div>
        </div>
      </div>
    </section>
  );
}
const regions = [
  "Eastern Suburbs",
  "Inner West",
  "Lower North Shore",
  "Upper North Shore",
  "Northern Beaches",
  "Sydney CBD and Inner City",
  "Hills District",
  "Western Sydney",
  "Parramatta",
  "Sutherland Shire and St George",
];
export function Areas() {
  const [message, show] = useState("");
  return (
    <section className="frame split block-space" id="areas">
      <div className="intro">
        <div className="eyebrow">Service areas</div>
        <h2 data-reveal>Across Sydney</h2>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const q = String(new FormData(e.currentTarget).get("area"))
              .toLowerCase()
              .trim();
            const { coverage } = await import("./suburbs");
            const region = coverage.find(
              ([region, locations]) =>
                region.toLowerCase() === q ||
                locations
                  .toLowerCase()
                  .split(",")
                  .some((loc) =>
                    [loc, loc.slice(0, -5), loc.slice(-4)].includes(q),
                  ),
            );
            show(
              region
                ? "Sample coverage in " + region[0] + "."
                : "No match in the sample list. Include your suburb in the brief to check coverage.",
            );
          }}
        >
          <label htmlFor="area">Check a suburb or postcode</label>
          <div className="flex mt-2">
            <input
              type="search"
              id="area"
              name="area"
              required
              placeholder="e.g. Mosman or 2088"
              onChange={() => show("")}
            />
            <button className="btn" aria-label="Check area">
              <Icon />
            </button>
          </div>
          <small role="status">
            {message || "Search selected suburbs across ten Sydney regions."}
          </small>
        </form>
      </div>
      <ul className="regions">
        {regions.map((region) => (
          <li key={region}>
            <a href={"/service-areas/" + slugify(region)}>{region} ↗</a>
          </li>
        ))}
      </ul>
    </section>
  );
}
