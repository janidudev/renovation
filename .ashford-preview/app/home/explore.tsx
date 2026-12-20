"use client";
import { useState } from "react";
import { comparisons, projects, rooms } from "./rooms";
import { Story } from "./gallery";
import { Icon, Kicker, Photo } from "./ui";
import { Attach, Options } from "./experience";

export function Compare() {
  const [index, setIndex] = useState(0),
    [position, move] = useState(44);
  const projectIndex = comparisons[index],
    p = projects[projectIndex];
  return (
    <section className="wrap section-space split compare-area" id="compare">
      <div className="copy">
        <Kicker>Concept transformations</Kicker>
        <h2>
          Before <em>&amp; after.</em>
        </h2>
        <Options
          label="Choose a comparison"
          items={rooms.slice(0, 3)}
          value={index}
          select={(i) => {
            setIndex(i);
            move(44);
          }}
        />
        <p>{p.story}</p>
        <p className="highlight">{p.highlight}</p>
        <Story index={projectIndex}>
          Explore {p.name} <Icon name="diagonal" />
        </Story>
      </div>
      <div className="relative slider">
        <Photo id={p.id} alt={p.alt} sizes="(max-width:900px) 92vw, 55vw" />
        <div
          className="absolute inset-0"
          style={{ clipPath: "inset(0 " + (100 - position) + "% 0 0)" }}
        >
          <Photo
            id={p.id + "-before"}
            alt={
              [
                "Square pine island with a grey laminate worktop",
                "Low vanity, square mirror and peach tiles",
                "Cream laminate laundry cabinets with speckled tiles",
              ][index]
            }
            sizes="(max-width:900px) 92vw, 55vw"
          />
        </div>
        <span className="before-tag">Before</span>
        <span className="after-tag">After</span>
        <div className="handle" style={{ left: position + "%" }}>
          <Icon name="compare" size={24} />
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={position}
          aria-label={"Reveal original " + rooms[index].toLowerCase()}
          aria-valuetext={position + "% before"}
          onChange={(e) => move(+e.target.value)}
        />
      </div>
    </section>
  );
}
const palettes = [
  [
    {
      name: "Sand",
      id: "balmain",
      colour: "#c39c70",
      details: [
        "Natural oak",
        "Ivory porcelain",
        "Limestone",
        "Polished concrete",
        "Brushed brass",
      ],
    },
    {
      name: "Umber",
      id: "walnut",
      colour: "#674534",
      details: [
        "Walnut",
        "Veined marble",
        "Natural stone",
        "Walnut",
        "Brushed brass",
      ],
    },
    {
      name: "Gumleaf",
      id: "sage",
      colour: "#888766",
      details: [
        "Sage lacquer",
        "Terrazzo",
        "Ivory tile",
        "Limestone",
        "Matte black",
      ],
    },
  ],
  [
    {
      name: "Chalk",
      id: "chalk",
      colour: "#dfceb3",
      details: [
        "Natural oak",
        "Travertine",
        "Ivory porcelain",
        "Sand porcelain",
        "Brushed brass",
      ],
    },
    {
      name: "Forest",
      id: "glebe",
      colour: "#464b35",
      details: [
        "Walnut",
        "Walnut",
        "Glazed olive",
        "Charcoal porcelain",
        "Matte black",
      ],
    },
    {
      name: "Clay",
      id: "clay",
      colour: "#ab745a",
      details: [
        "Clay lacquer",
        "Marble",
        "Travertine",
        "Warm stone",
        "Brushed nickel",
      ],
    },
  ],
];
export function Studio() {
  const [room, setRoom] = useState(0),
    [index, show] = useState(1);
  const palette = palettes[room][index];
  const labels = [
    "Cabinetry",
    "Benchtop",
    room ? "Wall tiles" : "Splashback",
    "Flooring",
    "Tapware",
  ];
  return (
    <section id="studio">
      <div className="wrap split studio section-space">
        <div className="frame">
          <Photo
            key={palette.id}
            id={palette.id}
            alt={
              rooms[room] +
              " in the " +
              palette.name +
              " palette with " +
              palette.details.join(", ")
            }
            sizes="(max-width:900px) 92vw, 52vw"
          />
        </div>
        <div className="copy">
          <Kicker>Design studio</Kicker>
          <h2>
            Find your <em>palette.</em>
          </h2>
          <Options
            label="Choose a room to preview"
            items={rooms.slice(0, 2)}
            value={room}
            select={(i) => {
              setRoom(i);
              show(0);
            }}
          />
          <div
            role="group"
            aria-label="Finish combinations"
            className="swatches"
          >
            {palettes[room].map((item, i) => (
              <button
                type="button"
                key={item.id}
                aria-pressed={index === i}
                onClick={() => show(i)}
              >
                <span style={{ background: item.colour }} />
                {item.name}
              </button>
            ))}
          </div>
          <dl aria-live="polite">
            {labels.map((label, i) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{palette.details[i]}</dd>
              </div>
            ))}
          </dl>
          <Attach
            data={{
              room,
              palette: palette.name + " · " + palette.details.join(", "),
            }}
          >
            Add palette to quote
          </Attach>
        </div>
      </div>
    </section>
  );
}
