"use client"; // Menandakan komponen ini berjalan di sisi klien

import { motion } from "framer-motion";  // Impor motion biasa
import type { Project } from "@/lib/notion";

export default function WorkItemBIG({ p }: { p: Project }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
      <div className="md:col-span-4">
        <div className="text-[11px] tracking-[0.18em] uppercase text-white-800 flex items-center gap-2">
          <span className="inline-block h-[14px] w-[22px] rounded-sm bg-white-900" />
          {p.category}
        </div>
        <h3 className="mt-3 text-[15px] md:text-lg font-medium">{p.title}</h3>
        {p.city && <p className="text-[11px] mt-1 text-white-800 uppercase tracking-widest">{p.city}</p>}
      </div>
      <div className="md:col-span-8">
        {p.cover ? (
          <motion.div className="overflow-hidden rounded-2xl shadow-lg">
            <img
              src={p.cover}
              alt={p.title}
              loading="lazy"
              className="w-full h-[360px] md:h-[500px] object-cover transition-transform duration-500 hover:scale-[1.03] bg-animation"
            />
          </motion.div>
        ) : (
          <div className="h-[360px] md:h-[500px] rounded-2xl bg-neutral-100" />
        )}
      </div>
    </div>
  );
}
