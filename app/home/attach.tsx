import type { ReactNode } from "react";
import type { Brief } from "./brief";
import { slugs } from "./content";
import { Icon } from "./ui";
export function Attach({
  selection,
  children,
}: {
  selection: Brief;
  children: ReactNode;
}) {
  const service = [2, 3].includes(selection.room)
    ? "home-renovations"
    : slugs[selection.room];
  const query = new URLSearchParams({ service });
  if (selection.palette) query.set("palette", selection.palette);
  if (selection.estimate) query.set("estimate", selection.estimate);
  return (
    <a className="btn" href={"/enquire?" + query}>
      {children}
      <Icon />
    </a>
  );
}
