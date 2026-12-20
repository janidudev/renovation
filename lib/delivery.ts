import "server-only";
export const live = Boolean(
  process.env.FORMA_ENABLE_DELIVERY === "true" &&
  process.env.FORMA_QUOTE_URL?.startsWith("https://") &&
  process.env.FORMA_QUOTE_TOKEN &&
  process.env.UPSTASH_REDIS_REST_URL &&
  process.env.UPSTASH_REDIS_REST_TOKEN &&
  process.env.CACHE_NAMESPACE &&
  process.env.DEMO_MODE !== "1",
);
