/**
 * CRM INTEGRATION INTERFACE
 *
 * Stores lead and call outcome data.
 */

export async function createLead(leadData) {
  throw new Error("CRM provider not implemented");
}

export async function updateCallOutcome(callId, outcome) {
  throw new Error("CRM provider not implemented");
}
