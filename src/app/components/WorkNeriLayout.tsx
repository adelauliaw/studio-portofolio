"use client";

import Image from "next/image";
import { useMemo } from "react";
import type { Project } from "@/lib/notion";

// hash deterministik (biar "acak" stabil, anti hydration error)
function hashSeed(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

// variasi aspect ratio untuk tinggi kartu bervariasi
const ASPECTS = ["aspect-[4/3]", "aspect-[3/4]", "aspect-[16/9]", "aspect-square"];

type Props = {
  items: Project[];
  currentCat?: string;
};

export default function WorkNeriLayout({ items, currentCat }: Props) {
  // Kategori unik untuk daftar di sidebar
  const cats = useMemo(
    () =>
      Array.from(
        new Set(items.map((i) => (i.category || "").trim()).filter(Boolean))
      ).sort(),
    [items]
  );

  // Urutan “acak” + tetapkan aspect ratio per item (tetap stabil)
  const decorated = useMemo(() => {
    const shuffled = [...items].sort(
      (a, b) => (hashSeed(a.id) % 97) - (hashSeed(b.id) % 97)
    );
    return shuffled.map((p) => ({
      ...p,
      _aspect: ASPECTS[hashSeed(p.id + (p.slug || "")) % ASPECTS.length],
    }));
  }, [items]);

  return (
    <div className="mx-auto max-w-[1680px] px-6 lg:px-10">
      {/* Grid utama: kiri sidebar 220px, kanan konten fleksibel */}
      <div className="grid grid-cols-[220px_minmax(0,1fr)] gap-x-16">
        {/* LEFT RAIL */}
        <aside className="hidden md:block sticky top-24 self-start">
          <div className="text-[18px] font-medium leading-tight mb-6">
            Works
          </div>

          <div className="smallcaps text-neutral-400 mb-2">Selected</div>
          <ul className="space-y-1 text-[13px] leading-6 text-neutral-600">
            {cats.map((c) => {
              const active = currentCat && currentCat.toLowerCase() === c.toLowerCase();
              return (
                <li key={c}>
                  <a
                    href={`/?cat=${encodeURIComponent(c)}`}
                    className={active ? "underline underline-offset-4" : "hover:underline"}
                  >
                    {c}
                  </a>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* RIGHT: masonry 2 kolom, gap besar, gambar BESAR */}
        <section className="columns-1 lg:columns-2 [column-gap:4rem] [column-fill:_balance]">
          {decorated.map((p) => (
            <a
              key={p.id}
              href={p.slug ? `/works/${p.slug}` : "#"}
              className="break-inside-avoid mb-24 group inline-block w-full"
            >
              {/* Gambar besar */}
              <div className={`relative w-full ${p._aspect} overflow-hidden`}>
                {p.cover ? (
                  <Image
                    src={p.cover}
                    alt={p.title}
                    fill
                    sizes="(min-width:1280px) 42vw, (min-width:768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="w-full h-[260px] bg-neutral-100" />
                )}
              </div>

              {/* Teks di bawah gambar */}
              <div className="mt-3">
                <div className="smallcaps text-neutral-500">{p.category}</div>
                <div className="text-[15px] md:text-[16px] font-medium text-neutral-900">
                  {p.title}
                </div>
                {p.city && <div className="smallcaps text-neutral-400">{p.city}</div>}
              </div>
            </a>
          ))}
        </section>
      </div>
    </div>
  );
}
