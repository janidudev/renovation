"use client";
import { slugs } from "./content";
import { useEffect } from "react";
import { createContext, useContext, useState, type ReactNode } from "react";

export type Brief = {
  room: number;
  project?: string;
  palette?: string;
  estimate?: string;
};
type Context = { brief: Brief; update: (brief: Brief) => void };
const QuoteContext = createContext<Context | null>(null);
export function BriefProvider({
  children,
  projects,
}: {
  children: ReactNode;
  projects: { img: string; room: number; name: string }[];
}) {
  const [brief, set] = useState<Brief>({ room: -1 });
  function update(next: Brief) {
    set(next);
    try {
      if (next.room < 0) sessionStorage.removeItem("formaPlan");
      else sessionStorage.setItem("formaPlan", JSON.stringify(next));
    } catch {}
  }
  useEffect(() => {
    let saved: Brief = { room: -1 };
    try {
      saved = JSON.parse(sessionStorage.getItem("formaPlan") || '{"room":-1}');
    } catch {}
    const q = new URLSearchParams(location.search);
    const room = slugs.indexOf(q.get("service") || "");
    if (room === -1 && saved && slugs[saved.room]) set(saved);
    if (room >= 0)
      update({
        room,
        project:
          projects.find((p) => p.img === q.get("project") && p.room === room)
            ?.name ?? (room === saved?.room ? saved.project : undefined),
        palette:
          q.get("palette")?.slice(0, 300) ??
          (room === saved?.room ? saved.palette : undefined),
        estimate:
          q.get("estimate")?.slice(0, 500) ??
          (room === saved?.room ? saved.estimate : undefined),
      });
  }, [projects]);
  return (
    <QuoteContext.Provider value={{ brief, update }}>
      {children}
    </QuoteContext.Provider>
  );
}
export function useBrief() {
  return useContext(QuoteContext)!;
}
