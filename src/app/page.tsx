
import TopNav from "./components/TopNav";
import WorkItemBIG from "./components/WorkItemBIG";
import { fetchProjects } from "@/lib/notion";

export const revalidate = 300;

export default async function Page({ searchParams }: { searchParams: { cat?: string } }) {
  const all = await fetchProjects();
  const cat = searchParams?.cat;
  const projects = cat ? all.filter(p => p.category === cat) : all;

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <TopNav />
      <div className="h-16" />
      <main className="mx-auto max-w-7xl px-4 lg:px-8 py-12 space-y-28">
        {projects.map((p) => <WorkItemBIG key={p.id} p={p} />)}
        {!projects.length && <div className="text-sm text-neutral-500">Tidak ada proyek untuk kategori ini.</div>}
      </main>
      <footer className="border-t border-neutral-200">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 py-10 text-[12px] text-neutral-500 flex flex-wrap items-center justify-between gap-4">
          <div>&copy; {new Date().getFullYear()} Your Studio</div>
          <div className="flex gap-6"><a href="#">Instagram</a><a href="#">LinkedIn</a><a href="#">Contact</a></div>
        </div>
      </footer>
    </div>
  );
}
