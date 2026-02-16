/**
 * CLASSIFIES CALL OUTCOME
 *
 * Used for CRM tracking and analytics.
 */

export function classifyOutcome(session) {
  if (!session) return "UNKNOWN";

  if (session.stage === "CONFIRMATION") {
    return "BOOKED";
  }

  if (session.confusionCount > 2) {
    return "FAILED";
  }

  if (session.interestScore > 5) {
    return "INTERESTED";
  }

  return "UNQUALIFIED";
}
