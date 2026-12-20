export const site = {
  name: "Transform Homes",
  origin:
    process.env.SITE_URL ||
    (process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000"),
};
export const contact = {
  phone: process.env.FORMA_PUBLIC_PHONE?.trim(),
  email: process.env.FORMA_PUBLIC_EMAIL?.trim(),
  address: process.env.FORMA_PUBLIC_ADDRESS?.trim(),
};
export const offers = [
  {
    slug: "kitchen-renovations",
    title: "Kitchen renovations",
    category: "Renovations",
    description: "Kitchen planning and installation",
  },
  {
    slug: "bathroom-renovations",
    title: "Bathroom renovations",
    category: "Renovations",
    description: "Bathroom design and fit-out",
  },
  {
    slug: "laundry-renovations",
    title: "Laundry renovations",
    category: "Renovations",
    description: "Laundry planning and storage",
  },
  {
    slug: "custom-joinery",
    title: "Custom joinery",
    category: "Renovations",
    description: "Fitted cabinetry and shelving",
  },
  {
    slug: "home-renovations",
    title: "Home renovations",
    category: "Renovations",
    description: "Whole-home planning, living spaces and coordinated fit-out",
  },
  {
    slug: "home-extensions",
    title: "Home extensions",
    category: "Extensions",
    description: "Extensions to existing homes",
  },
  {
    slug: "new-home-builds",
    title: "New home builds",
    category: "New builds",
    description: "Design and construction",
  },
] as const;
