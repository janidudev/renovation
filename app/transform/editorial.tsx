import Image from "next/image";
export { Hero } from "./hero";
import {
  root,
  services,
  featured,
  projects,
  steps,
  questions,
  guideAlt,
  guidePhotos,
  teamMembers,
  accreditations,
  clientTestimonials,
  caption,
} from "@/lib/transform";
import { guides } from "@/lib/transform-guides";
import { guideSlugs } from "../home/content";
import { Gallery } from "./gallery";
import { Enquiry } from "./form";
import { ProjectsFilter } from "./projects-filter";
import { GoogleReviewsSection } from "./google-reviews";
import { live } from "@/lib/delivery";

export function Picture({
  file,
  alt,
  sizes = "(max-width:720px) 94vw, 50vw",
  priority = false,
}: {
  file: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <Image fill src={root + file} alt={alt} sizes={sizes} preload={priority} />
  );
}

export function Title({
  label,
  title,
  text,
}: {
  label: string;
  title: string;
  text?: string;
}) {
  return (
    <section className="wrap lead">
      <small>{label}</small>
      <h1>{title}</h1>
      {text && <p>{text}</p>}
    </section>
  );
}

export function SectionTitle({
  label,
  title,
  href,
  link,
}: {
  label: string;
  title: string;
  href?: string;
  link?: string;
}) {
  return (
    <div className="section-title" data-reveal>
      <div>
        <small>{label}</small>
        <h2>{title}</h2>
      </div>
      {href && (
        <a className="under" href={href}>
          {link} ↗
        </a>
      )}
    </div>
  );
}

type TrustItem = {
  kicker: string;
  lead: string;
  detail: string;
  href?: string;
};

const trustItems: readonly TrustItem[] = [
  { kicker: "Established", lead: "Since 2006", detail: "Design & build in Melbourne" },
  { kicker: "Director-led", lead: "Clive & Greg", detail: "Personally across every build" },
  { kicker: "Contracts", lead: "Fixed-price", detail: "Clear scope & schedule" },
  { kicker: "Built archive", lead: "19 projects", detail: "Renovations, extensions & new homes", href: "/projects" },
  { kicker: "Accredited", lead: "Master Builders", detail: "Registered & Green Living" },
  { kicker: "Service region", lead: "Brunswick to Eltham", detail: "View Melbourne areas", href: "/service-areas" },
];

function TrustTrackList({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="trust-list" aria-hidden={hidden || undefined}>
      {trustItems.map((item) => {
        const inner = (
          <div className="trust-entry">
            <span className="trust-kicker">{item.kicker}</span>
            <div className="trust-line">
              <strong>{item.lead}</strong>
              <span>{item.detail}{item.href ? " ↗" : ""}</span>
            </div>
          </div>
        );
        return (
          <li key={(hidden ? "dup-" : "") + item.kicker} className="trust-item">
            {item.href ? (
              <a href={item.href} className="trust-link" tabIndex={hidden ? -1 : undefined}>
                {inner}
              </a>
            ) : (
              inner
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function TrustBar() {
  return (
    <section className="trust-marquee" aria-label="Studio credentials">
      <div className="trust-viewport">
        <div className="trust-track">
          <TrustTrackList />
          <TrustTrackList hidden />
        </div>
      </div>
    </section>
  );
}

export function ServiceGrid({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section className={"wrap section-space" + (showHeading ? "" : " service-showcase")}>
      {showHeading && (
        <SectionTitle label="Our services" title="Ways to transform your home." />
      )}
      <div className="services-grid" data-reveal-group>
        {services.map((s, i) => (
          <a href={"/services/" + s.slug} key={s.slug}>
            <div className="photo">
              <Picture
                file={s.photo}
                alt={s.alt}
                sizes={
                  i === 0
                    ? "(max-width:720px) 94vw, 50vw"
                    : "(max-width:720px) 94vw, 26vw"
                }
              />
            </div>
            <div className="service-overlay">
              <span>{s.scope}</span>
              <h3>
                {s.title}
                <em aria-hidden="true">↗</em>
              </h3>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export function Works({ all = false }: { all?: boolean }) {
  return (
    <section className="portfolio">
      <div className="wrap section-space">
        {!all && (
          <SectionTitle
            label="Selected work"
            title="Homes in focus."
            href="/projects"
            link="View all projects"
          />
        )}
        {all ? (
          <ProjectsFilter items={projects} root={root} />
        ) : (
          <div className="works" data-reveal-group>
            {featured.map((p) => (
              <article key={p.slug}>
                <a href={"/projects/" + p.slug}>
                  <div className="photo">
                    <Picture file={p.cover} alt={p.name} />
                  </div>
                  <small>{p.category}</small>
                  <h3>
                    {p.location}
                    <span>↗</span>
                  </h3>
                </a>
                <p>{p.story}</p>
                <a className="under" href={"/projects/" + p.slug}>
                  View project ↗
                </a>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section className="spread wrap section-space">
      <div className="photo photo-portrait" data-reveal>
        <Picture
          file="process/step-1.webp"
          alt="A builder and homeowner talking inside the timber frame of her home"
        />
      </div>
      <div data-reveal>
        <small>The renovation experience</small>
        <h2>It starts with listening.</h2>
        <p>
          Walk us through a morning in your kitchen. Show us the corner everyone
          squeezes past. These are the details Greg and Clive look for when they
          first visit your home.
        </p>
        <a className="under" href="/process">
          From first visit to handover ↗
        </a>
      </div>
    </section>
  );
}

export function Interiors() {
  const files = [
    "projects/coburg-1/05-backlit-arched-mirrors-above.webp",
    "projects/brunswick-1/09-library-wall-with-timber-shelving.webp",
    "projects/princes-hill-1/10-kitchen-with-a-stone-island.webp",
  ];
  return (
    <section className="wrap section-space lined">
      <SectionTitle
        label="Interior gallery"
        title="A closer look."
        href="/before-and-after"
        link="Explore interiors"
      />
      <Gallery
        frames={files.map((f) => ({ src: root + f, alt: caption(f) }))}
      />
    </section>
  );
}

export function Process() {
  return (
    <section className="wrap section-space spread process">
      <div>
        <small>Our process</small>
        <h2>From first sketch to front door.</h2>
        <div className="photo photo-portrait">
          <Picture
            file="process/step-5.webp"
            alt="Transform Homes builders reviewing architectural plans together on site"
          />
        </div>
      </div>
      <ol data-reveal-group>
        {steps.map(([t, p], i) => (
          <li key={t}>
            <small>0{i + 1}</small>
            <div>
              <h3>{t}</h3>
              <p>{p}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function ProcessDetailed() {
  return (
    <section className="wrap section-space lined">
      <SectionTitle
        label="Step by step"
        title="How every build unfolds."
      />
      <div className="process-steps" data-reveal-group>
        {steps.map(([title, copy, photo, alt], i) => (
          <article className="process-step-card" key={title}>
            <div className="photo photo-portrait">
              <Picture
                file={photo}
                alt={alt}
                sizes="(max-width:720px) 94vw, 44vw"
              />
            </div>
            <div className="process-step-body">
              <small>Step 0{i + 1}</small>
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function TeamCardGrid({
  members,
}: {
  members: readonly (typeof teamMembers)[number][];
}) {
  return (
    <div className="team-grid" data-reveal-group>
      {members.map((member) => (
        <article className="team-card" key={member.name}>
          <div className="photo photo-portrait">
            <Picture
              file={member.photo}
              alt={member.name + " — " + member.role + " at Transform Homes"}
              sizes="(max-width:720px) 46vw, 22vw"
            />
          </div>
          <h3>{member.name}</h3>
          <small>{member.role}</small>
        </article>
      ))}
    </div>
  );
}

export function People({
  showLeadership = true,
}: {
  showLeadership?: boolean;
}) {
  return (
    <section className="people">
      <div className="wrap section-space">
        <div className="spread">
          <div data-reveal>
            <small>The people behind the build</small>
            <h2>Meet Clive & Greg.</h2>
            <p>
              Transform Homes has been building in Melbourne since 2006. Founders
              Clive and Greg stay involved from the first conversation, working
              with our studio coordinator and dedicated site supervisors.
            </p>
            <a className="under" href="/about#team">
              View team ↗
            </a>
          </div>
          <div className="photo photo-portrait">
            <Picture
              file="about-and-impact/impact-header.webp"
              alt="Clive and Greg together outside a Melbourne building site"
            />
          </div>
        </div>
        {showLeadership && (
          <div className="people-leadership">
            <div className="people-leadership-head" data-reveal>
              <div>
                <small>Leadership & coordination</small>
                <h3>The people leading your build.</h3>
              </div>
              <a className="people-team-cta" href="/about#team">
                View all {teamMembers.length} team members ↗
              </a>
            </div>
            <TeamCardGrid members={teamMembers.slice(0, 4)} />
          </div>
        )}
      </div>
    </section>
  );
}

export function TeamSection() {
  return (
    <section className="wrap section-space lined" id="team">
      <SectionTitle
        label="On site & in studio"
        title="The Transform Homes team."
      />
      <TeamCardGrid members={teamMembers} />
    </section>
  );
}

export function AccreditationsSection({ lined = true }: { lined?: boolean }) {
  return (
    <section className={"wrap section-space" + (lined ? " lined" : "")}>
      <SectionTitle
        label="Accreditations & memberships"
        title="Built to industry standards."
      />
      <div className="accred-grid" data-reveal-group>
        {accreditations.map((item) => (
          <div className="accred-card" key={item.name}>
            <div className="accred-img">
              <Image
                src={root + item.photo}
                alt={item.name}
                width={180}
                height={100}
              />
            </div>
            <span>{item.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Testimonial() {
  return (
    <section className="reviews-band" id="reviews">
      <div className="wrap quote-block" data-reveal>
        <small>In the homeowner’s words</small>
        <blockquote>
          “Our renovation has transformed our house into a home and we're loving
          it.”
        </blockquote>
        <p className="quote-author">Jeremy B · Travancore</p>
        <a className="under" href="/projects/travancore-1">
          Explore the home ↗
        </a>
      </div>
      <div className="wrap reviews-stage">
        <GoogleReviewsSection items={clientTestimonials} root={root} />
      </div>
    </section>
  );
}

export function Journal({ all = false }: { all?: boolean }) {
  return (
    <section className="wrap section-space lined">
      <SectionTitle
        label="Field notes"
        title="The renovation journal."
        href={all ? undefined : "/guides"}
        link="All guides"
      />
      <div className="journal" data-reveal-group>
        {guides.slice(0, all ? guides.length : 3).map((g, i) => (
          <a key={g[1]} href={"/guides/" + guideSlugs[i]}>
            <div className="photo">
              <Picture file={guidePhotos[i]} alt={guideAlt[i]} />
            </div>
            <small>{g[0]}</small>
            <h3>{g[1]} ↗</h3>
          </a>
        ))}
      </div>
    </section>
  );
}

export function FAQ() {
  return (
    <section className="wrap section-space spread lined">
      <div data-reveal>
        <small>Before we begin</small>
        <h2>Your questions.</h2>
      </div>
      <div>
        {questions.map(([q, a]) => (
          <details key={q} className="faq-item">
            <summary>
              <span>{q}</span>
              <span className="faq-plus" aria-hidden="true">+</span>
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function ContactBlock() {
  return (
    <section className="contact-zone" id="enquiry">
      <div className="wrap section-space contact-grid">
        <div className="contact-aside" data-reveal>
          <small>Enquiries</small>
          <h2>Tell us about your home.</h2>
          <p>
            A suburb, a room and a few early thoughts are all we need to begin
            a practical conversation with Clive or Greg.
          </p>
          <div className="photo photo-portrait">
            <Picture
              file="testimonials-and-guide/faq-cta.webp"
              alt="A homeowner discussing a brochure with the project team"
            />
          </div>
          <dl className="studio-meta">
            <div>
              <dt>Studio</dt>
              <dd>16 Latitude Boulevard, Thomastown VIC</dd>
            </div>
            <div>
              <dt>Direct</dt>
              <dd>
                <a href="tel:0390000123">03 9000 0123</a> ·{" "}
                <a href="mailto:hello@transformhomes.com.au">
                  hello@transformhomes.com.au
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <Enquiry
          live={live}
          options={services.map(({ slug, title }) => ({ slug, title }))}
        />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <div>
          <a className="foot-brand" href="/">
            Transform Homes
          </a>
          <p>
            16 Latitude Boulevard
            <br />
            Thomastown, VIC · By appointment
          </p>
          <a href="tel:0390000123">03 9000 0123</a>
          <br />
          <a href="mailto:hello@transformhomes.com.au">
            hello@transformhomes.com.au
          </a>
        </div>
        <div>
          <small>Explore</small>
          {[
            "Projects",
            "About",
            "Process",
            "Guides",
            "FAQ",
            "Contact",
            "Service areas",
          ].map((v) => (
            <a key={v} href={"/" + v.toLowerCase().replace(" ", "-")}>
              {v}
            </a>
          ))}
        </div>
        <div>
          <small>Services</small>
          {services.map((s) => (
            <a key={s.slug} href={"/services/" + s.slug}>
              {s.title}
            </a>
          ))}
        </div>
      </div>
      <div className="wrap footline">
        <span>Private design preview · Transform Homes · Inner & northern Melbourne</span>
        <a href="/design-studio">Palette studio</a>
        <a href="/renovation-costs">Budget planner</a>
        <a href="/privacy">Privacy</a>
        <a href="/terms">Terms</a>
        <a href="https://www.instagram.com/transform.homes/">Instagram</a>
        <a href="https://www.facebook.com/transformhomesmelbourne">Facebook</a>
      </div>
    </footer>
  );
}
