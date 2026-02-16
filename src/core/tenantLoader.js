/**
 * PRODUCTION SAFE TENANT LOADER
 */

import { logError } from "../utils/logger.js";

const tenants = {
  demo: {
    tenantId: "demo",
    businessName: "Demo Dental Clinic",
    pitch: "We help clinics increase patient walk-ins using AI.",
    escalationNumber: "+911234567890"
  }
};

export function loadTenant(tenantId) {

  if (!tenantId) {
    throw new Error("tenantId required");
  }

  const tenant = tenants[tenantId];

  if (!tenant) {

    logError("Tenant not found", { tenantId });

    throw new Error("Tenant configuration missing");
  }

  return tenant;
}
