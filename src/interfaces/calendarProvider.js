/**
 * CALENDAR INTEGRATION INTERFACE
 *
 * Integration team will connect Google Calendar or internal booking system.
 */

export async function bookAppointment(bookingDetails) {
  /**
   * bookingDetails:
   * {
   *   name,
   *   phone,
   *   date,
   *   time
   * }
   */

  throw new Error("Calendar provider not implemented");
}
