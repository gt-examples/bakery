"use client";

import { useState } from "react";
import { T, Currency, DateTime, Num, Plural, Branch } from "gt-next";
import type { Order } from "@/data/orders";

export default function OrderCard({ order }: { order: Order }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white rounded-xl border border-[#F2B5BC]/20 shadow-sm overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full p-5 text-left hover:bg-[#FFF8F0]/50 transition-colors"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <T>
              <span className="font-bold text-[#4A2C2A]">{order.id}</span>
              <span className="text-[#4A2C2A]/50 mx-2">|</span>
              <span className="text-sm text-[#4A2C2A]/60">
                <DateTime>{new Date(order.date)}</DateTime>
              </span>
            </T>
          </div>
          <div className="flex items-center gap-3">
            <T>
              <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                order.status === "pending" ? "bg-yellow-100 text-yellow-800" :
                order.status === "ready" ? "bg-blue-100 text-blue-800" :
                order.status === "completed" ? "bg-green-100 text-green-800" :
                "bg-gray-100 text-gray-800"
              }`}>
                <Branch
                  branch={order.status}
                  pending={<>Pending</>}
                  ready={<>Ready for Pickup</>}
                  completed={<>Completed</>}
                  picked-up={<>Picked Up</>}
                />
              </span>
            </T>
            <span className="font-bold text-[#D4727E]">
              <Currency currency="USD">{order.total}</Currency>
            </span>
            <svg
              className={`w-5 h-5 text-[#4A2C2A]/40 transition-transform ${expanded ? "rotate-180" : ""}`}
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </button>

      {expanded && (
        <div className="px-5 pb-5 border-t border-[#F2B5BC]/20 pt-4">
          <div className="space-y-3">
            {order.items.map((item, i) => (
              <div key={i} className="flex justify-between items-center text-sm">
                <T>
                  <span className="text-[#4A2C2A]">
                    {item.name}
                    <span className="text-[#4A2C2A]/50 ml-2">
                      x<Num>{item.quantity}</Num>
                    </span>
                  </span>
                </T>
                <span className="text-[#4A2C2A]/70">
                  <Currency currency="USD">{item.price * item.quantity}</Currency>
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-[#F2B5BC]/20 flex justify-between items-center">
            <T>
              <span className="text-sm text-[#4A2C2A]/60">
                <Plural n={order.items.length}
                  singular={<><Num>{order.items.length}</Num> item</>}
                  plural={<><Num>{order.items.length}</Num> items</>}
                />
              </span>
            </T>
            <span className="font-bold text-[#4A2C2A]">
              <Currency currency="USD">{order.total}</Currency>
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
