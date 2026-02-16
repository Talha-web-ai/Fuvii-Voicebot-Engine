/**
 * PRODUCTION SAFE SALES FLOW ENGINE
 */

import { STAGES } from "../config/stages.js";

export function getNextReply(session, tenant, intent) {

  switch (session.stage) {

    case STAGES.GREETING:
      session.stage = STAGES.QUALIFICATION;
      return `Hello, thank you for calling ${tenant.businessName}. How can I assist you today?`;

    case STAGES.QUALIFICATION:
      session.stage = STAGES.PITCH;
      session.interestScore += 1;
      return tenant.pitch;

    case STAGES.PITCH:
      session.stage = STAGES.BOOKING;
      session.interestScore += 2;
      return "Would you like to schedule a demo?";

    case STAGES.BOOKING:
      session.stage = STAGES.CONFIRMATION;
      session.interestScore += 3;
      return "Please provide your preferred date and time.";

    case STAGES.CONFIRMATION:
      session.stage = STAGES.END;
      return "Your request has been recorded. Our team will contact you shortly.";

    default:
      return "Thank you for calling.";
  }
}
