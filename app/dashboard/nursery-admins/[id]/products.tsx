"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { supabase } from "@/app/lib/supabaseClient";

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  stock: number;
  created_at: string;
}

export default function AdminProductsPage() {
  const { id } = useParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      const { data, error } = await supabase
        .from("plants")
        .select("*")
        .eq("nursery_id", id);

      if (error) setError(error.message);
      else setProducts(data);
    };
    fetchProducts();
  }, [id]);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">🌱 Nursery Admin Products</h1>

      {error && <p className="text-red-500">{error}</p>}

      {products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <table className="w-full border-collapse bg-white shadow-sm">
          <thead>
            <tr className="bg-gray-200 text-left">
              <th className="p-2 border">Product Name</th>
              <th className="p-2 border">Category</th>
              <th className="p-2 border">Price</th>
              <th className="p-2 border">Stock</th>
              <th className="p-2 border">Added</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-gray-100">
                <td className="p-2 border">{p.name}</td>
                <td className="p-2 border">{p.category}</td>
                <td className="p-2 border">₹{p.price}</td>
                <td className="p-2 border">{p.stock}</td>
                <td className="p-2 border">{p.created_at.slice(0, 10)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
