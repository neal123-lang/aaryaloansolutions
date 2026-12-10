// const GRAPH_URL = "https://graph.facebook.com";

// function getConfig() {
//   const accessToken = process.env.META_ACCESS_TOKEN;
//   const wabaId = process.env.META_WABA_ID;
//   const phoneNumberId = process.env.META_PHONE_NUMBER_ID;
//   const version = process.env.WHATSAPP_API_VERSION;

//   if (!accessToken || !version) {
//     throw new Error("WhatsApp Meta environment variables are missing");
//   }

//   return { accessToken, wabaId, phoneNumberId, version };
// }

// /**
//  * Fetches ALL templates from Meta (follows pagination).
//  * Returns { data: [...] } so existing sync code using result.data keeps working.
//  */
// export async function getMetaTemplates() {
//   const { accessToken, wabaId, version } = getConfig();

//   if (!wabaId) {
//     throw new Error("META_WABA_ID is missing");
//   }

//   const first = new URL(`${GRAPH_URL}/${version}/${wabaId}/message_templates`);
//   first.searchParams.set(
//     "fields",
//     "id,name,status,category,language,components",
//   );
//   first.searchParams.set("limit", "100");

//   const all: unknown[] = [];
//   let next: string | null = first.toString();
//   let pages = 0;

//   while (next && pages < 20) {
//     const response: Response = await fetch(next, {
//       headers: { Authorization: `Bearer ${accessToken}` },
//       cache: "no-store",
//     });

//     const result = await response.json();

//     if (!response.ok) {
//       throw new Error(
//         result.error?.message || "Failed to fetch WhatsApp templates",
//       );
//     }

//     all.push(...(result.data ?? []));
//     next = result.paging?.next ?? null;
//     pages += 1;
//   }

//   return { data: all };
// }

// export type SendTemplateResult =
//   | { ok: true; messageId: string }
//   | { ok: false; errorCode: string; errorMessage: string };

// /**
//  * Sends one approved template message.
//  * `to` must be digits with country code (use normalizePhone).
//  * `bodyParams` fill {{1}}, {{2}}... in the template body, in order.
//  */
// export async function sendTemplateMessage(args: {
//   to: string;
//   templateName: string;
//   language: string;
//   bodyParams?: string[];
// }): Promise<SendTemplateResult> {
//   try {
//     const { accessToken, phoneNumberId, version } = getConfig();

//     if (!phoneNumberId) {
//       return {
//         ok: false,
//         errorCode: "CONFIG",
//         errorMessage: "META_PHONE_NUMBER_ID is missing",
//       };
//     }

//     const bodyParams = args.bodyParams ?? [];

//     const payload = {
//       messaging_product: "whatsapp",
//       to: args.to,
//       type: "template",
//       template: {
//         name: args.templateName,
//         language: { code: args.language },
//         ...(bodyParams.length > 0
//           ? {
//               components: [
//                 {
//                   type: "body",
//                   parameters: bodyParams.map((text) => ({
//                     type: "text",
//                     text,
//                   })),
//                 },
//               ],
//             }
//           : {}),
//       },
//     };

//     const response = await fetch(
//       `${GRAPH_URL}/${version}/${phoneNumberId}/messages`,
//       {
//         method: "POST",
//         headers: {
//           Authorization: `Bearer ${accessToken}`,
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(payload),
//         cache: "no-store",
//       },
//     );

//     const result = await response.json().catch(() => ({}));

//     if (!response.ok) {
//       return {
//         ok: false,
//         errorCode: String(result.error?.code ?? response.status),
//         errorMessage: String(
//           result.error?.error_data?.details ||
//             result.error?.message ||
//             "WhatsApp API request failed",
//         ).slice(0, 1000),
//       };
//     }

//     const messageId = result.messages?.[0]?.id;

//     if (!messageId) {
//       return {
//         ok: false,
//         errorCode: "NO_MESSAGE_ID",
//         errorMessage: "WhatsApp API did not return a message id",
//       };
//     }

//     return { ok: true, messageId };
//   } catch (error) {
//     return {
//       ok: false,
//       errorCode: "NETWORK",
//       errorMessage:
//         error instanceof Error ? error.message.slice(0, 1000) : "Network error",
//     };
//   }
// }

const GRAPH_URL = "https://graph.facebook.com";

function getConfig() {
  const accessToken = process.env.META_ACCESS_TOKEN;
  const wabaId = process.env.META_WABA_ID;
  const phoneNumberId = process.env.META_PHONE_NUMBER_ID;
  const version = process.env.WHATSAPP_API_VERSION;

  if (!accessToken || !version) {
    throw new Error("WhatsApp Meta environment variables are missing");
  }

  return { accessToken, wabaId, phoneNumberId, version };
}

/**
 * Fetches ALL templates from Meta (follows pagination).
 * Returns { data: [...] } so existing sync code using result.data keeps working.
 */
export async function getMetaTemplates() {
  const { accessToken, wabaId, version } = getConfig();

  if (!wabaId) {
    throw new Error("META_WABA_ID is missing");
  }

  const first = new URL(`${GRAPH_URL}/${version}/${wabaId}/message_templates`);
  first.searchParams.set(
    "fields",
    "id,name,status,category,language,components",
  );
  first.searchParams.set("limit", "100");

  const all: unknown[] = [];
  let next: string | null = first.toString();
  let pages = 0;

  while (next && pages < 20) {
    const response: Response = await fetch(next, {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.error?.message || "Failed to fetch WhatsApp templates",
      );
    }

    all.push(...(result.data ?? []));
    next = result.paging?.next ?? null;
    pages += 1;
  }

  return { data: all };
}

export type SendTemplateResult =
  | { ok: true; messageId: string }
  | { ok: false; errorCode: string; errorMessage: string };

/**
 * Sends one approved template message.
 * `to` must be digits with country code (use normalizePhone).
 * `bodyParams` fill {{1}}, {{2}}... in the template body, in order.
 */
export async function sendTemplateMessage(args: {
  to: string;
  templateName: string;
  language: string;
  bodyParams?: string[];
}): Promise<SendTemplateResult> {
  try {
    const { accessToken, phoneNumberId, version } = getConfig();

    if (!phoneNumberId) {
      return {
        ok: false,
        errorCode: "CONFIG",
        errorMessage: "META_PHONE_NUMBER_ID is missing",
      };
    }

    const bodyParams = args.bodyParams ?? [];

    const payload = {
      messaging_product: "whatsapp",
      to: args.to,
      type: "template",
      template: {
        name: args.templateName,
        language: { code: args.language },
        ...(bodyParams.length > 0
          ? {
              components: [
                {
                  type: "body",
                  parameters: bodyParams.map((text) => ({
                    type: "text",
                    text,
                  })),
                },
              ],
            }
          : {}),
      },
    };

    const debug = process.env.WHATSAPP_DEBUG === "true";

    if (debug) {
      console.log(
        "[WA SEND] request",
        JSON.stringify({
          url: `${GRAPH_URL}/${version}/${phoneNumberId}/messages`,
          payload,
        }),
      );
    }

    const response = await fetch(
      `${GRAPH_URL}/${version}/${phoneNumberId}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        cache: "no-store",
      },
    );

    const result = await response.json().catch(() => ({}));

    // Always log failures; log successes too when debugging.
    if (!response.ok || debug) {
      console.log(
        `[WA SEND] ${response.ok ? "OK" : "ERROR"} http=${response.status} to=${args.to} template=${args.templateName}/${args.language}`,
        JSON.stringify(result),
      );
    }

    if (!response.ok) {
      return {
        ok: false,
        errorCode: String(result.error?.code ?? response.status),
        errorMessage: String(
          result.error?.error_data?.details ||
            result.error?.message ||
            "WhatsApp API request failed",
        ).slice(0, 1000),
      };
    }

    const messageId = result.messages?.[0]?.id;

    if (!messageId) {
      return {
        ok: false,
        errorCode: "NO_MESSAGE_ID",
        errorMessage: "WhatsApp API did not return a message id",
      };
    }

    return { ok: true, messageId };
  } catch (error) {
    return {
      ok: false,
      errorCode: "NETWORK",
      errorMessage:
        error instanceof Error ? error.message.slice(0, 1000) : "Network error",
    };
  }
}

export type MetaResult<T> =
  | { ok: true; data: T }
  | { ok: false; code: string; message: string };

/**
 * Generic read-only call to the Graph API, e.g.
 *   metaGet("1234567890", { fields: "display_phone_number,quality_rating" })
 * Never throws; returns { ok: false, code, message } on any problem.
 */
export async function metaGet<T = any>(
  path: string,
  params: Record<string, string> = {},
): Promise<MetaResult<T>> {
  let config: ReturnType<typeof getConfig>;

  try {
    config = getConfig();
  } catch (error) {
    return {
      ok: false,
      code: "CONFIG",
      message: error instanceof Error ? error.message : "Missing configuration",
    };
  }

  try {
    const url = new URL(`${GRAPH_URL}/${config.version}/${path}`);

    for (const [key, value] of Object.entries(params)) {
      url.searchParams.set(key, value);
    }

    const response = await fetch(url.toString(), {
      headers: { Authorization: `Bearer ${config.accessToken}` },
      cache: "no-store",
    });

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
      return {
        ok: false,
        code: String(result.error?.code ?? response.status),
        message: String(result.error?.message ?? "Request failed").slice(
          0,
          500,
        ),
      };
    }

    return { ok: true, data: result as T };
  } catch (error) {
    return {
      ok: false,
      code: "NETWORK",
      message:
        error instanceof Error ? error.message.slice(0, 500) : "Network error",
    };
  }
}
