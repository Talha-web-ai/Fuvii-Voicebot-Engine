/**
 * PRODUCTION SAFE SESSION MANAGER
 *
 * Prevents memory leaks and ensures session safety.
 */

import { v4 as uuidv4 } from "uuid";
import { STAGES } from "../config/stages.js";
import { SESSION_TIMEOUT_MS } from "../config/constants.js";
import { logInfo } from "../utils/logger.js";

const sessions = new Map();

/**
 * Creates new call session safely
 */
export function createSession(tenantId, callerPhone) {

  if (!tenantId) {
    throw new Error("tenantId required");
  }

  const sessionId = uuidv4();

  const session = {
    sessionId,
    tenantId,
    callerPhone: callerPhone || "unknown",
    stage: STAGES.GREETING,
    entities: {},
    confusionCount: 0,
    interestScore: 0,
    language: "en",
    createdAt: Date.now(),
    lastUpdatedAt: Date.now()
  };

  sessions.set(sessionId, session);

  logInfo("Session created", { sessionId });

  return session;
}

/**
 * Fetch session safely
 */
export function getSession(sessionId) {

  if (!sessionId) return null;

  const session = sessions.get(sessionId);

  if (!session) return null;

  // expire old sessions
  if (Date.now() - session.lastUpdatedAt > SESSION_TIMEOUT_MS) {

    sessions.delete(sessionId);

    logInfo("Session expired", { sessionId });

    return null;
  }

  return session;
}

/**
 * Update session safely
 */
export function updateSession(sessionId, updates) {

  const session = getSession(sessionId);

  if (!session) return null;

  Object.assign(session, updates);

  session.lastUpdatedAt = Date.now();

  return session;
}
