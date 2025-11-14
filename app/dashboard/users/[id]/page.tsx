"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/app/lib/supabaseClient";
import { Icon } from "@iconify/react"; // react-iconify

interface Profile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  created_at?: string;
}

export default function UserDetailsPage() {
  const { id } = useParams();
  const [user, setUser] = useState<Profile | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", id)
        .single();
      if (!error) setUser(data);
    };
    fetchUser();
  }, [id]);

  if (!user) {
    return (
      <p className="text-gray-600 text-lg text-center mt-10">Loading...</p>
    );
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {/* Header */}
      <h1 className="text-3xl font-bold text-indigo-700 mb-6 flex items-center gap-2">
        <Icon icon="mdi:account" className="text-indigo-700" width="32" height="32" /> User Details
      </h1>

      {/* User Info Card */}
      <div className="bg-white shadow-lg rounded-xl p-6 space-y-4 border border-gray-200">
        <p className="bg-gray-50 p-3 rounded-md text-gray-800">
          <span className="font-semibold text-indigo-600">Name:</span> {user.name}
        </p>
        <p className="bg-gray-50 p-3 rounded-md text-gray-800">
          <span className="font-semibold text-indigo-600">Email:</span> {user.email}
        </p>
        <p className="bg-gray-50 p-3 rounded-md text-gray-800">
          <span className="font-semibold text-indigo-600">Phone:</span> {user.phone || "-"}
        </p>
        <p className="bg-gray-50 p-3 rounded-md text-gray-800">
          <span className="font-semibold text-indigo-600">Address:</span> {user.address || "-"}
        </p>
        <p className="bg-gray-50 p-3 rounded-md text-gray-800">
          <span className="font-semibold text-indigo-600">Joined:</span>{" "}
          {user.created_at ? new Date(user.created_at).toLocaleDateString() : "-"}
        </p>
      </div>

      {/* View Orders Button */}
      <div className="mt-6">
        <Link
          href={`/dashboard/users/${id}/orders`}
          className="inline-block w-full text-center bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-5 py-3 rounded-lg shadow-md font-semibold hover:scale-105 transition-transform duration-200"
        >
          <Icon icon="mdi:cart" width="20" height="20" className="inline mr-2" /> View Orders
        </Link>
      </div>
    </div>
  );
}
