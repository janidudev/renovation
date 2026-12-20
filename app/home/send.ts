import { slugs } from "./content";
import type { Brief } from "./brief";
export async function send(
  id: string,
  brief: Brief,
  details: Record<string, string>,
  files: File[],
  website: string,
) {
  const { room, ...preferences } = brief;
  const form = new FormData();
  form.set(
    "brief",
    JSON.stringify({
      id,
      service: slugs[room],
      details,
      website,
      consent: true,
      ...preferences,
    }),
  );
  files.forEach((file) => form.append("files", file));
  const response = await fetch("/api/quotes", {
    method: "POST",
    body: form,
    signal: AbortSignal.timeout(22000),
  });
  if (!response.ok || (await response.json()).id !== id)
    throw Error("Unconfirmed");
  sessionStorage.removeItem("formaPlan");
  sessionStorage.setItem("formaReceipt", id);
  location.assign("/enquire/confirmation");
}
