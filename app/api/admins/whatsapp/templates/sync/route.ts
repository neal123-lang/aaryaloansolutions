// import { NextResponse } from "next/server";
// import { prisma } from "@/lib/prisma";
// import { requireAdmin } from "@/lib/require-admin";
// import { getMetaTemplates } from "@/lib/whatsapp";

// export async function POST() {
//   const { response } = await requireAdmin(["SUPER_ADMIN", "ADMIN"]);

//   if (response) return response;

//   try {
//     const result = await getMetaTemplates();
//     const templates = result.data ?? [];

//     for (const template of templates) {
//       const components = template.components ?? [];

//       const header = components.find(
//         (component: any) => component.type === "HEADER",
//       );

//       const body = components.find(
//         (component: any) => component.type === "BODY",
//       );

//       const footer = components.find(
//         (component: any) => component.type === "FOOTER",
//       );

//       const category = ["MARKETING", "UTILITY", "AUTHENTICATION"].includes(
//         template.category,
//       )
//         ? template.category
//         : "UNKNOWN";

//       const statusMap: Record<string, string> = {
//         APPROVED: "APPROVED",
//         PENDING: "PENDING",
//         REJECTED: "REJECTED",
//         PAUSED: "PAUSED",
//         DISABLED: "DISABLED",
//       };

//       const status = statusMap[template.status] ?? "UNKNOWN";

//       await prisma.whatsAppTemplate.upsert({
//         where: {
//           name: template.name,
//         },
//         create: {
//           metaTemplateId: template.id,
//           name: template.name,
//           language: template.language,
//           category: category as any,
//           status: status as any,
//           headerType: header?.format ?? null,
//           headerText: header?.text ?? null,
//           bodyText: body?.text ?? null,
//           footerText: footer?.text ?? null,
//           components,
//           lastSyncedAt: new Date(),
//         },
//         update: {
//           metaTemplateId: template.id,
//           language: template.language,
//           category: category as any,
//           status: status as any,
//           headerType: header?.format ?? null,
//           headerText: header?.text ?? null,
//           bodyText: body?.text ?? null,
//           footerText: footer?.text ?? null,
//           components,
//           lastSyncedAt: new Date(),
//         },
//       });
//     }

//     return NextResponse.json({
//       success: true,
//       synced: templates.length,
//       message: "WhatsApp templates synced successfully",
//     });
//   } catch (error) {
//     console.error("Template sync error:", error);

//     return NextResponse.json(
//       { error: "Failed to sync WhatsApp templates" },
//       { status: 500 },
//     );
//   }
// }

import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { getMetaTemplates } from "@/lib/whatsapp";

export const maxDuration = 120;

const STATUSES = new Set([
  "APPROVED",
  "PENDING",
  "REJECTED",
  "PAUSED",
  "DISABLED",
]);
const CATEGORIES = new Set(["MARKETING", "UTILITY", "AUTHENTICATION"]);

export async function POST() {
  const { response } = await requireAdmin(["SUPER_ADMIN", "ADMIN"]);
  if (response) return response;

  try {
    const result = await getMetaTemplates();
    const templates = (result.data ?? []) as any[];

    let synced = 0;
    let failed = 0;

    for (const template of templates) {
      if (!template?.id || !template?.name || !template?.language) {
        failed++;
        continue;
      }

      const components: any[] = Array.isArray(template.components)
        ? template.components
        : [];

      const header = components.find((c) => c.type === "HEADER");
      const body = components.find((c) => c.type === "BODY");
      const footer = components.find((c) => c.type === "FOOTER");

      const bodyText: string = body?.text ?? "";

      const variableNames = [
        ...new Set(
          (bodyText.match(/\{\{\s*(\w+)\s*\}\}/g) ?? []).map((m: string) =>
            m.replace(/[{}\s]/g, ""),
          ),
        ),
      ];

      // Anything Meta returns that our enums don't know becomes UNKNOWN.
      const category = CATEGORIES.has(template.category)
        ? template.category
        : "UNKNOWN";
      const status = STATUSES.has(template.status)
        ? template.status
        : "UNKNOWN";

      const data = {
        metaTemplateId: String(template.id),
        category: category as any,
        status: status as any,
        headerType: header?.format ?? null,
        headerText: header?.text ?? null,
        bodyText,
        footerText: footer?.text ?? null,
        components: components as Prisma.InputJsonValue,
        variableNames: variableNames as Prisma.InputJsonValue,
        lastSyncedAt: new Date(),
      };

      try {
        await prisma.whatsAppTemplate.upsert({
          where: {
            name_language: { name: template.name, language: template.language },
          },
          create: { ...data, name: template.name, language: template.language },
          update: data,
        });
        synced++;
      } catch (error) {
        failed++;
        console.error(`Template sync failed for ${template.name}:`, error);
      }
    }

    // Templates deleted on Meta must not stay selectable for campaigns.
    if (templates.length > 0) {
      await prisma.whatsAppTemplate.updateMany({
        where: {
          metaTemplateId: { notIn: templates.map((t) => String(t.id)) },
          status: { not: "DISABLED" },
        },
        data: { status: "DISABLED" },
      });
    }

    return NextResponse.json({
      success: true,
      synced,
      failed,
      message: "WhatsApp templates synced successfully.",
    });
  } catch (error) {
    console.error("Template sync error:", error);

    return NextResponse.json(
      { message: "Failed to sync WhatsApp templates." },
      { status: 500 },
    );
  }
}
