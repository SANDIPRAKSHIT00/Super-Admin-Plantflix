"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { supabase } from "@/app/lib/supabaseClient";
import { Icon } from "@iconify/react";

interface Order {
  id: string;
  user_id: string;
  total_price: number;
  status: string;
  created_at: string;
}

export default function AdminOrdersPage() {
  const { id } = useParams();
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .eq("nursery_id", id)
        .order("created_at", { ascending: false });

      if (error) setError(error.message);
      else setOrders(data || []);

      setLoading(false);
    };

    if (id) fetchOrders();
  }, [id]);

  if (loading) return <p className="p-6 text-gray-500 text-lg">Loading orders...</p>;
  if (error) return <p className="p-6 text-red-500 text-lg">{error}</p>;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-indigo-600 flex items-center gap-2">
        <Icon icon="mdi:cart-outline" width="28" height="28" className="text-indigo-600" />
        Nursery Admin Orders
      </h1>

      {orders.length === 0 && (
        <p className="text-gray-700 text-lg">No orders found.</p>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-white shadow-lg rounded-xl p-6 border border-gray-200 hover:shadow-2xl transition-shadow cursor-pointer"
          >
            <div className="flex justify-between mb-2 items-center">
              <span className="text-gray-600 font-medium flex items-center gap-1">
                <Icon icon="mdi:identifier" width="16" height="16" /> Order ID:
              </span>
              <span className="font-mono text-gray-900">{order.id}</span>
            </div>

            <div className="flex justify-between mb-2 items-center">
              <span className="text-gray-600 font-medium flex items-center gap-1">
                <Icon icon="mdi:account" width="16" height="16" /> User ID:
              </span>
              <span className="text-gray-900">{order.user_id}</span>
            </div>

            <div className="flex justify-between mb-2 items-center">
              <span className="text-gray-600 font-medium flex items-center gap-1">
                <Icon icon="mdi:currency-inr" width="16" height="16" /> Amount:
              </span>
              <span className="text-gray-900 font-semibold">₹{order.total_price}</span>
            </div>

            <div className="flex justify-between mb-2 items-center">
              <span className="text-gray-600 font-medium flex items-center gap-1">
                <Icon icon="mdi:clipboard-text" width="16" height="16" /> Status:
              </span>
              <span
                className={`px-2 py-1 rounded-full text-white text-sm font-medium ${
                  order.status === "order placed"
                    ? "bg-pink-500"
                    : order.status === "confirmed"
                    ? "bg-indigo-500"
                    : order.status === "processing"
                    ? "bg-yellow-500"
                    : order.status === "shipped"
                    ? "bg-blue-500"
                    : order.status === "delivered"
                    ? "bg-green-500"
                    : "bg-pink-500"
                }`}
              >
                {order.status}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-600 font-medium flex items-center gap-1">
                <Icon icon="mdi:calendar" width="16" height="16" /> Date:
              </span>
              <span className="text-gray-900">
                {new Date(order.created_at).toLocaleString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
