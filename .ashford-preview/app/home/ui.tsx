import Image from "next/image";

const symbols = {
  arrow: "M3 12h18m-7-7 7 7-7 7",
  diagonal: "M5 19 19 5M6 5h13v13",
  down: "M12 2v20m-7-7 7 7 7-7",
  chevron: "m5 9 7 7 7-7",
  close: "m4 4 16 16M20 4 4 20",
  menu: "M1 7h22M1 16h22",
  pin: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
  calendar: "M3 5h18v16H3zM7 2v6m10-6v6M3 10h18m-12 5 2 2 4-4",
  compare: "m8 7-5 5 5 5m8-10 5 5-5 5",
  plus: "M4 12h16m-8-8v16",
  tick: "m3 12 6 6L21 5",
  upload: "M12 16V3m-6 6 6-6 6 6M3 16v5h18v-5",
  home: "M1 11 12 2l11 9M4 9v12h16V9M9 21v-8h6v8",
  quote: "M5 2h10l5 5v15H5zM14 2v6h6M8 12h9m-9 4h7",
  plan: "M3 21V3h18v18H3Zm0-9h5m4 0h9M14 3v9m-4 9v-5M6 6h4M6 6v3m12 6v3h-4",
  tools: "M2 16 16 2l6 6L8 22zm3-3 3 3m0-6 2 2m1-5 3 3m0-6 2 2",
  managed: "m12 2 10 5-10 5L2 7Zm-10 10 10 5 10-5M2 17l10 5 10-5",
};
export function Icon({
  name = "arrow",
  size = 18,
  className = "",
}: {
  name?: keyof typeof symbols;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={size >= 26 ? 1 : 1.45}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={symbols[name]} />
    </svg>
  );
}
export function Brand() {
  return (
    <a
      href="#home"
      className="brand"
      aria-label="Ashford Kitchens & Bathrooms home"
    >
      Ashford<span>Kitchens &amp; Bathrooms</span>
    </a>
  );
}
export function Photo({
  id,
  alt = "",
  sizes = "(max-width: 700px) 92vw, 43vw",
  className = "",
}: {
  id: string;
  alt?: string;
  sizes?: string;
  className?: string;
}) {
  return (
    <Image
      src={"/ashford/" + id + ".webp"}
      alt={alt}
      fill
      sizes={sizes}
      className={"object-cover " + className}
    />
  );
}
export function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="kicker">{children}</p>;
}
export function QuoteLink({
  label = "Request a Quote",
  light = false,
}: {
  label?: string;
  light?: boolean;
}) {
  return (
    <a className={"action" + (light ? " light" : "")} href="#quote">
      {label}
      <Icon name="diagonal" />
    </a>
  );
}
export function TextLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a className="text-link" href={href}>
      {children}
      <Icon />
    </a>
  );
}
export const number = (i: number) => String(i + 1).padStart(2, "0");
