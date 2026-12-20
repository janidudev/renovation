# Transform Homes — Site-Wide Animation & Motion Plan

## 1. Motion Philosophy
Restrained, architectural motion built exclusively on GPU-composited `transform` and `opacity` (plus subtle `border-color`/`background-color` transitions).
- **Easing:** `cubic-bezier(0.22, 1, 0.36, 1)` (calm architectural settle, never bouncy).
- **LCP safety:** Primary hero photographs (`Hero` and `.panoramic`) remain at `opacity: 1` on initial render so LCP is never delayed.
- **Accessibility:** All animations pause or resolve immediately under `@media (prefers-reduced-motion: reduce)` and on `focusin`.

---

## 2. Global Chrome & Shared Components
| Component | Motion / Trigger | Timing & Behavior |
| :--- | :--- | :--- |
| **Header (`.mast`)** | Scroll (`scrollY > 18`) + nav hover/active | Sticky backdrop transition (`250ms`), left-to-right `scaleX` link underline (`240ms`), mobile drawer reveal |
| **Horizontal Trust Bar (`TrustBar`)** | Continuous loop + hover/focus pause | GPU `translate3d(-50%, 0, 0)` marquee (`42s` desktop / `30s` mobile), edge gradient mask, pauses on hover/focus, wraps statically if `prefers-reduced-motion: reduce` |
| **Scroll Reveals (`ScrollReveals`)** | Post-hydration `IntersectionObserver` + scroll safety | Initializes inside `useEffect` after hydration (0 hydration mismatches), staggers `[data-reveal-group] > *` at `55ms` steps (`560ms` `riseReveal`), re-runs on route change |
| **FAQ Accordion (`.faq-item`)** | `<details>` toggle | `+` icon rotates `45deg` (`220ms`), answer paragraph enters via `rise` (`200ms`) |
| **Lightbox Gallery (`Gallery`)** | Click frame / arrow keys | `220ms` modal scale-fade reveal (`modalReveal`), hover image zoom (`scale(1.03)`) |
| **Enquiry Form (`Enquiry`)** | Focus, dropdown open, submit | Smooth underline focus sweep (`200ms`), `140ms` compact dropdown reveal, button spinner, and `1.35s` paper-plane arc -> checkmark confirmation |

---

## 3. Page-by-Page Animation Choreography
1. **Homepage (`/`):**
   - *Above fold:* Staggered `Hero` copy (`0ms` eyebrow -> `rise` headline -> `80ms` intro -> `140ms` CTAs); `hero-kitchen.webp` stays immediately visible (`opacity: 1`); continuous horizontal `TrustBar` below hero.
   - *Below fold:* Staggered `ServiceGrid` bento cards -> `Works` 3-up featured projects -> `Experience` split reveal -> `Interiors` staggered gallery -> `Process` 6-step list stagger -> `People` reveal -> `Testimonial` quote & 3-card stagger -> `Journal` 3-up stagger -> `FAQ` -> `ContactBlock` split reveal.
2. **Services Overview (`/services`) & Detail (`/services/[slug]`):**
   - `.lead` staggered entrance (`small` -> `h1` -> `p`), `.panoramic` subtle settle (`scale(1.03 -> 1)` over `800ms`), staggered numbered planning steps (`[data-reveal-group]`), related project reveal, `FAQ`, and `ContactBlock`.
3. **Projects Overview (`/projects`) & Case Studies (`/projects/[slug]`):**
   - `.lead` staggered entrance, interactive category filter buttons (`All` / `Renovations & extensions` / `New home builds`), `ProjectsFilter` staggered 19-project grid, `.panoramic` cover settle, and `Gallery` staggered lightbox grid.
4. **Process (`/process`):**
   - `.lead` entrance, `Process` summary + staggered `ProcessDetailed` 6-step photo cards (`step-1` to `step-6`), and `ContactBlock`.
5. **About (`/about`):**
   - `.lead` entrance, `People` split reveal, panoramic group photo settle, 13-card `TeamSection` staggered portrait grid, 5-badge `AccreditationsSection` stagger, and `ContactBlock`.
6. **Guides (`/guides` & `/guides/[slug]`):**
   - `.lead` entrance, staggered `Journal` grid, `.panoramic` cover settle, and `.article` prose reveal.
7. **Service Areas (`/service-areas` & `/service-areas/[slug]`):**
   - `.lead` entrance, staggered `.area-chip` links, local project split reveal, and `ContactBlock`.
8. **Enquire (`/enquire`), Contact (`/contact`), FAQ (`/faq`):**
   - `.lead` entrance, `ContactBlock` split reveal, underline focus transitions, compact custom dropdowns, and paper-plane submission flight.
