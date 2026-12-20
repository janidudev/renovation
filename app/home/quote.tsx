"use client";
import { useState, useRef, Suspense, lazy, type FormEvent } from "react";
const Upload = lazy(() => import("./upload"));
import { useBrief } from "./brief";
import { Icon } from "./ui";
import { rooms } from "./content";
import { ArchitecturalSelect } from "../transform/form";
const steps = [
  "What are you renovating?",
  "Where is the property?",
  "Tell us about the space",
  "Budget & timing",
  "Photos & plans",
  "Contact & review",
];
const options = {
  Property: ["House", "Apartment", "Townhouse", "Other"],
  Budget: [
    "Under $15,000",
    "$15,000 – $30,000",
    "$30,000 – $50,000",
    "$50,000 – $80,000",
    "Over $80,000",
    "Need guidance",
  ],
  Timeline: ["Within 3 months", "3 to 6 months", "6 to 12 months", "Flexible"],
};
export function Quote({ live = false }: { live?: boolean }) {
  const [busy, setBusy] = useState(false);
  const request = useRef("");
  const { brief, update } = useBrief();
  const [step, go] = useState(0),
    [data, set] = useState<Record<string, string>>({}),
    [files, save] = useState<File[]>([]),
    [error, warn] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  function jump(i: number) {
    go(i);
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: "center" });
    });
  }
  function field(name: string, type = "text", auto?: string) {
    if (type === "select") {
      const items = options[name as keyof typeof options].map((v) => ({
        slug: v,
        title: v,
      }));
      return (
        <ArchitecturalSelect
          id={"quote-select-" + name.toLowerCase()}
          label={name}
          placeholder="Please select"
          value={data[name] || ""}
          options={items}
          onChange={(val) => {
            const values = { ...data, [name]: val };
            if (name === "Property" && val !== "Apartment")
              delete values["Building access or strata notes"];
            set(values);
          }}
        />
      );
    }
    const config = {
      name,
      value: data[name] || "",
      required: true,
      onChange: (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
      ) => {
        set({ ...data, [name]: e.target.value });
      },
    };
    return (
      <label className={type === "area" ? "arch-field arch-pad" : "arch-field arch-underline"}>
        <span className="arch-label">{name}</span>
        {type === "area" ? (
          <textarea rows={3} maxLength={1500} {...config} />
        ) : (
          <input
            {...config}
            type={type}
            autoComplete={auto || "off"}
            maxLength={120}
            pattern={
              type === "tel"
                ? "(?=(?:[^0-9]*[0-9]){8,})[+0-9 \\(\\)\\-]{8,20}"
                : type === "text"
                  ? ".*\\S.*"
                  : undefined
            }
          />
        )}
      </label>
    );
  }
  const attachments = (
    [
      ["palette", "Palette"],
      ["estimate", "Estimate"],
      ["project", "Based on"],
    ] as const
  ).map(
    ([k, label]) =>
      brief[k] && (
        <div key={k} className="attachment">
          <span>
            {label} · {brief[k]}
          </span>
          <button
            type="button"
            aria-label={"Remove " + label}
            onClick={() => {
              update({ ...brief, [k]: undefined });
              history.replaceState(null, "", "/enquire");
            }}
          >
            <Icon name="close" size={17} />
          </button>
        </div>
      ),
  );
  async function next(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step === 1 && !data.Property) {
      warn("Please select your property type.");
      return;
    }
    if (step === 2 && !data["What would you change?"]?.trim()) {
      warn("Tell us what you would like to change.");
      return;
    }
    if (step === 3 && (!data.Budget || !data.Timeline)) {
      warn("Please select an indicative budget and timeframe.");
      return;
    }
    warn("");
    if (live && step === 5) {
      if (busy) return;
      const trap = String(new FormData(e.currentTarget).get("website") || "");
      setBusy(true);
      try {
        request.current ||= crypto.randomUUID();
        const { send } = await import("./send");
        await send(request.current, brief, data, files, trap);
      } catch {
        warn(
          "Delivery could not be confirmed. Check the files and try again with the same brief.",
        );
        setBusy(false);
      }
      return;
    }
    jump(step + 1);
  }
  const summary = (
    <dl>
      <div>
        <dt>Renovation</dt>
        <dd>{rooms[brief.room]}</dd>
      </div>
      {Object.entries(data).map(([key, val]) => (
        <div key={key}>
          <dt>{key}</dt>
          <dd>{val}</dd>
        </div>
      ))}
      {files.length > 0 && (
        <div>
          <dt>Files</dt>
          <dd>{files.map((f) => f.name).join(", ")}</dd>
        </div>
      )}
    </dl>
  );
  return (
    <section id="quote" className="stone">
      <div className="frame split block-space">
        <div className="intro" data-reveal>
          <div className="eyebrow">Request a quote</div>
          <h2>
            Tell us about
            <br />
            your renovation
          </h2>
          <p>
            Choose a room or the whole home, then add your priorities, timing
            and budget.
          </p>
          <small>
            {live
              ? "Your brief and attachments will be sent to the project team."
              : "Portfolio preview only. Use sample details. Nothing is uploaded or sent to a business."}
          </small>
        </div>
        <form className="wizard" onSubmit={next}>
          <span className="micro">
            {step < 6 ? "Step 0" + (step + 1) + " / 06" : "Brief complete"}
          </span>
          <div className="progress">
            <span style={{ width: (Math.min(step + 1, 6) / 6) * 100 + "%" }} />
          </div>
          <h3 tabIndex={-1} ref={heading}>
            {steps[step] || "Your preview is ready"}
          </h3>
          <div className="fields" key={step}>
            {step === 0 &&
              rooms.map((room, i) => (
                <label key={room} className="radio">
                  <input
                    type="radio"
                    name="service"
                    value={room}
                    checked={brief.room === i}
                    required
                    onChange={() => update({ room: i })}
                  />
                  {room}
                </label>
              ))}
            {step === 1 && (
              <>
                {field("Suburb or postcode")}
                {field("Property", "select")}
                {data.Property === "Apartment" &&
                  field("Building access or strata notes")}
              </>
            )}
            {step === 2 && (
              <>
                {field("Current condition")}
                {field("What would you change?", "area")}
              </>
            )}
            {step === 3 && (
              <>
                {field("Budget", "select")}
                {field("Timeline", "select")}
              </>
            )}
            {step === 4 && (
              <Suspense fallback={<p>Loading file picker…</p>}>
                <Upload files={files} save={save} warn={warn} />
              </Suspense>
            )}
            {step === 5 && (
              <>
                {field("Full name", "text", "name")}
                {field("Email", "email", "email")}
                {field("Phone", "tel", "tel")}
                <div className="col-span-full">
                  {summary}
                  <input
                    hidden
                    name="website"
                    autoComplete="off"
                    tabIndex={-1}
                  />
                  <label className="quote-consent">
                    <input type="checkbox" required />
                    <span>
                      {live
                        ? "I agree to share these details and attachments with the project team for this enquiry."
                        : "I understand this preview keeps my details in this tab only and sends no enquiry."}
                    </span>
                  </label>
                </div>
              </>
            )}
            {step === 6 && (
              <div className="col-span-full">
                <p role="status">
                  Your brief is ready to print. No enquiry has been sent.
                </p>
                {summary}
              </div>
            )}
          </div>
          {attachments}
          {error && <p role="alert">{error}</p>}
          <div className="actions">
            {step > 0 && !busy && (
              <button
                type="button"
                className="text-link"
                onClick={() => {
                  warn("");
                  jump(step - 1);
                }}
              >
                {step === 6 ? "Edit" : "Back"}
              </button>
            )}
            {step < 6 ? (
              <button type="submit" disabled={busy} key="next" className="btn">
                {step === 5 && live
                  ? busy
                    ? "Sending…"
                    : "Send enquiry"
                  : step === 5
                    ? "Finish preview"
                    : "Continue"}{" "}
                <Icon />
              </button>
            ) : (
              <>
                <button
                  type="button"
                  key="print"
                  className="btn"
                  onClick={() => window.print()}
                >
                  Print brief
                </button>
                <button
                  type="button"
                  className="text-link"
                  onClick={() => {
                    save([]);
                    set({});
                    update({ room: -1 });
                    history.replaceState(null, "", "/enquire");
                    jump(0);
                  }}
                >
                  Clear
                </button>
              </>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
