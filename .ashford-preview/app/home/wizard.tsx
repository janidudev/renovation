"use client";
import Image from "next/image";
import { useRef, useState, useEffect, type FormEvent } from "react";
import { useBrief } from "./experience";
import { services, rooms } from "./rooms";
import { Icon, number } from "./ui";
const steps = [
  "What are you renovating?",
  "Where is your project?",
  "Tell us about the space.",
  "Budget and timing",
  "Add photos or plans",
  "Review your brief",
];
const initial = {
  suburb: "",
  property: "",
  access: "",
  condition: "",
  goals: "",
  budget: "",
  timing: "",
  name: "",
  email: "",
  phone: "",
};
function Preview({ file }: { file: File }) {
  const [url, setUrl] = useState("");
  useEffect(() => {
    const src = URL.createObjectURL(file);
    setUrl(src);
    return () => URL.revokeObjectURL(src);
  }, [file]);
  return file.type === "application/pdf" ? (
    <Icon name="quote" size={32} />
  ) : url ? (
    <Image alt="" width={56} height={56} src={url} unoptimized />
  ) : null;
}
export default function Wizard() {
  const { brief, change } = useBrief();
  const [step, go] = useState(1),
    [data, fill] = useState(initial),
    [files, add] = useState<File[]>([]),
    [error, say] = useState(""),
    [consent, agree] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const { room } = brief;
  const [completed, markComplete] = useState<typeof brief | null>(null);
  if (step === 6 && completed !== brief) go(0);
  useEffect(() => {
    title.current?.focus({ preventScroll: true });
    title.current?.closest(".wizard")?.scrollIntoView({ block: "start" });
  }, []);
  function move(next: number) {
    go(next);
    say("");
    requestAnimationFrame(() => {
      title.current?.focus({ preventScroll: true });
      title.current?.closest(".wizard")?.scrollIntoView({ block: "start" });
    });
  }
  function field(key: keyof typeof initial) {
    return {
      id: "brief-" + key,
      value: data[key],
      required: true,
      onChange: (
        e: React.ChangeEvent<
          HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
        >,
      ) => {
        fill({ ...data, [key]: e.target.value });
        say("");
      },
    };
  }
  function choice(key: keyof typeof initial, label: string, options: string[]) {
    return (
      <label>
        {label}
        <select {...field(key)}>
          <option value="" disabled>
            Select an option
          </option>
          {options.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
    );
  }
  function next(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (
      step === 1 &&
      !data.suburb.trim().match(/^([2]\d{3}|[\p{L} .’-]{2,})$/u)
    ) {
      say("Please enter your suburb or a four-digit NSW postcode.");
      return;
    }
    if (step === 2 && data.goals.trim().length < 8) {
      say("Please describe what you would like to change in a few words.");
      return;
    }
    if (
      step === 5 &&
      (!data.name.trim() || data.phone.replace(/\D/g, "").length < 8)
    ) {
      say(
        "Please enter a contact name and phone number with at least eight digits.",
      );
      return;
    }
    if (step === 5) {
      markComplete(brief);
      fill(initial);
      agree(false);
      add([]);
    }
    move(step + 1);
  }
  function load(list: FileList | null) {
    const selected = Array.from(list || []);
    if (selected.length + files.length > 6) {
      say("Choose up to six files in total.");
      return;
    }
    if (
      selected.some(
        (f) =>
          ![
            "image/png",
            "image/jpeg",
            "image/webp",
            "application/pdf",
          ].includes(f.type) ||
          f.size > 10 * 1024 * 1024 ||
          !f.size,
      )
    ) {
      say("Choose a non-empty JPEG, PNG, WebP or PDF up to 10 MB each.");
      return;
    }
    say("");
    add([
      ...files,
      ...selected.filter((file, i) =>
        [...files, ...selected.slice(0, i)].every(
          (other) => file.name !== other.name || file.size !== other.size,
        ),
      ),
    ]);
  }
  return (
    <div className="wizard">
      <p className="step">Step {number(Math.min(step, 5))} / 06</p>
      <div className="track">
        <i style={{ width: (Math.min(step + 1, 6) * 100) / 6 + "%" }} />
      </div>
      <h3 ref={title} tabIndex={-1}>
        {steps[step] || "Your preview is complete."}
      </h3>
      {step === 6 ? (
        <div>
          <p>
            No enquiry was sent. This is a demonstration of the quotation
            process.
          </p>
          <button
            type="button"
            className="action"
            onClick={() => {
              change({ room: -1 });
              fill(initial);
              agree(false);
              add([]);
              move(0);
            }}
          >
            Start again <Icon />
          </button>
        </div>
      ) : (
        <form
          key={step}
          onSubmit={next}
          onInvalid={(e) =>
            say((e.target as HTMLInputElement).validationMessage)
          }
        >
          {step === 0 && (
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
                      say("");
                    }}
                  />
                  {s.name}
                </label>
              ))}
            </fieldset>
          )}
          {step === 1 && (
            <>
              <label>
                Suburb or postcode
                <input
                  {...field("suburb")}
                  placeholder="e.g. Balmain"
                  maxLength={60}
                />
              </label>
              {choice("property", "Property type", [
                "House",
                "Apartment",
                "Townhouse",
                "Other",
              ])}
              {data.property === "Apartment" &&
                choice("access", "Apartment access", [
                  "Lift",
                  "Stairs",
                  "Ground floor",
                  "To be confirmed",
                ])}
            </>
          )}
          {step === 2 && (
            <>
              {choice("condition", "Current condition", [
                "Original fittings",
                "Previously renovated",
                "Needs repairs",
                "Empty space",
              ])}
              <label>
                What would you change about your{" "}
                {room === 3 ? "storage" : rooms[room]?.toLowerCase()}?
                <textarea
                  {...field("goals")}
                  rows={4}
                  minLength={8}
                  maxLength={1200}
                  placeholder="What works well today? What gets in the way?"
                />
              </label>
            </>
          )}
          {step === 3 && (
            <>
              {choice("budget", "Estimated budget (AUD)", [
                "Under $15,000",
                "$15,000 – $30,000",
                "$30,000 – $50,000",
                "$50,000 – $80,000",
                "Above $80,000",
                "Looking for guidance",
              ])}
              {choice("timing", "Preferred start", [
                "As soon as possible",
                "In 1–3 months",
                "In 3–6 months",
                "In 6–12 months",
                "Still exploring",
              ])}
            </>
          )}
          {step === 4 && (
            <>
              <p className="fine">
                Optional · Up to six JPEG, PNG, WebP or PDF files, 10 MB each.
              </p>
              <label className="upload">
                <Icon name="upload" /> Choose photos or plans
                <input
                  type="file"
                  accept="image/jpeg,image/webp,image/png,application/pdf"
                  multiple
                  onChange={(e) => {
                    load(e.target.files);
                    e.target.value = "";
                  }}
                />
              </label>
              <label className="camera text-link">
                Take a photo
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={(e) => {
                    load(e.target.files);
                    e.target.value = "";
                  }}
                />
              </label>
              {files.map((file, i) => (
                <div className="file" key={i}>
                  <Preview file={file} />
                  <span>{file.name}</span>
                  <button
                    type="button"
                    aria-label={"Remove " + file.name}
                    onClick={() => {
                      add(files.filter((_, j) => j !== i));
                      say("");
                    }}
                  >
                    <Icon name="close" />
                  </button>
                </div>
              ))}
            </>
          )}
          {step === 5 && (
            <>
              <div className="review">
                <strong>
                  {services[room]?.name} · {data.suburb}
                </strong>
                <p>
                  {data.property}
                  {data.property === "Apartment"
                    ? " · " + data.access
                    : ""} · {data.condition}
                </p>
                <p>{data.goals}</p>
                <p>
                  {data.budget} · {data.timing}
                </p>
                <p>
                  {files.length
                    ? files.map((f) => f.name).join(", ")
                    : "No attachments"}
                </p>
                <button
                  type="button"
                  className="text-link"
                  onClick={() => move(0)}
                >
                  Edit details
                </button>
              </div>
              <label>
                Name
                <input {...field("name")} maxLength={80} autoComplete="off" />
              </label>
              <div className="fields">
                <label>
                  Email
                  <input
                    {...field("email")}
                    type="email"
                    maxLength={254}
                    autoComplete="off"
                  />
                </label>
                <label>
                  Phone
                  <input
                    {...field("phone")}
                    type="tel"
                    maxLength={20}
                    autoComplete="off"
                  />
                </label>
              </div>
              <label className="consent">
                <input
                  required
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => agree(e.target.checked)}
                />
                I understand this preview keeps my details in this tab and sends
                nothing to a business.
              </label>
            </>
          )}
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          <div className="wizard-actions flex items-center justify-between">
            {step > 0 && (
              <button
                type="button"
                className="text-link"
                onClick={() => move(step - 1)}
              >
                <Icon className="rotate-180" />
                Back
              </button>
            )}
            <button className="action ml-auto">
              {step === 5
                ? "Finish preview"
                : step === 4
                  ? "Review brief"
                  : "Continue"}{" "}
              <Icon />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
