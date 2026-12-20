import { z } from "zod";
import { limit, reply, fail } from "@/lib/api";
import { slugs } from "@/lib/catalog";
import { live } from "@/lib/delivery";
const short = z.string().trim().min(1).max(120);
const schema = z.strictObject({
  id: z.uuid(),
  service: z.enum(slugs),
  consent: z.literal(true),
  website: z.literal(""),
  details: z
    .strictObject({
      "Full name": short,
      Email: z.email().max(254),
      Phone: z
        .string()
        .regex(/^(?=(?:[^0-9]*[0-9]){8,})[+0-9 ()-]{8,20}$/)
        .optional(),
      "Suburb or postcode": short,
      Property: z.enum(["House", "Apartment", "Townhouse", "Other"]).optional(),
      "Building access or strata notes": short.optional(),
      "Current condition": short.optional(),
      "What would you change?": z.string().trim().min(1).max(1500),
      Budget: short.optional(),
      Timeline: short.optional(),
    })
    .refine(
      (d) =>
        d.Property !== "Apartment" || !!d["Building access or strata notes"],
    ),
  palette: z.string().max(300).optional(),
  estimate: z.string().max(500).optional(),
  project: short.optional(),
});
export async function POST(req: Request) {
  if (!live) return fail(503);
  if (req.headers.get("origin") !== new URL(req.url).origin) return fail(403);
  const size = Number(req.headers.get("content-length"));
  if (!size || size > 4200000) return fail(413);
  try {
    if (!(await limit(req))) return fail(429);
    const form = await req.formData().catch(() => null);
    if (!form) return fail(400);

    let raw: unknown;
    try {
      raw = JSON.parse(String(form.get("brief")));
    } catch {
      return fail(400);
    }
    const result = schema.safeParse(raw);
    if (!result.success) return fail(400);
    const data = result.data,
      files = form.getAll("files");
    if (files.length > 5) return fail(400);
    const out = new FormData();
    out.set("brief", JSON.stringify(data));
    let total = 0;
    for (const [index, file] of files.entries()) {
      if (
        !(file instanceof File) ||
        !file.size ||
        (total += file.size) > 4000000
      )
        return fail(400);
      const bytes = Buffer.from(await file.slice(0, 16).arrayBuffer());
      const ext =
        bytes.subarray(0, 3).toString("hex") === "ffd8ff"
          ? "jpg"
          : bytes.subarray(0, 8).toString("hex") === "89504e470d0a1a0a"
            ? "png"
            : bytes.toString("ascii", 0, 4) === "RIFF" &&
                bytes.toString("ascii", 8, 12) === "WEBP"
              ? "webp"
              : bytes.toString("ascii", 0, 5) === "%PDF-"
                ? "pdf"
                : "";
      if (
        !ext ||
        file.type !==
          (ext === "pdf"
            ? "application/pdf"
            : "image/" + (ext === "jpg" ? "jpeg" : ext))
      )
        return fail(400);
      out.append("files", file, "attachment-" + index + "." + ext);
    }
    const response = await fetch(process.env.FORMA_QUOTE_URL!, {
      method: "POST",
      headers: {
        Authorization: "Bearer " + process.env.FORMA_QUOTE_TOKEN,
        "Idempotency-Key": data.id,
      },
      body: out,
      redirect: "error",
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) return fail(502);
    const receipt = await response.json();
    if (receipt?.accepted !== true || receipt.id !== data.id) return fail(502);
    return reply({ id: data.id });
  } catch {
    return fail(503);
  }
}
