import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { metaGet } from "@/lib/whatsapp";

export const runtime = "nodejs";
export const maxDuration = 30;

type EnvState = "ok" | "missing" | "placeholder";
type CheckStatus = "CONNECTED" | "ACTION_REQUIRED" | "NOT_CONNECTED";

function stateOf(
  value: string | undefined,
  kind: "token" | "id" | "version" | "text",
): EnvState {
  const v = value?.trim();

  if (!v) return "missing";
  if (v.toLowerCase().startsWith("your_")) return "placeholder";
  if (kind === "id" && !/^\d+$/.test(v)) return "placeholder";
  if (kind === "version" && !/^v\d+\.\d+$/.test(v)) return "placeholder";

  return "ok";
}

function explainMetaError(code: string, message: string) {
  if (code === "190") {
    return "The access token is invalid or has expired. Create a permanent system-user token and update META_ACCESS_TOKEN.";
  }
  if (code === "100") {
    return "Meta could not find this ID, or the token has no access to it. Check the ID and the token's permissions.";
  }
  if (code === "10" || code === "200") {
    return "The token does not have the required WhatsApp permissions.";
  }
  if (code === "NETWORK") {
    return "The server could not reach Meta. Check the server's internet connection.";
  }
  return `${message} (code ${code})`;
}

// GET /api/admins/whatsapp/account
export async function GET() {
  const { response } = await requireAdmin(["SUPER_ADMIN", "ADMIN"]);
  if (response) return response;

  try {
    const token = process.env.META_ACCESS_TOKEN;
    const wabaId = process.env.META_WABA_ID?.trim();
    const phoneNumberId = process.env.META_PHONE_NUMBER_ID?.trim();
    const apiVersion = process.env.WHATSAPP_API_VERSION?.trim();
    const cronSecret = process.env.CRON_SECRET;

    /* ---------------------- server configuration ---------------------- */

    const configuration = [
      {
        key: "META_ACCESS_TOKEN",
        label: "Access token",
        state: stateOf(token, "token"),
        optional: false,
        hint: "Permanent system-user token with WhatsApp permissions.",
      },
      {
        key: "META_WABA_ID",
        label: "WhatsApp Business Account ID",
        state: stateOf(wabaId, "id"),
        optional: false,
        hint: "Numeric WABA ID from WhatsApp Manager.",
      },
      {
        key: "META_PHONE_NUMBER_ID",
        label: "Phone number ID",
        state: stateOf(phoneNumberId, "id"),
        optional: false,
        hint: "Numeric phone number ID (not the phone number itself).",
      },
      {
        key: "WHATSAPP_API_VERSION",
        label: "Graph API version",
        state: stateOf(apiVersion, "version"),
        optional: false,
        hint: "For example v23.0.",
      },
      {
        key: "CRON_SECRET",
        label: "Scheduler secret",
        state: stateOf(cronSecret, "text"),
        optional: true,
        hint: "Needed only for scheduled campaigns.",
      },
    ];

    const envReady = configuration
      .filter((item) => !item.optional)
      .every((item) => item.state === "ok");

    /* --------------------------- live Meta data ------------------------ */

    let phone: Record<string, string | null> | null = null;
    let waba: Record<string, string | null> | null = null;
    let phoneBelongsToWaba: boolean | null = null;
    let phoneError: { code: string; message: string } | null = null;
    let wabaError: { code: string; message: string } | null = null;

    if (envReady && wabaId && phoneNumberId) {
      const [phoneCore, phoneExtra, wabaInfo, wabaPhones] = await Promise.all([
        metaGet<any>(phoneNumberId, {
          fields:
            "display_phone_number,verified_name,quality_rating,code_verification_status,name_status,status,platform_type",
        }),
        // Optional fields: if Meta rejects them, the page still works.
        metaGet<any>(phoneNumberId, {
          fields: "messaging_limit_tier,throughput,account_mode",
        }),
        metaGet<any>(wabaId, {
          fields:
            "name,currency,account_review_status,business_verification_status",
        }),
        metaGet<any>(`${wabaId}/phone_numbers`, {
          fields: "id,display_phone_number",
          limit: "50",
        }),
      ]);

      if (phoneCore.ok) {
        const core = phoneCore.data;
        const extra = phoneExtra.ok ? phoneExtra.data : null;

        phone = {
          displayPhoneNumber: core.display_phone_number ?? null,
          verifiedName: core.verified_name ?? null,
          qualityRating: core.quality_rating ?? null,
          codeVerificationStatus: core.code_verification_status ?? null,
          nameStatus: core.name_status ?? null,
          status: core.status ?? null,
          platformType: core.platform_type ?? null,
          messagingLimitTier: extra?.messaging_limit_tier ?? null,
          throughput: extra?.throughput?.level ?? null,
          accountMode: extra?.account_mode ?? null,
        };
      } else {
        phoneError = { code: phoneCore.code, message: phoneCore.message };
      }

      if (wabaInfo.ok) {
        waba = {
          name: wabaInfo.data.name ?? null,
          currency: wabaInfo.data.currency ?? null,
          accountReviewStatus: wabaInfo.data.account_review_status ?? null,
          businessVerificationStatus:
            wabaInfo.data.business_verification_status ?? null,
        };
      } else {
        wabaError = { code: wabaInfo.code, message: wabaInfo.message };
      }

      if (wabaPhones.ok && Array.isArray(wabaPhones.data?.data)) {
        phoneBelongsToWaba = wabaPhones.data.data.some(
          (item: { id?: string }) => item.id === phoneNumberId,
        );
      }
    }

    /* --------------------------- local statistics ---------------------- */

    const since = new Date(Date.now() - 30 * 86_400_000);

    const [
      sent,
      failed,
      skipped,
      approvedTemplates,
      totalTemplates,
      optedInContacts,
      runningCampaigns,
    ] = await Promise.all([
      prisma.campaignRecipient.count({ where: { sentAt: { gte: since } } }),
      prisma.campaignRecipient.count({
        where: { status: "FAILED", failedAt: { gte: since } },
      }),
      prisma.campaignRecipient.count({
        where: { status: "SKIPPED", createdAt: { gte: since } },
      }),
      prisma.whatsAppTemplate.count({ where: { status: "APPROVED" } }),
      prisma.whatsAppTemplate.count(),
      prisma.contact.count({
        where: { status: "ACTIVE", whatsappConsent: "OPTED_IN" },
      }),
      prisma.campaign.count({
        where: { status: { in: ["RUNNING", "QUEUING"] } },
      }),
    ]);

    const attempted = sent + failed;

    /* -------------------------------- checks --------------------------- */

    const checks: {
      key: string;
      title: string;
      description: string;
      status: CheckStatus;
      detail: string;
    }[] = [];

    // 1. Server configuration
    const badConfig = configuration.filter(
      (item) => !item.optional && item.state !== "ok",
    );

    checks.push({
      key: "config",
      title: "Server configuration",
      description: "Meta credentials in your .env file",
      status: badConfig.length === 0 ? "CONNECTED" : "ACTION_REQUIRED",
      detail:
        badConfig.length === 0
          ? "All required credentials are set."
          : `Fix in .env: ${badConfig
              .map(
                (item) =>
                  `${item.key} (${item.state === "missing" ? "missing" : "placeholder value"})`,
              )
              .join(", ")}.`,
    });

    // 2. Connection to Meta
    const bothFailed = phoneError && wabaError;
    const tokenProblem = [phoneError, wabaError].find((e) => e?.code === "190");

    checks.push({
      key: "connection",
      title: "Meta connection",
      description: "Access token accepted by the Graph API",
      status: !envReady
        ? "NOT_CONNECTED"
        : tokenProblem || bothFailed
          ? "ACTION_REQUIRED"
          : "CONNECTED",
      detail: !envReady
        ? "Waiting for server configuration."
        : tokenProblem
          ? explainMetaError(tokenProblem.code, tokenProblem.message)
          : bothFailed
            ? explainMetaError(phoneError!.code, phoneError!.message)
            : "Meta accepted the access token.",
    });

    // 3. WhatsApp Business Account
    checks.push({
      key: "waba",
      title: "WhatsApp Business Account",
      description: "WABA is reachable with this token",
      status: !envReady
        ? "NOT_CONNECTED"
        : waba
          ? "CONNECTED"
          : "ACTION_REQUIRED",
      detail: !envReady
        ? "Waiting for server configuration."
        : waba
          ? `${waba.name ?? "Business account"} · verification: ${
              waba.businessVerificationStatus ?? "not reported"
            }`
          : wabaError
            ? explainMetaError(wabaError.code, wabaError.message)
            : "Could not read the account.",
    });

    // 4. Phone number
    let phoneStatus: CheckStatus = "CONNECTED";
    let phoneDetail = "";

    if (!envReady) {
      phoneStatus = "NOT_CONNECTED";
      phoneDetail = "Waiting for server configuration.";
    } else if (!phone) {
      phoneStatus = "ACTION_REQUIRED";
      phoneDetail = phoneError
        ? explainMetaError(phoneError.code, phoneError.message)
        : "Could not read the phone number.";
    } else if (phoneBelongsToWaba === false) {
      phoneStatus = "ACTION_REQUIRED";
      phoneDetail =
        "This phone number ID is not part of the configured WhatsApp Business Account. Check that META_WABA_ID and META_PHONE_NUMBER_ID belong together.";
    } else if (phone.status && phone.status !== "CONNECTED") {
      phoneStatus = "ACTION_REQUIRED";
      phoneDetail = `The number's status in Meta is ${phone.status}. It must be CONNECTED to send messages.`;
    } else {
      phoneDetail = `${phone.displayPhoneNumber ?? "Phone number"} is registered and connected.`;
    }

    checks.push({
      key: "phone",
      title: "Phone number",
      description: "Registration and ownership",
      status: phoneStatus,
      detail: phoneDetail,
    });

    // 5. Templates
    checks.push({
      key: "templates",
      title: "Approved templates",
      description: "Templates synced from Meta",
      status: approvedTemplates > 0 ? "CONNECTED" : "ACTION_REQUIRED",
      detail:
        approvedTemplates > 0
          ? `${approvedTemplates} approved of ${totalTemplates} synced templates.`
          : totalTemplates > 0
            ? "Templates are synced, but none is approved yet."
            : "No templates synced yet. Open Message templates and press Sync from Meta.",
    });

    // 6. Consent
    checks.push({
      key: "consent",
      title: "Contacts with consent",
      description: "Active contacts that can receive campaigns",
      status: optedInContacts > 0 ? "CONNECTED" : "ACTION_REQUIRED",
      detail:
        optedInContacts > 0
          ? `${optedInContacts} active contacts have recorded opt-in consent.`
          : "No contact has recorded consent yet, so campaigns would send to nobody.",
    });

    // 7. Scheduler (optional)
    const schedulerReady = stateOf(cronSecret, "text") === "ok";

    checks.push({
      key: "scheduler",
      title: "Scheduled sending",
      description: "Optional: needed for scheduled campaigns",
      status: schedulerReady ? "CONNECTED" : "NOT_CONNECTED",
      detail: schedulerReady
        ? "CRON_SECRET is set. Call /api/cron/run-scheduled every minute."
        : "Set CRON_SECRET and call /api/cron/run-scheduled every minute to send scheduled campaigns.",
    });

    return NextResponse.json({
      configuration,
      envReady,
      meta: {
        checkedAt: new Date().toISOString(),
        phone,
        waba,
        phoneBelongsToWaba,
        ids: {
          wabaId: stateOf(wabaId, "id") === "ok" ? wabaId : null,
          phoneNumberId:
            stateOf(phoneNumberId, "id") === "ok" ? phoneNumberId : null,
          apiVersion:
            stateOf(apiVersion, "version") === "ok" ? apiVersion : null,
        },
      },
      checks,
      stats: {
        sent,
        failed,
        skipped,
        successRate:
          attempted > 0 ? Math.round((sent / attempted) * 1000) / 10 : null,
        approvedTemplates,
        totalTemplates,
        optedInContacts,
        runningCampaigns,
      },
    });
  } catch (error) {
    console.error("WhatsApp account error:", error);

    return NextResponse.json(
      { message: "Unable to check the WhatsApp account." },
      { status: 500 },
    );
  }
}
