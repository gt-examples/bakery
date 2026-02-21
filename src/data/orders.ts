export interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  date: string;
  items: OrderItem[];
  total: number;
  status: "pending" | "ready" | "completed" | "picked-up";
}

export const orders: Order[] = [
  {
    id: "ORD-2847",
    date: "2026-02-18T09:30:00",
    items: [
      { name: "Sourdough Loaf", quantity: 2, price: 8.50 },
      { name: "Butter Croissant", quantity: 4, price: 4.50 },
      { name: "Chocolate Chip Cookie", quantity: 6, price: 3.00 },
    ],
    total: 53.00,
    status: "picked-up",
  },
  {
    id: "ORD-2901",
    date: "2026-02-19T14:15:00",
    items: [
      { name: "Chocolate Ganache Cake", quantity: 1, price: 42.00 },
      { name: "Macaron Assortment", quantity: 2, price: 15.00 },
    ],
    total: 72.00,
    status: "completed",
  },
  {
    id: "ORD-2955",
    date: "2026-02-20T08:00:00",
    items: [
      { name: "Olive Rosemary Focaccia", quantity: 1, price: 9.00 },
      { name: "Pain au Chocolat", quantity: 3, price: 5.00 },
      { name: "Cinnamon Roll", quantity: 2, price: 4.75 },
    ],
    total: 33.50,
    status: "ready",
  },
  {
    id: "ORD-2998",
    date: "2026-02-20T11:45:00",
    items: [
      { name: "Custom Cake - Vanilla, 8 inch", quantity: 1, price: 52.00 },
    ],
    total: 52.00,
    status: "pending",
  },
  {
    id: "ORD-3012",
    date: "2026-02-20T16:30:00",
    items: [
      { name: "Brioche Loaf", quantity: 1, price: 10.00 },
      { name: "Seasonal Fruit Tart", quantity: 2, price: 6.50 },
      { name: "Scottish Shortbread", quantity: 4, price: 3.50 },
    ],
    total: 37.00,
    status: "pending",
  },
];
