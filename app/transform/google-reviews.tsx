"use client";
import { useState } from "react";
import Image from "next/image";

export type ReviewItem = {
  name: string;
  suburb: string;
  photo: string;
  projectSlug?: string;
  quote: string;
};

function GoogleGIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="google-g-icon"
    >
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

function RatingStars() {
  // Verified directory rating ~4.4 / 5: 4 full gold stars + 1 40%-filled star
  return (
    <span className="g-stars" aria-label="4.4 out of 5 stars on Google">
      {[0, 1, 2, 3].map((i) => (
        <svg
          key={i}
          width="15"
          height="15"
          viewBox="0 0 20 20"
          aria-hidden="true"
          className="g-star"
          style={{ animationDelay: i * 90 + "ms" }}
        >
          <path
            fill="#FBBC05"
            d="M10 1.4l2.58 5.23 5.77.84-4.17 4.07.98 5.75L10 14.57l-5.16 2.72.98-5.75L1.65 7.47l5.77-.84L10 1.4z"
          />
        </svg>
      ))}
      <svg
        width="15"
        height="15"
        viewBox="0 0 20 20"
        aria-hidden="true"
        className="g-star"
        style={{ animationDelay: "360ms" }}
      >
        <defs>
          <linearGradient id="g-star-40">
            <stop offset="45%" stopColor="#FBBC05" />
            <stop offset="45%" stopColor="#DAD6CC" />
          </linearGradient>
        </defs>
        <path
          fill="url(#g-star-40)"
          d="M10 1.4l2.58 5.23 5.77.84-4.17 4.07.98 5.75L10 14.57l-5.16 2.72.98-5.75L1.65 7.47l5.77-.84L10 1.4z"
        />
      </svg>
    </span>
  );
}

function ReviewCard({
  item,
  root,
  expanded,
  onToggle,
  duplicate = false,
}: {
  item: ReviewItem;
  root: string;
  expanded: boolean;
  onToggle: () => void;
  duplicate?: boolean;
}) {
  const isLong = item.quote.length > 210;
  return (
    <article className="g-review-card" aria-hidden={duplicate || undefined}>
      <div className="g-card-top">
        <div className="g-reviewer">
          <div className="g-avatar">
            <Image
              src={root + item.photo}
              alt={duplicate ? "" : item.name}
              width={48}
              height={48}
            />
          </div>
          <div>
            <strong>{item.name}</strong>
            <span>{item.suburb}</span>
          </div>
        </div>
        <span className="g-card-badge" title="Verified client story">
          <GoogleGIcon size={16} />
        </span>
      </div>

      <p className={"g-quote" + (expanded ? " is-expanded" : "")}>
        “{item.quote}”
      </p>

      <div className="g-card-foot">
        {isLong && !duplicate ? (
          <button
            type="button"
            className="g-read-btn"
            aria-expanded={expanded}
            onClick={onToggle}
          >
            {expanded ? "Show less" : "Read more"}
          </button>
        ) : (
          <span />
        )}
        {item.projectSlug && (
          <a
            href={"/projects/" + item.projectSlug}
            className="g-proj-link"
            tabIndex={duplicate ? -1 : undefined}
          >
            View project ↗
          </a>
        )}
      </div>
    </article>
  );
}

export function GoogleReviewsSection({
  items,
  root,
}: {
  items: readonly ReviewItem[];
  root: string;
}) {
  const [viewAll, setViewAll] = useState(false);
  const [paused, setPaused] = useState(false);
  const [expandedName, setExpandedName] = useState<string | null>(null);

  const isMarqueePaused = paused || expandedName !== null;

  return (
    <div className="g-reviews-wrap">
      <div className="g-summary-bar" data-reveal>
        <div className="g-summary-brand">
          <div className="g-pill-icon">
            <GoogleGIcon size={24} />
          </div>
          <div>
            <div className="g-summary-title">
              <strong>4.4</strong>
              <RatingStars />
              <span className="g-summary-tag">Google rating</span>
            </div>
            <p className="g-summary-sub">
              {items.length} verified Melbourne homeowner testimonials
            </p>
          </div>
        </div>

        <div className="g-controls">
          {!viewAll && (
            <button
              type="button"
              className="g-ctrl-btn"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
            >
              {paused ? "Resume glide" : "Pause glide"}
            </button>
          )}
          <button
            type="button"
            className={"g-ctrl-btn" + (viewAll ? " is-active" : "")}
            onClick={() => setViewAll((v) => !v)}
            aria-pressed={viewAll}
          >
            {viewAll ? "Animated strip" : `View all ${items.length} reviews`}
          </button>
        </div>
      </div>

      {viewAll ? (
        <div className="g-reviews-grid" data-reveal-group>
          {items.map((item) => (
            <ReviewCard
              key={item.name}
              item={item}
              root={root}
              expanded={expandedName === item.name}
              onToggle={() =>
                setExpandedName((cur) => (cur === item.name ? null : item.name))
              }
            />
          ))}
        </div>
      ) : (
        <div
          className={
            "g-marquee-viewport" + (isMarqueePaused ? " is-paused" : "")
          }
        >
          <div className="g-marquee-track">
            <div className="g-marquee-group">
              {items.map((item) => (
                <ReviewCard
                  key={item.name}
                  item={item}
                  root={root}
                  expanded={expandedName === item.name}
                  onToggle={() =>
                    setExpandedName((cur) =>
                      cur === item.name ? null : item.name
                    )
                  }
                />
              ))}
            </div>
            <div className="g-marquee-group" aria-hidden="true">
              {items.map((item) => (
                <ReviewCard
                  key={"dup-" + item.name}
                  item={item}
                  root={root}
                  expanded={false}
                  onToggle={() => {}}
                  duplicate
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
