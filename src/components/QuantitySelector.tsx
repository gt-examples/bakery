"use client";

interface QuantitySelectorProps {
  quantity: number;
  onChange: (qty: number) => void;
  min?: number;
  max?: number;
}

export default function QuantitySelector({ quantity, onChange, min = 1, max = 99 }: QuantitySelectorProps) {
  return (
    <div className="flex items-center gap-3 bg-[#FFF8F0] rounded-lg border border-[#F2B5BC]/30 px-1">
      <button
        onClick={() => onChange(Math.max(min, quantity - 1))}
        disabled={quantity <= min}
        className="w-9 h-9 flex items-center justify-center text-[#4A2C2A] hover:text-[#D4727E] disabled:opacity-30 transition-colors text-lg font-bold"
      >
        -
      </button>
      <span className="w-8 text-center font-bold text-[#4A2C2A]">{quantity}</span>
      <button
        onClick={() => onChange(Math.min(max, quantity + 1))}
        disabled={quantity >= max}
        className="w-9 h-9 flex items-center justify-center text-[#4A2C2A] hover:text-[#D4727E] disabled:opacity-30 transition-colors text-lg font-bold"
      >
        +
      </button>
    </div>
  );
}
