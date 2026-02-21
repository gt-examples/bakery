import Link from "next/link";
import { T, Currency } from "gt-next";
import { products } from "@/data/products";

const dailySpecials = [products[0], products[5], products[10]];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#D4727E]/10 to-[#FFF8F0] py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <T>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-[#4A2C2A] mb-6">
              Baked Fresh Every Morning
            </h1>
            <p className="text-xl text-[#4A2C2A]/70 max-w-2xl mx-auto mb-10">
              Artisan breads, flaky pastries, and custom cakes crafted with traditional techniques and the finest ingredients.
            </p>
          </T>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/menu"
              className="bg-[#D4727E] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#C4626E] transition-colors"
            >
              <T>Browse Our Menu</T>
            </Link>
            <Link
              href="/custom-cakes"
              className="border-2 border-[#D4727E] text-[#D4727E] px-8 py-3 rounded-xl font-bold hover:bg-[#D4727E]/5 transition-colors"
            >
              <T>Build a Custom Cake</T>
            </Link>
          </div>
        </div>
      </section>

      {/* Daily Specials */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <T><h2 className="font-serif text-3xl font-bold text-[#4A2C2A] text-center mb-10">Today&apos;s Specials</h2></T>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {dailySpecials.map((product) => (
            <Link key={product.slug} href={`/menu/${product.slug}`} className="group">
              <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-[#F2B5BC]/20">
                <div className="h-48" style={{ backgroundColor: product.color }} />
                <div className="p-5">
                  <T>
                    <h3 className="font-serif text-xl font-bold text-[#4A2C2A] group-hover:text-[#D4727E] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-[#4A2C2A]/60 mt-2">{product.description}</p>
                  </T>
                  <div className="mt-3 text-[#D4727E] font-bold">
                    <Currency currency="USD">{product.price}</Currency>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <T>
            <h2 className="font-serif text-3xl font-bold text-[#4A2C2A] mb-6">Our Story</h2>
            <p className="text-[#4A2C2A]/70 leading-relaxed mb-4">
              Founded in 2018, La Petite Boulangerie began as a small kitchen experiment that grew into a neighborhood institution. Our bakers arrive before dawn each morning to prepare every item from scratch using time-honored techniques.
            </p>
            <p className="text-[#4A2C2A]/70 leading-relaxed mb-4">
              We source our flour from local stone mills, use naturally leavened starters that have been nurtured for years, and never take shortcuts. Every loaf, every pastry, every cake reflects our commitment to the craft of artisan baking.
            </p>
            <p className="text-[#4A2C2A]/70 leading-relaxed">
              From our classic sourdough to our signature custom cakes, we believe that great baking starts with great ingredients, patience, and a genuine love for what we do.
            </p>
          </T>
        </div>
      </section>

      {/* Hours & Location */}
      <section className="max-w-4xl mx-auto px-4 py-16">
        <T>
          <h2 className="font-serif text-3xl font-bold text-[#4A2C2A] text-center mb-10">Hours & Location</h2>
        </T>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl p-6 border border-[#F2B5BC]/20">
            <T>
              <h3 className="font-serif text-xl font-bold text-[#4A2C2A] mb-4">Opening Hours</h3>
              <div className="space-y-2 text-sm text-[#4A2C2A]/70">
                <div className="flex justify-between"><span>Monday - Friday</span><span>6:00 AM - 7:00 PM</span></div>
                <div className="flex justify-between"><span>Saturday</span><span>7:00 AM - 6:00 PM</span></div>
                <div className="flex justify-between"><span>Sunday</span><span>7:00 AM - 3:00 PM</span></div>
              </div>
            </T>
          </div>
          <div className="bg-white rounded-xl p-6 border border-[#F2B5BC]/20">
            <T>
              <h3 className="font-serif text-xl font-bold text-[#4A2C2A] mb-4">Find Us</h3>
              <p className="text-sm text-[#4A2C2A]/70 mb-2">
                742 Baker Street<br />
                San Francisco, CA 94110
              </p>
              <p className="text-sm text-[#4A2C2A]/70">
                Phone: (415) 555-0142
              </p>
            </T>
          </div>
        </div>
      </section>
    </div>
  );
}
