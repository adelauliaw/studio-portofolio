// src/components/WorkItemBIG.tsx
import React from "react";
import Image from "next/image";
import type { Project } from "@/lib/notion";

export default function WorkItemBIG({ p }: { p: Project }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
      <div className="md:col-span-4">
        <div className="text-[11px] tracking-[0.18em] uppercase text-neutral-500 flex items-center gap-2">
          <span className="inline-block h-[14px] w-[22px] rounded-sm bg-neutral-900" />
          {p.category}
        </div>
        <h3 className="mt-3 text-[15px] md:text-lg font-medium">{p.title}</h3>
        {p.city && (
          <p className="text-[11px] mt-1 text-neutral-500 uppercase tracking-widest">
            {p.city}
          </p>
        )}
      </div>

      <div className="md:col-span-8">
        {p.cover ? (
          <div className="relative h-[360px] md:h-[500px] overflow-hidden rounded-2xl shadow-lg">
            <Image
              src={p.cover}
              alt={p.title}
              fill
              sizes="(min-width: 768px) 66vw, 100vw"
              className="object-cover transition-transform duration-500 hover:scale-[1.03]"
              priority={false}
            />
          </div>
        ) : (
          <div className="h-[360px] md:h-[500px] rounded-2xl bg-neutral-100" />
        )}
      </div>
    </div>
  );
}
