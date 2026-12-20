"use client";
import { useState, lazy, Suspense } from "react";
import { useBrief } from "./experience";
import { Icon, Kicker } from "./ui";
import { services } from "./rooms";
const Wizard = lazy(() => import("./wizard"));

export function Quote() {
  const { brief, change } = useBrief();
  const { room, project, palette, estimate } = brief;
  const [started, start] = useState(false);
  const extras = [
    ["Inspiration", project],
    ["Finishes", palette],
    ["Estimate", estimate],
  ].filter(([, value]) => value);
  return (
    <section className="quote" id="quote">
      <div className="wrap section-space split">
        <div className="copy">
          <Kicker>Request a free quote</Kicker>
          <h2>
            Tell us about <em>your home.</em>
          </h2>
          <p>
            Start with a room. A few details about your space will help shape
            the first design conversation.
          </p>
          <p className="fine">
            Portfolio preview. Use sample details only. Photos and answers stay
            in this tab and are never submitted.
          </p>
          {extras.length > 0 && (
            <div className="attached">
              <h3>In your brief</h3>
              {extras.map(([key, value]) => (
                <p key={key}>
                  <strong>{key}</strong> · {value}
                </p>
              ))}
              <button className="text-link" onClick={() => change({ room })}>
                Clear selections <Icon name="close" size={14} />
              </button>
            </div>
          )}
        </div>

        <Suspense
          fallback={
            <p className="wizard" role="status">
              Opening your brief…
            </p>
          }
        >
          {started ? (
            <Wizard />
          ) : (
            <form
              className="wizard"
              onSubmit={(e) => {
                e.preventDefault();
                start(true);
              }}
            >
              <p className="step">Step 01 / 06</p>
              <div className="track">
                <i style={{ width: "16.667%" }} />
              </div>
              <h3>What are you renovating?</h3>
              <fieldset>
                <legend className="sr-only">Select a renovation</legend>
                {services.map((s, i) => (
                  <label className="room" key={s.name}>
                    <input
                      type="radio"
                      name="room"
                      required
                      checked={room === i}
                      onChange={() => {
                        change({ room: i });
                      }}
                    />
                    {s.name}
                  </label>
                ))}
              </fieldset>
              <div className="wizard-actions flex">
                <button className="action ml-auto">
                  Continue <Icon />
                </button>
              </div>
            </form>
          )}
        </Suspense>
      </div>
    </section>
  );
}
