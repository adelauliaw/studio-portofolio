import TopNav from "./components/TopNav";
import WorkItemBIG from "./components/WorkItemBIG";
import { fetchProjects } from "@/lib/notion";

export const revalidate = 300;

type SearchParams = Record<string, string | string[] | undefined>;

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<SearchParams>;
}) {
  // Next.js 15: searchParams adalah Promise
  const sp = await searchParams;

  // Ambil ?cat= dari URL (handle array/single)
  const rawCat = sp?.cat;
  const cat =
    typeof rawCat === "string" ? rawCat : Array.isArray(rawCat) ? rawCat[0] : undefined;

  // Data dari Notion
  const all = await fetchProjects();

  // Filter kategori (case-insensitive)
  const projects = cat
    ? all.filter((p) => p.category?.toLowerCase() === cat.toLowerCase())
    : all;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopNav />
      <div className="h-16" />

      <main className="mx-auto max-w-7xl px-4 lg:px-8 py-12 space-y-28">
        {projects.length > 0 ? (
          projects.map((p) => <WorkItemBIG key={p.id} p={p} />)
        ) : (
          <div className="text-sm text-neutral-500">
            Tidak ada proyek untuk kategori ini.
          </div>
        )}
      </main>

      <footer className="bg-neutral-900 text-white py-10">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 flex justify-between">
          <div>&copy; {new Date().getFullYear()} Your Studio</div>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-neutral-400 hover:text-white transition-colors"
            >
              Instagram
            </a>
            <a
              href="#"
              className="text-neutral-400 hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="#"
              className="text-neutral-400 hover:text-white transition-colors"
            >
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
