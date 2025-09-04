// src/app/page.tsx
import WorkNeriLayout from "./components/WorkNeriLayout";
import { fetchProjects } from "@/lib/notion";

export const revalidate = 300;

type SearchParams = Record<string, string | string[] | undefined>;

export default async function Page({
  searchParams,
}: { searchParams?: Promise<SearchParams> }) {
  const sp = await searchParams;
  const rawCat = sp?.cat;
  const cat =
    typeof rawCat === "string" ? rawCat : Array.isArray(rawCat) ? rawCat[0] : undefined;

  const all = await fetchProjects();
  const projects = cat
    ? all.filter((p) => p.category?.toLowerCase() === cat.toLowerCase())
    : all;

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      {/* NAVBAR DIHAPUS */}
      <main className="pt-10 pb-16"> 
        <WorkNeriLayout items={projects} currentCat={cat} />
      </main>
    </div>
  );
}
