"use client";
import { useState, useRef, useEffect, useId } from "react";

type OptionItem = {
  slug: string;
  title: string;
};

const timelineOptions: OptionItem[] = [
  { slug: "Within 3 months", title: "Within 3 months" },
  { slug: "3 to 6 months", title: "3 to 6 months" },
  { slug: "6 to 12 months", title: "6 to 12 months" },
  { slug: "Flexible", title: "Flexible" },
];

export function ArchitecturalSelect({
  id,
  label,
  placeholder,
  value,
  options,
  onChange,
  optional = false,
  hasError = false,
}: {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  options: OptionItem[];
  onChange: (value: string) => void;
  optional?: boolean;
  hasError?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() => {
    const idx = options.findIndex((o) => o.slug === value);
    return idx >= 0 ? idx : 0;
  });
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listboxId = useId();
  const labelId = useId();

  const selected = options.find((o) => o.slug === value);

  useEffect(() => {
    if (!open) return;
    function handleOutside(event: MouseEvent | TouchEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
    };
  }, [open]);

  function selectIndex(idx: number) {
    const opt = options[idx];
    if (!opt) return;
    onChange(opt.slug);
    setActiveIndex(idx);
    setOpen(false);
    triggerRef.current?.focus();
  }

  function onTriggerKeyDown(e: React.KeyboardEvent<HTMLButtonElement>) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        const cur = options.findIndex((o) => o.slug === value);
        setActiveIndex(cur >= 0 ? cur : 0);
        setOpen(true);
      } else {
        setActiveIndex((prev) =>
          e.key === "ArrowDown"
            ? (prev + 1) % options.length
            : (prev - 1 + options.length) % options.length
        );
      }
    } else if (e.key === "Home" && open) {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === "End" && open) {
      e.preventDefault();
      setActiveIndex(options.length - 1);
    } else if (e.key === "Escape" && open) {
      e.preventDefault();
      setOpen(false);
    } else if ((e.key === "Enter" || e.key === " ") && open) {
      e.preventDefault();
      selectIndex(activeIndex);
    }
  }

  return (
    <div
      className={
        "arch-field arch-select" +
        (open ? " is-open" : "") +
        (hasError ? " is-invalid" : "")
      }
      ref={containerRef}
    >
      <span className="arch-label" id={labelId}>
        {label}
        {optional && <em> (optional)</em>}
      </span>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        className="arch-select-trigger"
        role="combobox"
        aria-labelledby={labelId}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-activedescendant={
          open ? `${listboxId}-opt-${activeIndex}` : undefined
        }
        onClick={() => {
          if (!open) {
            const cur = options.findIndex((o) => o.slug === value);
            setActiveIndex(cur >= 0 ? cur : 0);
          }
          setOpen((v) => !v);
        }}
        onKeyDown={onTriggerKeyDown}
      >
        <span className={"arch-select-title" + (selected ? "" : " is-placeholder")}>
          {selected ? selected.title : placeholder}
        </span>
        <svg
          className="arch-chevron"
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3 5.25L7 9.25L11 5.25"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open && (
        <ul
          id={listboxId}
          role="listbox"
          aria-labelledby={labelId}
          className="arch-select-menu"
        >
          {options.map((opt, idx) => {
            const isSelected = opt.slug === value;
            const isActive = idx === activeIndex;
            return (
              <li
                key={opt.slug}
                id={`${listboxId}-opt-${idx}`}
                role="option"
                aria-selected={isSelected}
                className={
                  "arch-select-option" +
                  (isSelected ? " is-selected" : "") +
                  (isActive ? " is-active" : "")
                }
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => selectIndex(idx)}
              >
                <span>{opt.title}</span>
                {isSelected && (
                  <span className="arch-opt-check" aria-hidden="true">
                    ✓
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export function Enquiry({
  live,
  options,
}: {
  live: boolean;
  options: { slug: string; title: string }[];
}) {
  const [pending, setPending] = useState(false),
    [done, setDone] = useState(false),
    [error, setError] = useState(""),
    [serviceErr, setServiceErr] = useState(false),
    [chosen, choose] = useState(""),
    [timeline, setTimeline] = useState(""),
    [note, setNote] = useState("");
  const busy = useRef(false),
    attempt = useRef({ body: "", id: "" }),
    panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = new URLSearchParams(location.search);
    choose(options.find((o) => o.slug === q.get("service"))?.slug || "");
    setNote(
      [q.get("project"), q.get("palette"), q.get("estimate")]
        .filter(Boolean)
        .join(" · ")
        .slice(0, 1000)
    );
  }, [options]);

  useEffect(() => {
    if (done) panel.current?.focus();
  }, [done]);

  if (done)
    return (
      <div className="brief-sheet received" ref={panel} tabIndex={-1} role="status" aria-live="polite">
        <div className="flight-stage" aria-hidden="true">
          <svg viewBox="0 0 144 76" width="144" height="76">
            <path
              className="trail"
              d="M8 64 C 38 18, 76 16, 106 38"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="4 5"
            />
            <g className="plane">
              <path
                fill="currentColor"
                d="M0 11 27 0 18 25 12 15 23 4 9 13Z"
              />
            </g>
            <circle
              className="tick-ring"
              cx="116"
              cy="40"
              r="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <path
              className="tick"
              d="m107 41 6.5 6.5 13-14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <small>{live ? "Enquiry received" : "Preview confirmation · Demo mode"}</small>
        <h2>Your renovation journey starts here.</h2>
        <p>
          {live
            ? "Thank you for getting in touch. Your enquiry has been received, and our team looks forward to discussing your renovation."
            : "Thank you for getting in touch. Your enquiry has been received in this preview — no message was transmitted externally."}
        </p>
        <div className="received-actions">
          <a className="action" href="/projects">
            Explore completed projects ↗
          </a>
          <a className="under" href="/">
            Return to homepage ↗
          </a>
        </div>
      </div>
    );

  return (
    <form
      className="brief-sheet shortform"
      noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        if (busy.current) return;
        const form = e.currentTarget;
        const f = new FormData(form);
        const name = String(f.get("name") || "").trim();
        const email = String(f.get("email") || "").trim();
        const phone = String(f.get("phone") || "").trim();
        const suburb = String(f.get("suburb") || "").trim();
        const message = String(f.get("message") || "").trim();

        setServiceErr(false);
        setError("");

        if (!name) {
          setError("Please enter your full name.");
          form.querySelector<HTMLInputElement>('input[name="name"]')?.focus();
          return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          setError("Please enter a valid email address.");
          form.querySelector<HTMLInputElement>('input[name="email"]')?.focus();
          return;
        }
        if (phone && !/^(?=(?:[^0-9]*[0-9]){8,})[+0-9 ()-]{8,20}$/.test(phone)) {
          setError("Please enter a valid Australian phone number or leave it blank.");
          form.querySelector<HTMLInputElement>('input[name="phone"]')?.focus();
          return;
        }
        if (!suburb) {
          setError("Please enter your suburb or postcode.");
          form.querySelector<HTMLInputElement>('input[name="suburb"]')?.focus();
          return;
        }
        if (!chosen) {
          setServiceErr(true);
          setError("Please select your renovation type.");
          document.getElementById("enquiry-service-select")?.focus();
          return;
        }
        if (!message) {
          setError("Please briefly describe what you would like to change.");
          form.querySelector<HTMLTextAreaElement>('textarea[name="message"]')?.focus();
          return;
        }

        busy.current = true;
        setPending(true);
        try {
          if (f.get("website")) throw Error();
          if (live) {
            const brief = {
              service: chosen,
              consent: true,
              website: "",
              details: {
                "Full name": name,
                Email: email,
                ...(phone ? { Phone: phone } : {}),
                "Suburb or postcode": suburb,
                ...(timeline ? { Timeline: timeline } : {}),
                "What would you change?": message,
              },
            };
            const body = JSON.stringify(brief);
            if (body !== attempt.current.body)
              attempt.current = { body, id: crypto.randomUUID() };
            const post = new FormData();
            post.set(
              "brief",
              JSON.stringify({ ...brief, id: attempt.current.id })
            );
            const r = await fetch("/api/quotes", {
              method: "POST",
              body: post,
              signal: AbortSignal.timeout(22000),
            });
            if (!r.ok || (await r.json()).id !== attempt.current.id)
              throw Error();
          } else {
            await new Promise((resolve) => setTimeout(resolve, 420));
          }
          setDone(true);
        } catch {
          setError(
            "We could not confirm your enquiry. Check your details and try again."
          );
        } finally {
          busy.current = false;
          setPending(false);
        }
      }}
    >
      <fieldset disabled={pending}>
        <legend className="sr">Your renovation enquiry</legend>
        <label className="arch-field arch-underline">
          <span className="arch-label">Full name</span>
          <input
            name="name"
            autoComplete="name"
            placeholder="Sarah Mitchell"
            maxLength={120}
            required
          />
        </label>
        <label className="arch-field arch-underline">
          <span className="arch-label">Email address</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="sarah@example.com.au"
            required
            maxLength={254}
          />
        </label>
        <label className="arch-field arch-underline">
          <span className="arch-label">
            Phone <em>(optional)</em>
          </span>
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            placeholder="0400 000 000"
          />
        </label>
        <label className="arch-field arch-underline">
          <span className="arch-label">Suburb or postcode</span>
          <input
            name="suburb"
            required
            placeholder="Brunswick, 3056"
            maxLength={120}
            autoComplete="address-level2"
          />
        </label>
        <div className="full arch-select-row">
          <ArchitecturalSelect
            id="enquiry-service-select"
            label="Renovation type"
            placeholder="Select a project type"
            value={chosen}
            options={options}
            hasError={serviceErr}
            onChange={(val) => {
              choose(val);
              setServiceErr(false);
            }}
          />
          <ArchitecturalSelect
            id="enquiry-timeline-select"
            label="Preferred timing"
            placeholder="Flexible"
            value={timeline}
            options={timelineOptions}
            optional
            onChange={setTimeline}
          />
        </div>
        <label className="full arch-field arch-pad">
          <span className="arch-label">What would you like to change?</span>
          <textarea
            required
            name="message"
            placeholder="A room, a layout idea or anything you have in mind..."
            maxLength={1500}
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </label>
        <label className="trap" aria-hidden="true">
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
        <div className="full form-footer">
          <p className="fine">
            {live
              ? "Submitting shares these details with our project team."
              : "Private demonstration preview. No enquiry is transmitted."}{" "}
            <a href="/privacy">Privacy</a>
          </p>
          <button
            type="submit"
            className={"action submit-btn" + (pending ? " is-pending" : "")}
            aria-busy={pending}
          >
            {pending && <span className="btn-spinner" aria-hidden="true" />}
            <span>
              {pending
                ? "Sending…"
                : live
                  ? "Send enquiry ↗"
                  : "Preview enquiry ↗"}
            </span>
          </button>
        </div>
      </fieldset>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
