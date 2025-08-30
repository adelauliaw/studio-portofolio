"use client";
import React from "react";
import { Menu, Search } from "lucide-react";

const NAV = ["Landscape", "Engineering", "Architecture", "Planning", "Products"];

export default function TopNav() {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="fixed inset-x-0 top-0 z-40 bg-white/80 backdrop-blur border-b border-neutral-200">
      <div className="mx-auto max-w-7xl px-4 lg:px-8 h-16 flex items-center justify-between">
        <button onClick={() => setOpen(v => !v)} className="p-2 -ml-2 rounded-xl hover:bg-neutral-100 transition">
          <Menu className="h-6 w-6" />
        </button>

        <nav className="hidden md:flex gap-8 text-[11px] tracking-[0.18em] uppercase text-neutral-700">
          {NAV.map((it) => (
            <a key={it} href={`/?cat=${encodeURIComponent(it)}`} className="hover:opacity-70 hover:text-neutral-900 transition-all duration-300">
              {it}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-6">
          <a href="#" className="text-[11px] tracking-[0.18em] uppercase hidden sm:block">Museum</a>
          <button className="p-2 rounded-xl hover:bg-neutral-100 transition" aria-label="Search">
            <Search className="h-5 w-5"/>
          </button>
        </div>
      </div>

      {open && (
        <div className="mx-auto max-w-7xl px-4 lg:px-8 pb-4">
          <div className="bg-white rounded-2xl shadow p-6 grid grid-cols-2 md:grid-cols-5 gap-4 text-[12px] tracking-widest uppercase mt-2">
            {NAV.map((it) => (
              <a key={it} href={`/?cat=${encodeURIComponent(it)}`} className="py-3 border rounded-xl text-center hover:bg-neutral-50 hover:text-neutral-900 transition-all">{it}</a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
