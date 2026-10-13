
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const token = process.env.NOTION_API_KEY;
  const dataSourceId = process.env.NOTION_DATA_SOURCE_ID;

  if (!token || !dataSourceId) {
    return NextResponse.json(
      {
        ok: false,
        error: "Missing environment variables",
        hasApiKey: Boolean(token),
        hasDataSourceId: Boolean(dataSourceId),
      },
      { status: 500 }
    );
  }

  const headers = {
    Authorization: `Bearer ${token}`,
    "Notion-Version": "2025-09-03",
    "Content-Type": "application/json",
  };

  try {
    const schemaResponse = await fetch(
      `https://api.notion.com/v1/data_sources/${dataSourceId}`,
      { headers, cache: "no-store" }
    );

    const schema = await schemaResponse.json();

    if (!schemaResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          step: "Read data source",
          status: schemaResponse.status,
          error: schema.message ?? "Notion request failed",
        },
        { status: 502 }
      );
    }

    const queryResponse = await fetch(
      `https://api.notion.com/v1/data_sources/${dataSourceId}/query`,
      {
        method: "POST",
        headers,
        cache: "no-store",
        body: JSON.stringify({ page_size: 10 }),
      }
    );

    const query = await queryResponse.json();

    if (!queryResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          step: "Query data source",
          status: queryResponse.status,
          error: query.message ?? "Notion query failed",
        },
        { status: 502 }
      );
    }

    const properties = Object.entries(
      schema.properties ?? {}
    ).map(([name, value]: [string, any]) => ({
      name,
      type: value.type,
    }));

    return NextResponse.json({
      ok: true,
      dataSource:
        schema.title?.map((item: any) => item.plain_text).join("") ??
        "Connected",
      properties,
      totalReturned: query.results?.length ?? 0,
      articles: (query.results ?? []).map((page: any) => ({
        id: page.id,
        title:
          page.properties?.Title?.title
            ?.map((item: any) => item.plain_text)
            .join("") ??
          page.properties?.Name?.title
            ?.map((item: any) => item.plain_text)
            .join("") ??
          "(title not found)",
        status:
          page.properties?.Status?.select?.name ??
          page.properties?.Status?.status?.name ??
          "(no Status property)",
        slug:
          page.properties?.Slug?.rich_text
            ?.map((item: any) => item.plain_text)
            .join("") ??
          "",
      })),
    });
  } catch (error) {
    console.error("Notion diagnostic error:", error);

    return NextResponse.json(
      {
        ok: false,
        error: "Could not connect to Notion",
      },
      { status: 500 }
    );
  }
}
