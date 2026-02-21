import Link from "next/link";
import { T, Currency, Branch } from "gt-next";
import { products, getProductBySlug } from "@/data/products";
import { notFound } from "next/navigation";
import NutritionPanel from "@/components/NutritionPanel";
import ProductCard from "@/components/ProductCard";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return notFound();

  const related = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 3);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <Link href="/menu" className="text-[#D4727E] hover:underline text-sm mb-6 inline-block">
        <T>Back to Menu</T>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Image */}
        <div
          className="h-80 lg:h-[500px] rounded-2xl"
          style={{ backgroundColor: product.color }}
        />

        {/* Details */}
        <div className="space-y-6">
          <div>
            <T>
              <h1 className="font-serif text-4xl font-bold text-[#4A2C2A] mb-3">{product.name}</h1>
              <p className="text-[#4A2C2A]/70 text-lg leading-relaxed">{product.description}</p>
            </T>
          </div>

          <div className="text-3xl font-bold text-[#D4727E]">
            <Currency currency="USD">{product.price}</Currency>
          </div>

          {/* Dietary labels */}
          {product.dietaryLabels.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {product.dietaryLabels.map((label) => (
                <T key={label}>
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                    <Branch
                      branch={label}
                      vegan={<>Vegan</>}
                      gluten-free={<>Gluten-Free</>}
                      nut-free={<>Nut-Free</>}
                      dairy-free={<>Dairy-Free</>}
                    />
                  </span>
                </T>
              ))}
            </div>
          )}

          {/* Allergens */}
          {product.allergens.length > 0 && (
            <div>
              <T>
                <h3 className="font-serif text-lg font-bold text-[#4A2C2A] mb-2">Allergen Information</h3>
                <div className="flex flex-wrap gap-2">
                  {product.allergens.map((a) => (
                    <span key={a} className="px-3 py-1 rounded-full text-sm bg-red-50 text-red-700 border border-red-200">
                      {a}
                    </span>
                  ))}
                </div>
              </T>
            </div>
          )}

          {/* Ingredients */}
          <div>
            <T>
              <h3 className="font-serif text-lg font-bold text-[#4A2C2A] mb-2">Ingredients</h3>
              <p className="text-sm text-[#4A2C2A]/70">{product.ingredients.join(", ")}</p>
            </T>
          </div>

          <NutritionPanel {...product.nutrition} />
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="mt-16">
          <T><h2 className="font-serif text-2xl font-bold text-[#4A2C2A] mb-6">You Might Also Like</h2></T>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
