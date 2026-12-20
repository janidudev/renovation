"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import { BriefProvider } from "../home/brief";
const Quote = dynamic(() => import("../home/quote").then((m) => m.Quote));
export function Detailed({ live }: { live: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="wrap detail-option">
      <details onToggle={(e) => setOpen(e.currentTarget.open)}>
        <summary>Prepare a detailed brief with photos or plans</summary>
        {open && (
          <BriefProvider projects={[]}>
            <Quote live={live} />
          </BriefProvider>
        )}
      </details>
    </div>
  );
}
