import { T, Num } from "gt-next";

interface NutritionPanelProps {
  calories: number;
  fat: number;
  carbs: number;
  protein: number;
  servingSize: string;
}

export default function NutritionPanel({ calories, fat, carbs, protein, servingSize }: NutritionPanelProps) {
  return (
    <div className="bg-[#FFF8F0] rounded-xl p-5 border border-[#F2B5BC]/20">
      <T>
        <h3 className="font-serif text-lg font-bold text-[#4A2C2A] mb-4">Nutrition Facts</h3>
        <p className="text-sm text-[#4A2C2A]/60 mb-3">Per serving ({servingSize})</p>
      </T>
      <div className="grid grid-cols-2 gap-3">
        <T>
          <div className="bg-white rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-[#D4727E]"><Num>{calories}</Num></div>
            <div className="text-xs text-[#4A2C2A]/60 mt-1">Calories</div>
          </div>
          <div className="bg-white rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-[#D4727E]"><Num>{fat}</Num>g</div>
            <div className="text-xs text-[#4A2C2A]/60 mt-1">Fat</div>
          </div>
          <div className="bg-white rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-[#D4727E]"><Num>{carbs}</Num>g</div>
            <div className="text-xs text-[#4A2C2A]/60 mt-1">Carbs</div>
          </div>
          <div className="bg-white rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-[#D4727E]"><Num>{protein}</Num>g</div>
            <div className="text-xs text-[#4A2C2A]/60 mt-1">Protein</div>
          </div>
        </T>
      </div>
    </div>
  );
}
