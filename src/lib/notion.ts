// src/lib/notion.ts
import { Client } from "@notionhq/client";
import type { PageObjectResponse } from "@notionhq/client/build/src/api-endpoints";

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

const notion = new Client({ auth: process.env.NOTION_TOKEN });

// Aliasing tipe properties biar gampang
type Props = PageObjectResponse["properties"];

/* =========================
   Helper tanpa 'any'
   ========================= */

const getTitle = (props: Props, key: string): string => {
  const prop = props[key];
  if (prop?.type === "title") {
    return prop.title[0]?.plain_text ?? "";
  }
  return "";
};

const getRichText = (props: Props, key: string): string => {
  const prop = props[key];
  if (prop?.type === "rich_text") {
    return prop.rich_text[0]?.plain_text ?? "";
  }
  return "";
};

const getSelect = (props: Props, key: string): string => {
  const prop = props[key];
  if (prop?.type === "select") {
    return prop.select?.name ?? "";
  }
  return "";
};

const getCheckbox = (props: Props, key: string): boolean => {
  const prop = props[key];
  if (prop?.type === "checkbox") {
    return prop.checkbox;
  }
  return false;
};

const getNumber = (props: Props, key: string): number => {
  const prop = props[key];
  if (prop?.type === "number") {
    return prop.number ?? 0;
  }
  return 0;
};

// Ambil URL file pertama dari property "files"
const getFirstFileUrl = (props: Props, key: string): string | null => {
  const prop = props[key];
  if (!prop || prop.type !== "files") return null;

  const f = prop.files[0];
  if (!f) return null;

  if ("file" in f && f.file) return f.file.url;
  if ("external" in f && f.external) return f.external.url;
  return null;
};

// Ambil semua URL file dari property "files"
const getAllFileUrls = (props: Props, key: string): string[] => {
  const prop = props[key];
  if (!prop || prop.type !== "files") return [];

  return prop.files
    .map((f) => {
      if ("file" in f && f.file) return f.file.url;
      if ("external" in f && f.external) return f.external.url;
      return null;
    })
    .filter((u): u is string => Boolean(u));
};

// Ambil URL cover dari page.cover (file/external)
const pageCoverUrl = (page: PageObjectResponse): string | null => {
  const c = page.cover;
  if (!c) return null;

  if ("file" in c && c.file) return c.file.url;
  if ("external" in c && c.external) return c.external.url;
  return null;
};

// Type guard untuk memastikan objek adalah PageObjectResponse
const isFullPage = (r: unknown): r is PageObjectResponse => {
  return typeof r === "object" && r !== null && "object" in r && (r as { object?: string }).object === "page";
};

/* =========================
   Mapper Page -> Project
   ========================= */
function mapPage(page: PageObjectResponse): Project {
  const p = page.properties;

  const title = getTitle(p, "Name") || "Untitled";
  const city = getRichText(p, "City");
  const category = getSelect(p, "Category");
  const order = getNumber(p, "Order");
  const slug = getRichText(p, "Slug");

  const coverFromProp = getFirstFileUrl(p, "Cover");
  const coverFromPage = pageCoverUrl(page);
  const gallery = getAllFileUrls(p, "Gallery");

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

/* =========================
   Public API
   ========================= */

// Ambil semua project Published = true, urut by Order
export async function fetchProjects(): Promise<Project[]> {
  const resp = await notion.databases.query({
    database_id: process.env.NOTION_DATABASE_ID!,
    filter: { property: "Published", checkbox: { equals: true } },
    sorts: [{ property: "Order", direction: "ascending" }],
  });

  const pages = resp.results.filter(isFullPage);
  return pages.map(mapPage);
}

/* (Opsional) tambahkan helper berikut kalau butuh halaman detail

export async function fetchProjectBySlug(slug: string): Promise<Project | null> {
  const resp = await notion.databases.query({
    database_id: process.env.NOTION_DATABASE_ID!,
    filter: {
      and: [
        { property: "Published", checkbox: { equals: true } },
        { property: "Slug", rich_text: { equals: slug } },
      ],
    },
    page_size: 1,
  });
  const page = resp.results.find(isFullPage);
  return page ? mapPage(page) : null;
}

export async function fetchSlugs(): Promise<string[]> {
  const resp = await notion.databases.query({
    database_id: process.env.NOTION_DATABASE_ID!,
    filter: { property: "Published", checkbox: { equals: true } },
  });
  const pages = resp.results.filter(isFullPage);
  return pages
    .map((pg) => getRichText(pg.properties, "Slug"))
    .filter((s): s is string => Boolean(s));
}

*/
