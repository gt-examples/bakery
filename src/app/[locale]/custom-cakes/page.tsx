import { T } from "gt-next";
import CakeBuilder from "@/components/CakeBuilder";

export default function CustomCakesPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <T>
        <h1 className="font-serif text-4xl font-bold text-[#4A2C2A] mb-2">Custom Cakes</h1>
        <p className="text-[#4A2C2A]/60 mb-10">
          Design your perfect cake. Choose your size, flavor, frosting, and toppings, and we will bake it fresh for you.
        </p>
      </T>
      <CakeBuilder />
    </div>
  );
}
