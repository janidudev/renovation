export default {
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/services/:scope(laundry-renovations|custom-joinery)",
        destination: "/services/home-renovations",
        permanent: false,
      },
      {
        source:
          "/projects/:concept(mosman|bronte|balmain|paddington|manly|glebe|ashfield)",
        destination: "/projects",
        permanent: false,
      },
      {
        source:
          "/service-areas/:region(eastern-suburbs|inner-west|lower-north-shore|upper-north-shore|northern-beaches|sydney-cbd-and-inner-city|hills-district|western-sydney|parramatta|sutherland-shire-and-st-george)",
        destination: "/service-areas",
        permanent: false,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};
