import { site } from "@/lib/site";
import { areas, projects, services } from "@/lib/transform";
import { pages } from "./pages";
import { guideSlugs } from "./home/content";
export default function sitemap() {
  return [
    "",
    "services",
    "about",
    "enquire",
    ...Object.keys(pages),
    ...areas.map((a) => "service-areas/" + a.toLowerCase()),
    ...services.map((s) => "services/" + s.slug),
    ...projects.map((p) => "projects/" + p.slug),
    ...guideSlugs.map((g) => "guides/" + g),
  ].map((path) => ({ url: new URL("/" + path, site.origin).href }));
}
