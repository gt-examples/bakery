export interface CakeSize {
  label: string;
  inches: number;
  serves: number;
  basePrice: number;
}

export interface CakeFlavor {
  name: string;
  price: number;
}

export interface CakeFrosting {
  name: string;
  price: number;
}

export interface CakeTopping {
  name: string;
  price: number;
}

export const cakeSizes: CakeSize[] = [
  { label: "Small", inches: 6, serves: 8, basePrice: 30 },
  { label: "Medium", inches: 8, serves: 12, basePrice: 40 },
  { label: "Large", inches: 10, serves: 16, basePrice: 55 },
  { label: "Extra Large", inches: 12, serves: 24, basePrice: 75 },
];

export const cakeFlavors: CakeFlavor[] = [
  { name: "Vanilla", price: 0 },
  { name: "Chocolate", price: 0 },
  { name: "Red Velvet", price: 5 },
  { name: "Lemon", price: 3 },
  { name: "Carrot", price: 5 },
];

export const cakeFrostings: CakeFrosting[] = [
  { name: "Buttercream", price: 0 },
  { name: "Cream Cheese", price: 3 },
  { name: "Fondant", price: 8 },
  { name: "Whipped Cream", price: 0 },
];

export const cakeToppings: CakeTopping[] = [
  { name: "Fresh Berries", price: 6 },
  { name: "Sprinkles", price: 2 },
  { name: "Chocolate Shavings", price: 4 },
  { name: "Edible Flowers", price: 8 },
  { name: "Fondant Decorations", price: 10 },
];
