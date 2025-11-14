"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/app/lib/supabaseClient";
import { Icon } from "@iconify/react"; // react-iconify

interface Profile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: string;
}

export default function UserListPage() {
  const [users, setUsers] = useState<Profile[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfiles = async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("role", "normal"); 
      if (error) setError(error.message);
      else setUsers(data);
    };
    fetchProfiles();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-indigo-700 mb-6 flex items-center gap-2">
        <Icon icon="mdi:account-group" className="text-indigo-700" width="32" height="32" /> Users List
      </h1>

      {error && (
        <p className="text-red-600 mb-4 font-medium">
          {error}
        </p>
      )}

      <div className="overflow-x-auto rounded-xl shadow-lg border border-gray-200 bg-gradient-to-b from-gray-50 to-white">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-gradient-to-r from-blue-800 to-indigo-700 text-white">
              <th className="p-3 border border-gray-300 font-semibold">Name</th>
              <th className="p-3 border border-gray-300 font-semibold">Email</th>
              <th className="p-3 border border-gray-300 font-semibold">Phone</th>
              <th className="p-3 border border-gray-300 font-semibold text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr
                key={u.id}
                className="cursor-pointer hover:scale-105 hover:bg-blue-50 transition-all duration-200"
              >
                <td className="p-3 border border-gray-200 font-medium text-gray-800">{u.name}</td>
                <td className="p-3 border border-gray-200 text-gray-700">{u.email}</td>
                <td className="p-3 border border-gray-200 text-gray-700">{u.phone || "-"}</td>
                <td className="p-3 border border-gray-200 text-center">
                  <Link
                    href={`/dashboard/users/${u.id}`}
                    className="text-blue-700 font-semibold flex items-center justify-center gap-1 hover:text-indigo-600 transition-all duration-200"
                  >
                    <Icon icon="mdi:eye" width="20" height="20" /> View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
