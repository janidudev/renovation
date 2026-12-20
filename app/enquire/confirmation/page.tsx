"use client";
import { useEffect, useState } from "react";
export default function Confirmation() {
  const [receipt, set] = useState("");
  useEffect(() => {
    set(sessionStorage.getItem("formaReceipt") || "");
  }, []);
  return (
    <section className="frame block-space">
      <div className="page-head">
        <h1>{receipt ? "Enquiry received" : "Quote enquiry"}</h1>
        <p>
          {receipt
            ? "Your reference is " + receipt
            : "No confirmed submission in this tab."}
        </p>
        <a className="btn" href="/">
          Return home
        </a>
      </div>
    </section>
  );
}
