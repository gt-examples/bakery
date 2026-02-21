"use client";

import { useState } from "react";
import { T } from "gt-next";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import CategoryTabs from "@/components/CategoryTabs";
import AllergenFilters from "@/components/AllergenFilters";

export default function MenuPage() {
  const [category, setCategory] = useState("all");
  const [allergenFilters, setAllergenFilters] = useState<string[]>([]);

  const filtered = products.filter((p) => {
    if (category !== "all" && p.category !== category) return false;
    if (allergenFilters.length > 0) {
      return allergenFilters.every((f) => p.dietaryLabels.includes(f));
    }
    return true;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <T>
        <h1 className="font-serif text-4xl font-bold text-[#4A2C2A] mb-2">Our Menu</h1>
        <p className="text-[#4A2C2A]/60 mb-8">Browse our selection of freshly baked goods, made daily with care.</p>
      </T>

      <div className="space-y-4 mb-8">
        <CategoryTabs active={category} onChange={setCategory} />
        <AllergenFilters active={allergenFilters} onChange={setAllergenFilters} />
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <T>
            <p className="text-[#4A2C2A]/50 text-lg">No products match your current filters. Try adjusting your selection.</p>
          </T>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
