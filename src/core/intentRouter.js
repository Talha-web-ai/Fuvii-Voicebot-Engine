/**
 * SAFE INTENT ROUTER
 */

export function detectIntent(text) {

  if (!text || typeof text !== "string") {
    return "UNKNOWN";
  }

  const t = text.toLowerCase();

  if (t.includes("price")) return "PRICE_QUERY";

  if (t.includes("book")) return "BOOKING_INTENT";

  if (t.includes("agent") || t.includes("human")) {
    return "HUMAN_REQUEST";
  }

  return "GENERAL";
}
