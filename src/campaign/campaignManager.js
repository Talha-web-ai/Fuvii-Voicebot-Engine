/**
 * PRODUCTION SAFE CAMPAIGN MANAGER
 */

import { v4 as uuidv4 } from "uuid";
import { initiateOutboundCall } from "../interfaces/telephonyProvider.js";
import { logInfo, logError } from "../utils/logger.js";

const campaigns = new Map();

export function createCampaign(tenantId, phoneNumbers) {

  if (!tenantId) throw new Error("tenantId required");

  if (!Array.isArray(phoneNumbers) || phoneNumbers.length === 0) {
    throw new Error("phoneNumbers must be non-empty array");
  }

  const campaignId = uuidv4();

  const campaign = {
    campaignId,
    tenantId,
    phoneNumbers,
    status: "CREATED",
    createdAt: Date.now(),
    progress: {
      total: phoneNumbers.length,
      called: 0,
      failed: 0
    }
  };

  campaigns.set(campaignId, campaign);

  return campaign;
}

export async function startCampaign(campaignId) {

  const campaign = campaigns.get(campaignId);

  if (!campaign) {
    throw new Error("Campaign not found");
  }

  campaign.status = "RUNNING";

  for (const phoneNumber of campaign.phoneNumbers) {

    try {

      await Promise.race([
        initiateOutboundCall(phoneNumber, {
          tenantId: campaign.tenantId,
          campaignId
        }),

        new Promise((_, reject) =>
          setTimeout(() => reject(new Error("Call timeout")), 10000)
        )
      ]);

      campaign.progress.called++;

      logInfo("Call success", { phoneNumber });

    } catch (error) {

      campaign.progress.failed++;

      logError("Call failed", {
        phoneNumber,
        error: error.message
      });
    }
  }

  campaign.status = "COMPLETED";

  return campaign;
}
