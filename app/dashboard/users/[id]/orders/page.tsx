"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { supabase } from "@/app/lib/supabaseClient";
import { Icon } from "@iconify/react"; // react-iconify

interface Order {
  id: string;
  total_price: number;
  status: string;
  created_at: string;
}

export default function UserOrdersPage() {
  const { id } = useParams();
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchOrders = async () => {
      setLoading(true);
      setError("");

      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .eq("user_id", id);

      if (error) {
        setError(error.message);
        setOrders([]);
      } else {
        setOrders((data as Order[]) || []);
      }

      setLoading(false);
    };

    fetchOrders();
  }, [id]);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-indigo-600 mb-8 flex items-center gap-2">
        <Icon icon="mdi:cart" className="text-indigo-600" width="32" height="32" /> User Orders
      </h1>

      {loading && <p className="text-gray-500 text-lg">Loading orders...</p>}
      {error && <p className="text-red-500 text-lg">{error}</p>}
      {!loading && orders.length === 0 && !error && (
        <p className="text-gray-700 text-lg">No orders found for this user.</p>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {!loading &&
          orders.length > 0 &&
          orders.map((order) => (
            <div
              key={order.id}
              className="bg-white shadow-lg rounded-xl p-6 border border-gray-200 hover:shadow-2xl transition-shadow cursor-pointer"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-gray-700 flex items-center gap-1">
                  <Icon icon="mdi:identifier" width="20" height="20" /> Order ID:
                </h2>
                <p className="font-mono text-gray-900">{order.id}</p>
              </div>

              <div className="flex justify-between items-center mb-2">
                <h3 className="text-gray-600 font-medium flex items-center gap-1">
                  <Icon icon="mdi:currency-inr" width="18" height="18" /> Amount:
                </h3>
                <p className="text-gray-800 font-semibold">₹{order. total_price}</p>
              </div>

              <div className="flex justify-between items-center mb-2">
                <h3 className="text-gray-600 font-medium flex items-center gap-1">
                  <Icon icon="mdi:truck-delivery-outline" width="18" height="18" /> Status:
                </h3>
                <p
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
                </p>
              </div>

              <div className="flex justify-between items-center">
                <h3 className="text-gray-600 font-medium flex items-center gap-1">
                  <Icon icon="mdi:calendar" width="18" height="18" /> Date:
                </h3>
                <p className="text-gray-800">
                  {new Date(order.created_at).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
