import { photoUrl } from "./photos";
import Image from "next/image";
const paths = {
  arrow: "M3 12h18m-7-7 7 7-7 7",
  up: "M5 19 19 5M6 5h13v13",
  down: "m5 9 7 7 7-7",
  menu: "M1 7h22M1 17h22",
  close: "M4 4l16 16M4 20 20 4",
  pin: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  calendar: "M3 5h18v16H3zM3 10h18M7 2v6m10-6v6m-9 7 3 3 5-5",
  design:
    "M2 21V3h13v5M2 12h6V3M2 17h4m2 4H2m9-3 10-10-3-3L8 15l-1 4zM16 7l3 3m-7 11h10",
  paper: "M4 2h11l5 5v15H4zM15 2v6h5M8 8h3m-3 4h8m-8 4h4m1 2 1.5 1.5L18 16",
  layers: "M1 7l11-5 11 5-11 5zM1 12l11 5 11-5M1 17l11 5 11-5",
  home: "M1 11 12 2l11 9M4 9v12h16V9M9 21v-8h6v8",
};
export function Icon({
  name = "arrow",
  size = 20,
}: {
  name?: keyof typeof paths;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={size > 26 ? 1 : 1.55}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
export function Logo() {
  return (
    <a className="brand" href="/">
      <span>Forma Living</span>
      <span>Renovations</span>
    </a>
  );
}
export function Photo({
  img,
  alt,
  sizes = "(max-width: 760px) 96vw, 48vw",
}: {
  img: string;
  alt: string;
  sizes?: string;
}) {
  return <Image src={photoUrl(img)} alt={alt} fill sizes={sizes} />;
}
