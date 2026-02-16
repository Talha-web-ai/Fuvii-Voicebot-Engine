/**
 * Entry point.
 * Integration team will connect telephony/STT here.
 */

import { createSession } from "./core/callSessionManager.js";
import { handleTranscript } from "./core/conversationOrchestrator.js";

// Demo simulation

const session = createSession("demo", "+919999999999");

const inputs = [
  "Hello",
  "I want to know price",
  "Yes book demo"
];

for (const input of inputs) {
  const result = handleTranscript(session, input);

  console.log("User:", input);
  console.log("Bot:", result.reply);
}
