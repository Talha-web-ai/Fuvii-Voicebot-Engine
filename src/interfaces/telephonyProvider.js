/**
 * TELEPHONY PROVIDER INTERFACE
 *
 * Purpose:
 * This file defines the interface contract for telephony providers
 * such as Exotel or Twilio.
 *
 * Integration team must implement these functions.
 *
 * This engine will call these methods without caring which provider is used.
 *
 * This ensures provider-agnostic design.
 */

export async function initiateOutboundCall(phoneNumber, metadata) {
  /**
   * Integration team must implement:
   *
   * Expected behavior:
   * - Initiates outbound call via telephony provider
   * - Connects call to voice engine
   *
   * Returns:
   * {
   *   callId: string
   * }
   */

  throw new Error("Telephony provider not implemented");
}

export async function transferCall(callId, escalationNumber) {
  /**
   * Integration team must implement:
   *
   * Transfers active call to human agent.
   */

  throw new Error("Telephony transfer not implemented");
}
