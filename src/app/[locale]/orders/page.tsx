import { T } from "gt-next";
import { orders } from "@/data/orders";
import OrderCard from "@/components/OrderCard";

export default function OrdersPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <T>
        <h1 className="font-serif text-4xl font-bold text-[#4A2C2A] mb-2">Order History</h1>
        <p className="text-[#4A2C2A]/60 mb-8">View your recent orders and their status.</p>
      </T>
      <div className="space-y-4">
        {orders.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </div>
    </div>
  );
}
