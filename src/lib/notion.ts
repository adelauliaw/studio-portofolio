import { Client } from "@notionhq/client";

const notion = new Client({ auth: process.env.NOTION_TOKEN });

export type Project = {
  id: string;
  title: string;
  city?: string;
  category?: string;
  order: number;
  slug?: string;
  cover?: string | null;
  gallery?: string[];
};

const text = (rt?: any[]) => rt?.[0]?.plain_text ?? "";
const fileUrl = (f?: any) =>
  f?.file?.url || f?.external?.url || null;

/** Map 1 page -> Project (sesuaikan NAMA properti) */
function mapPage(page: any): Project {
  const p = page.properties;
  const title = p.Name?.title?.[0]?.plain_text ?? "Untitled";
  const city = text(p.City?.rich_text);
  const category = p.Category?.select?.name ?? "";
  const order = p.Order?.number ?? 0;
  const slug = text(p.Slug?.rich_text);
  const coverFromProp =
    p.Cover?.files?.length ? fileUrl(p.Cover.files[0]) : null;
  const coverFromPage =
    page.cover?.external?.url || page.cover?.file?.url || null;

  const gallery: string[] = (p.Gallery?.files || [])
    .map((x: any) => fileUrl(x))
    .filter(Boolean);

  return {
    id: page.id,
    title,
    city,
    category,
    order,
    slug,
    cover: coverFromProp || coverFromPage,
    gallery,
  };
}

/** Ambil semua project yang Published = true, urut by Order */
export async function fetchProjects(): Promise<Project[]> {
  const resp = await notion.databases.query({
    database_id: process.env.NOTION_DATABASE_ID!,
    filter: { property: "Published", checkbox: { equals: true } },
    sorts: [{ property: "Order", direction: "ascending" }],
  });
  return resp.results.map(mapPage);
}
