"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/app/lib/supabaseClient";

interface Admin {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  created_at?: string;
}

export default function AdminDetailsPage() {
  const { id } = useParams();
  const [admin, setAdmin] = useState<Admin | null>(null);

  useEffect(() => {
    const fetchAdmin = async () => {
      const { data, error } = await supabase
        .from("nursery_admins")
        .select("*")
        .eq("id", id)
        .single();

      if (!error) setAdmin(data);
    };
    fetchAdmin();
  }, [id]);

  if (!admin) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">👨‍🌾 Nursery Admin Details</h1>
      <div className="bg-white shadow-md p-4 rounded">
        <p><strong>Name:</strong> {admin.name}</p>
        <p><strong>Email:</strong> {admin.email}</p>
        <p><strong>Phone:</strong> {admin.phone || "-"}</p>
        <p><strong>Address:</strong> {admin.address || "-"}</p>
        <p><strong>Joined:</strong> {admin.created_at?.slice(0, 10)}</p>
      </div>

      <div className="flex gap-4 mt-4">
        <Link
          href={`/dashboard/nursery-admins/${id}/orders`}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          View Orders
        </Link>
        <Link
          href={`/dashboard/nursery-admins/${id}/products`}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          View Products
        </Link>
      </div>
    </div>
  );
}
