import Link from "next/link";
import { T, Currency } from "gt-next";
import type { Product } from "@/data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/menu/${product.slug}`} className="group block">
      <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-[#F2B5BC]/20">
        <div
          className="h-48 w-full"
          style={{ backgroundColor: product.color }}
        />
        <div className="p-4">
          <T>
            <h3 className="font-serif text-lg font-bold text-[#4A2C2A] group-hover:text-[#D4727E] transition-colors">
              {product.name}
            </h3>
            <p className="text-sm text-[#4A2C2A]/60 mt-1 line-clamp-2">
              {product.description}
            </p>
          </T>
          <div className="mt-3 flex items-center justify-between">
            <span className="text-[#D4727E] font-bold">
              <Currency currency="USD">{product.price}</Currency>
            </span>
            {product.dietaryLabels.length > 0 && (
              <div className="flex gap-1">
                {product.dietaryLabels.slice(0, 2).map((label) => (
                  <T key={label}>
                    <span className="text-xs bg-[#F2B5BC]/20 text-[#4A2C2A]/70 px-2 py-0.5 rounded-full">
                      {label}
                    </span>
                  </T>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
