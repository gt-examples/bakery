"use client";

import { T } from "gt-next";

const allergenOptions = [
  { key: "gluten-free", label: "Gluten-Free" },
  { key: "nut-free", label: "Nut-Free" },
  { key: "dairy-free", label: "Dairy-Free" },
  { key: "vegan", label: "Vegan" },
] as const;

interface AllergenFiltersProps {
  active: string[];
  onChange: (filters: string[]) => void;
}

export default function AllergenFilters({ active, onChange }: AllergenFiltersProps) {
  const toggle = (key: string) => {
    if (active.includes(key)) {
      onChange(active.filter((k) => k !== key));
    } else {
      onChange([...active, key]);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      {allergenOptions.map((opt) => (
        <button
          key={opt.key}
          onClick={() => toggle(opt.key)}
          className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
            active.includes(opt.key)
              ? "bg-[#4A2C2A] text-white border-[#4A2C2A]"
              : "bg-white text-[#4A2C2A] border-[#4A2C2A]/20 hover:border-[#4A2C2A]/50"
          }`}
        >
          <T>{opt.label}</T>
        </button>
      ))}
    </div>
  );
}
