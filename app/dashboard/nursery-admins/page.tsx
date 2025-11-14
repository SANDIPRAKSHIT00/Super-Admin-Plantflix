"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/app/lib/supabaseClient";
import { Icon } from "@iconify/react"; // react-iconify

interface Admin {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role?: string;
}

export default function NurseryAdminListPage() {
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAdmins = async () => {
      const { data, error } = await supabase.from("profiles").select("*");
      if (error) {
        setError(error.message);
      } else {
        const nurseryAdmins = (data as Admin[]).filter(a => a.role === "nursery");
        setAdmins(nurseryAdmins);
      }
      setLoading(false);
    };

    fetchAdmins();
  }, []);

  if (loading)
    return (
      <p className="p-6 text-gray-500 text-lg">Loading nursery admins...</p>
    );

  if (error)
    return (
      <p className="p-6 text-red-500 text-lg">{error}</p>
    );

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-indigo-600 flex items-center gap-2">
        <Icon icon="mdi:home-city" width="32" height="32" className="text-indigo-600" /> Nursery Admins
      </h1>

      {admins.length === 0 && (
        <p className="text-gray-700 text-lg">No nursery admins found.</p>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {admins.map((admin) => (
          <div
            key={admin.id}
            className="bg-white shadow-lg rounded-xl p-6 border border-gray-200 hover:shadow-2xl transition-shadow cursor-pointer"
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-2 flex items-center gap-1">
              <Icon icon="mdi:account-tie" width="20" height="20" /> {admin.name}
            </h2>
            <p className="text-gray-600 flex items-center gap-1">
              <Icon icon="mdi:email" width="16" height="16" /> <strong>Email:</strong> {admin.email}
            </p>
            <p className="text-gray-600 flex items-center gap-1">
              <Icon icon="mdi:phone" width="16" height="16" /> <strong>Phone:</strong> {admin.phone || "-"}
            </p>
            <Link
              href={`/dashboard/nursery-admins/${admin.id}/orders`}
              className="mt-4 inline-flex items-center gap-2 bg-indigo-600 text-white px-3 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
            >
              <Icon icon="mdi:cart" width="18" height="18" /> View Orders
            </Link>


          </div>
        ))}
      </div>
    </div>
  );
}
