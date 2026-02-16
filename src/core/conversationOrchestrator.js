/**
 * PRODUCTION SAFE CONVERSATION ORCHESTRATOR
 */

import { loadTenant } from "./tenantLoader.js";
import { detectIntent } from "./intentRouter.js";
import { getNextReply } from "../sales/salesFlow.js";
import { logError } from "../utils/logger.js";

export function handleTranscript(session, transcriptText) {
  try {

    if (!session) {
      throw new Error("Session required");
    }

    if (!transcriptText || transcriptText.trim() === "") {
      return {
        reply: "Sorry, I didn't catch that. Could you repeat?",
        escalate: false
      };
    }

    const tenant = loadTenant(session.tenantId);

    if (!tenant) {
      throw new Error("Tenant not found");
    }

    const intent = detectIntent(transcriptText);

    if (intent === "HUMAN_REQUEST") {
      return {
        reply: "Connecting you to a human agent.",
        escalate: true
      };
    }

    const reply = getNextReply(session, tenant, intent);

    return {
      reply,
      escalate: false
    };

  } catch (error) {

    logError("Conversation failure", {
      error: error.message
    });

    return {
      reply: "Please hold while we connect you to an agent.",
      escalate: true
    };
  }
}
