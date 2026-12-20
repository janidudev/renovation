"use client";
import { useState } from "react";
import { Attach } from "./experience";
import { rooms } from "./rooms";
import { Icon, Kicker } from "./ui";

// Illustrative AUD allowances. Keep all pricing assumptions here until owner approval.
const model = {
  base: [26000, 21000, 12000, 7500],
  margin: [0.9, 1.25],
  factors: [
    {
      label: "Room size",
      options: ["Small", "Medium", "Large"],
      rates: [0.78, 1, 1.36],
    },
    {
      label: "Existing condition",
      options: ["Sound", "Some repairs", "Extensive repairs"],
      rates: [1, 1.1, 1.28],
    },
    {
      label: "Level of finish",
      options: ["Essential", "Premium", "Bespoke"],
      rates: [1, 1.26, 1.55],
    },
    {
      label: "Layout",
      options: ["Stay as is", "Minor changes", "Reconfigure"],
      rates: [1, 1.13, 1.32],
    },
  ],
  extras: [
    {
      label: "Custom cabinetry",
      options: ["None", "Selected pieces", "Fully fitted"],
      amounts: [0, 3400, 7600],
    },
    {
      label: "Appliances",
      options: ["None or reuse", "Standard set", "Premium set"],
      amounts: [0, 3900, 9600],
    },
    {
      label: "Additional work",
      options: ["None", "New flooring", "Lighting", "Flooring and lighting"],
      amounts: [0, 2900, 1800, 4700],
    },
  ],
};
const inputs = [
  { label: "Renovation type", options: rooms },
  ...model.factors,
  ...model.extras,
];
function dollars(value: number) {
  return "$" + (Math.round(value / 500) * 500).toLocaleString("en-AU");
}
export function Costs() {
  const [choices, set] = useState([0, 1, 0, 1, 0, 1, 0, 0]);
  const room = choices[0];
  const build = model.factors.reduce(
    (cost, f, i) => cost * f.rates[choices[i + 1]],
    model.base[room],
  );
  const total = model.extras.reduce(
    (cost, f, i) => cost + f.amounts[choices[1 + model.factors.length + i]],
    build,
  );
  const range = model.margin.map((m) => dollars(total * m)).join(" – ");
  return (
    <section id="costs" className="costs">
      <div className="wrap section-space split">
        <div className="copy">
          <Kicker>Renovation costs</Kicker>
          <h2>
            Plan your <em>budget.</em>
          </h2>
          <p>
            Try a few options to see how changes to the layout, finishes and
            fittings affect your estimate.
          </p>
          <div className="estimate" role="status">
            <span>Illustrative range · AUD</span>
            <strong>{range}</strong>
          </div>
          <p className="fine">
            For planning only. Final pricing depends on an on-site assessment
            and an approved scope of work.
          </p>
          <Attach
            data={{
              room,
              estimate:
                range +
                " AUD · " +
                inputs
                  .slice(1)
                  .map((f, i) => f.label + " — " + f.options[choices[i + 1]])
                  .join(", "),
            }}
          >
            Use estimate in quote
          </Attach>
        </div>
        <div className="fields">
          {inputs.map((item, i) => (
            <label key={item.label}>
              {item.label}
              <select
                value={choices[i]}
                onChange={(e) => {
                  const next = choices.slice();
                  next[i] = +e.target.value;
                  set(next);
                }}
              >
                {item.options.map((o, j) => (
                  <option key={o} value={j}>
                    {o}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
      </div>
    </section>
  );
}
const areaNames = [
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
  const [match, check] = useState("");
  return (
    <section id="areas" className="wrap section-space split">
      <div className="copy">
        <Kicker>Service areas</Kicker>
        <h2>
          Across <em>Sydney.</em>
        </h2>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const q = String(new FormData(e.currentTarget).get("location"))
              .trim()
              .toLowerCase()
              .replace(/\s+/g, " ");
            const { regions } = await import("./coverage");
            const result = regions.find(
              ([name, names, codes]) =>
                name.toLowerCase() === q ||
                names.toLowerCase().split("|").includes(q) ||
                codes.split(" ").includes(q),
            );
            check(
              result
                ? "Yes, we cover " + result[0] + "."
                : "We couldn’t match that location. Include your suburb in your brief to confirm coverage.",
            );
          }}
        >
          <label htmlFor="location">Check your suburb or postcode</label>
          <div className="flex">
            <input
              name="location"
              id="location"
              placeholder="e.g. Mosman or 2088"
              required
              maxLength={80}
              onChange={() => check("")}
            />
            <button className="action">
              Check <Icon />
            </button>
          </div>
          <p role="status">{match}</p>
        </form>
      </div>
      <ul className="regions">
        {areaNames.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </section>
  );
}
