"use client";

import { T } from "gt-next";

const categories = [
  { key: "all", label: "All" },
  { key: "breads", label: "Breads" },
  { key: "pastries", label: "Pastries" },
  { key: "cakes", label: "Cakes" },
  { key: "cookies", label: "Cookies" },
] as const;

interface CategoryTabsProps {
  active: string;
  onChange: (cat: string) => void;
}

export default function CategoryTabs({ active, onChange }: CategoryTabsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => (
        <button
          key={cat.key}
          onClick={() => onChange(cat.key)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            active === cat.key
              ? "bg-[#D4727E] text-white"
              : "bg-[#F2B5BC]/20 text-[#4A2C2A] hover:bg-[#F2B5BC]/40"
          }`}
        >
          <T>{cat.label}</T>
        </button>
      ))}
    </div>
  );
}
