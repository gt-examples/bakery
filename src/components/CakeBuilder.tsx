"use client";

import { useState } from "react";
import { T, Currency, Num, Plural } from "gt-next";
import { useGT } from "gt-next/client";
import { cakeSizes, cakeFlavors, cakeFrostings, cakeToppings } from "@/data/cake-options";

export default function CakeBuilder() {
  const gt = useGT();
  const [sizeIdx, setSizeIdx] = useState(0);
  const [flavorIdx, setFlavorIdx] = useState(0);
  const [frostingIdx, setFrostingIdx] = useState(0);
  const [selectedToppings, setSelectedToppings] = useState<number[]>([]);
  const [ordered, setOrdered] = useState(false);

  const size = cakeSizes[sizeIdx];
  const flavor = cakeFlavors[flavorIdx];
  const frosting = cakeFrostings[frostingIdx];

  const toppingsTotal = selectedToppings.reduce(
    (sum, i) => sum + cakeToppings[i].price,
    0
  );
  const totalPrice = size.basePrice + flavor.price + frosting.price + toppingsTotal;

  const toggleTopping = (idx: number) => {
    setSelectedToppings((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const pickupDate = new Date();
  pickupDate.setDate(pickupDate.getDate() + 3);
  pickupDate.setHours(10, 0, 0, 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Builder steps */}
      <div className="space-y-8">
        {/* Size */}
        <div>
          <T><h3 className="font-serif text-xl font-bold text-[#4A2C2A] mb-4">1. Choose Your Size</h3></T>
          <div className="grid grid-cols-2 gap-3">
            {cakeSizes.map((s, i) => (
              <button
                key={s.inches}
                onClick={() => setSizeIdx(i)}
                className={`p-4 rounded-xl border-2 text-left transition-all ${
                  sizeIdx === i
                    ? "border-[#D4727E] bg-[#D4727E]/5"
                    : "border-[#F2B5BC]/30 hover:border-[#D4727E]/50"
                }`}
              >
                <T>
                  <div className="font-bold text-[#4A2C2A]">{s.label}</div>
                  <div className="text-sm text-[#4A2C2A]/60"><Num>{s.inches}</Num> inches</div>
                  <div className="text-sm text-[#4A2C2A]/60">
                    <Plural
                      n={s.serves}
                      singular={<>Serves <Num>{s.serves}</Num> person</>}
                      plural={<>Serves <Num>{s.serves}</Num> people</>}
                    />
                  </div>
                </T>
                <div className="text-sm font-bold text-[#D4727E] mt-1">
                  <Currency currency="USD">{s.basePrice}</Currency>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Flavor */}
        <div>
          <T><h3 className="font-serif text-xl font-bold text-[#4A2C2A] mb-4">2. Pick Your Flavor</h3></T>
          <div className="flex flex-wrap gap-2">
            {cakeFlavors.map((f, i) => (
              <button
                key={f.name}
                onClick={() => setFlavorIdx(i)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  flavorIdx === i
                    ? "bg-[#D4727E] text-white"
                    : "bg-[#F2B5BC]/20 text-[#4A2C2A] hover:bg-[#F2B5BC]/40"
                }`}
              >
                <T>{f.name}</T>
                {f.price > 0 && (
                  <span className="ml-1 opacity-70">
                    (+<Currency currency="USD">{f.price}</Currency>)
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Frosting */}
        <div>
          <T><h3 className="font-serif text-xl font-bold text-[#4A2C2A] mb-4">3. Select Frosting</h3></T>
          <div className="flex flex-wrap gap-2">
            {cakeFrostings.map((f, i) => (
              <button
                key={f.name}
                onClick={() => setFrostingIdx(i)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  frostingIdx === i
                    ? "bg-[#D4727E] text-white"
                    : "bg-[#F2B5BC]/20 text-[#4A2C2A] hover:bg-[#F2B5BC]/40"
                }`}
              >
                <T>{f.name}</T>
                {f.price > 0 && (
                  <span className="ml-1 opacity-70">
                    (+<Currency currency="USD">{f.price}</Currency>)
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Toppings */}
        <div>
          <T><h3 className="font-serif text-xl font-bold text-[#4A2C2A] mb-4">4. Add Toppings</h3></T>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {cakeToppings.map((t, i) => (
              <button
                key={t.name}
                onClick={() => toggleTopping(i)}
                className={`flex items-center justify-between p-3 rounded-xl border-2 text-sm transition-all ${
                  selectedToppings.includes(i)
                    ? "border-[#D4727E] bg-[#D4727E]/5"
                    : "border-[#F2B5BC]/30 hover:border-[#D4727E]/50"
                }`}
              >
                <T><span className="font-medium text-[#4A2C2A]">{t.name}</span></T>
                <span className="text-[#D4727E] font-bold">
                  +<Currency currency="USD">{t.price}</Currency>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Order summary */}
      <div className="lg:sticky lg:top-24 self-start">
        <div className="bg-white rounded-2xl border border-[#F2B5BC]/30 shadow-sm p-6 space-y-5">
          <T><h3 className="font-serif text-2xl font-bold text-[#4A2C2A]">Your Custom Cake</h3></T>

          {/* Visual preview */}
          <div className="bg-gradient-to-b from-[#F2B5BC]/20 to-[#FFF8F0] rounded-xl p-8 flex flex-col items-center justify-center min-h-[200px]">
            <div
              className="rounded-full bg-[#D4727E]/20 flex items-center justify-center transition-all duration-300"
              style={{
                width: `${80 + sizeIdx * 30}px`,
                height: `${80 + sizeIdx * 30}px`,
              }}
            >
              <div
                className="rounded-full bg-[#D4727E]/40 flex items-center justify-center transition-all duration-300"
                style={{
                  width: `${60 + sizeIdx * 22}px`,
                  height: `${60 + sizeIdx * 22}px`,
                }}
              >
                <div
                  className="rounded-full bg-[#D4727E] transition-all duration-300"
                  style={{
                    width: `${40 + sizeIdx * 14}px`,
                    height: `${40 + sizeIdx * 14}px`,
                  }}
                />
              </div>
            </div>
            <T>
              <p className="text-sm text-[#4A2C2A]/60 mt-4 text-center">
                {size.label} {flavor.name} cake with {frosting.name} frosting
              </p>
            </T>
          </div>

          {/* Price breakdown */}
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-[#4A2C2A]">
              <T><span>{size.label} base (<Num>{size.inches}</Num>")</span></T>
              <Currency currency="USD">{size.basePrice}</Currency>
            </div>
            {flavor.price > 0 && (
              <div className="flex justify-between text-[#4A2C2A]">
                <T><span>{flavor.name} flavor</span></T>
                <Currency currency="USD">{flavor.price}</Currency>
              </div>
            )}
            {frosting.price > 0 && (
              <div className="flex justify-between text-[#4A2C2A]">
                <T><span>{frosting.name} frosting</span></T>
                <Currency currency="USD">{frosting.price}</Currency>
              </div>
            )}
            {selectedToppings.map((i) => (
              <div key={i} className="flex justify-between text-[#4A2C2A]">
                <T><span>{cakeToppings[i].name}</span></T>
                <Currency currency="USD">{cakeToppings[i].price}</Currency>
              </div>
            ))}
            <div className="border-t border-[#F2B5BC]/30 pt-2 mt-2 flex justify-between font-bold text-[#4A2C2A] text-base">
              <T><span>Total</span></T>
              <span className="text-[#D4727E]">
                <Currency currency="USD">{totalPrice}</Currency>
              </span>
            </div>
          </div>

          {/* Pickup time */}
          <T>
            <div className="bg-[#FFF8F0] rounded-lg p-3 text-sm text-[#4A2C2A]/70 text-center">
              Estimated pickup: 3 days from today
            </div>
          </T>

          <button
            onClick={() => setOrdered(true)}
            disabled={ordered}
            className={`w-full py-3 rounded-xl font-bold text-white transition-colors ${
              ordered
                ? "bg-green-600"
                : "bg-[#D4727E] hover:bg-[#C4626E]"
            }`}
          >
            {ordered ? (
              <T>Order Placed</T>
            ) : (
              gt("Place Custom Order")
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
