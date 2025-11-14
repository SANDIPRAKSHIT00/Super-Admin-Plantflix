"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

// Import Material Design icons
import { MdAnalytics, MdPeople, MdHome, MdInventory2, MdLogout } from "react-icons/md";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const admin = localStorage.getItem("superAdmin");

    if (!admin) {
      router.push("/login"); // Not logged in → redirect
    } else {
      // Update state asynchronously to avoid cascading render warning
      Promise.resolve().then(() => setLoading(false));
    }
  }, [router]);

  const menu = [
    { href: "/dashboard", label: "Analytics", icon: <MdAnalytics size={20} /> },
    { href: "/dashboard/users", label: "Users", icon: <MdPeople size={20} /> },
    { href: "/dashboard/nursery-admins", label: "Nursery Admins", icon: <MdHome size={20} /> },
    { href: "/dashboard/orders", label: "Orders", icon: <MdInventory2 size={20} /> },
  ];

  const handleLogout = () => {
    localStorage.removeItem("superAdmin");
    router.push("/login");
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center text-gray-500">
        Checking authentication...
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 p-6 flex flex-col justify-between bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500 text-white shadow-lg rounded-r-xl">
        <div>
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
            <MdHome size={28} /> Super Admin
          </h2>

          <ul className="flex-1">
            {menu.map((item) => (
              <li key={item.href} className="mb-3">
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 p-3 rounded-lg font-medium transition-all duration-300 ${
                    pathname === item.href
                      ? "bg-white text-indigo-600 shadow-lg scale-105"
                      : "text-white hover:bg-white hover:text-indigo-600 hover:scale-105"
                  }`}
                >
                  {item.icon} <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Logout button */}
        <button
          onClick={handleLogout}
          className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold py-2 px-4 rounded-lg flex items-center justify-center gap-2 shadow-lg transition-transform hover:scale-105 active:scale-95"
        >
          <MdLogout size={20} /> Logout
        </button>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
