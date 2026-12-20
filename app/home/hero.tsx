import Image from "next/image";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <picture className="hero-art">
        <source
          media="(max-width:760px)"
          srcSet="/images/hero/olive-terrace-mobile.avif"
          type="image/avif"
        />
        <source
          media="(max-width:760px)"
          srcSet="/images/hero/olive-terrace-mobile.webp"
          type="image/webp"
        />
        <source srcSet="/images/hero/olive-terrace.avif" type="image/avif" />
        <Image
          className="hero-photo"
          src="/images/hero/olive-terrace.webp"
          alt="Travertine island and olive joinery opening onto a sunlit Sydney terrace garden"
          unoptimized
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
        />
      </picture>
      <div className="frame hero-layout">
        <div className="hero-copy">
          <h1 id="hero-title">
            <span>Room to</span>
            <em>live better.</em>
          </h1>
          <p>Kitchen, bathroom &amp; home renovations in Sydney.</p>
          <div className="hero-actions">
            <a className="btn" href="/enquire">
              Request a quote
            </a>
            <a className="hero-projects" href="/projects">
              Explore our projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
