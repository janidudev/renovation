# Forma Living Renovations delivery report

The main workspace contains the Forma Living website. The earlier Ashford preview is a separate design study. The inherited work supplied the Forma Living identity, photography and 46 pages. Final work repaired the material texture URL, refined scroll reveals to preserve text contrast, completed the reference and local asset inventories, updated the project instructions and reran the release checks.

## Design and content

The captured before and after views at 1440 and 390 pixels show the same desktop navigation, mobile menu, hero crop and two-line heading. The warm palette, Newsreader and DM Sans, page templates and responsive layout carry through the site. The longer mobile service line wraps naturally and the calls to action remain visible. Scroll reveals retain their translation and image motion. Text stays at full contrast during the reveal.

- Five dedicated services, with the whole-home service reachable from the homepage planning directory and the services navigation.
- Seven concept projects with overview, objectives, finishes, comparison, a gallery with links to full images, related projects and a preselected enquiry action. The featured homepage keeps six projects and the index includes all seven.
- Ten Sydney area pages, eight homeowner guides, and dedicated planning, studio, comparison, FAQ, contact and quote pages.
- A configurable business identity and contact settings, page metadata, canonical URLs and a sitemap. The demo uses noindex and carries independent portfolio and concept labels.

## Image delivery

The [local asset inventory](forma-assets.csv) includes 35 WebP images and two AVIF hero variants, with original generation filenames, dimensions and sizes. Desktop and mobile hero sources use art-directed crops. Supporting images reserve space and use responsive, lazy-loaded image delivery. The [reference audit](transform-business-audit.md) records the provenance boundary. Only original generated concept artwork ships with Forma Living.

## Verification

- Chrome route sweep at 1440 and 390 pixels checked 46 pages at both widths, with 69 linked destinations checked. No broken images or local links, missing image alt attributes, viewport overflow or old business identity were reported.
- Desktop and mobile interaction checks covered navigation, service selection, comparisons by keyboard, palettes, budget estimates, suburb lookup, FAQ, project-to-quote context and completing a sample quote with an attachment. The demo made no submission requests. Targeted axe scans found zero violations in the tested states.
- The JaniduDev performance audit and release check passed with zero findings. The homepage used 183 KiB of initial gzipped scripts against the existing 185 KiB budget. The clean demo build passed all three smoke tests.

Local production homepage results from Lighthouse 13.9.0

| Metric | Desktop | Mobile |
| --- | ---: | ---: |
| Performance | 100 | 99 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 69 | 69 |
| Largest Contentful Paint | 0.5 s | 1.6 s |
| Cumulative Layout Shift | 0.002 | 0 |
| Total Blocking Time | 0 ms | 90 ms |

The SEO score reflects the intentional indexing restriction. These are local lab measurements. Production INP and a sustained 60 FPS on real devices were not independently measured. Live quotation delivery depends on a configured receiving system and was outside the demo test. [Delivery configuration](../DESIGN.md)
