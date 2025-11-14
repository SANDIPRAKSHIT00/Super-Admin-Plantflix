"use client";

import { Icon } from "@iconify/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/app/lib/supabaseClient";

// Stats interface
interface Stats {
    totalUsers: number;
    totalOrders: number;
    totalNursery: number;
}

// User interface
interface User {
    id: string;
    name: string;
    email: string;
    phone?: string;
}

export default function DashboardHome() {
    const router = useRouter();
    const [stats, setStats] = useState<Stats>({
        totalUsers: 0,
        totalOrders: 0,
        totalNursery: 0,
    });
    const [loading, setLoading] = useState(true);

    const [showUsers, setShowUsers] = useState(false); // For showing users list
    const [users, setUsers] = useState<User[]>([]);
    const [loadingUsers, setLoadingUsers] = useState(false);

    useEffect(() => {
        const fetchStats = async () => {
            setLoading(true);

            const { count: usersCount } = await supabase
                .from("profiles")
                .select("*", { count: "exact", head: true })
                .eq("role", "normal");

            const { count: ordersCount } = await supabase
                .from("orders")
                .select("*", { count: "exact", head: true });

            const { count: nurseryCount } = await supabase
                .from("profiles")
                .select("*", { count: "exact", head: true })
                .eq("role", "nursery");

            setStats({
                totalUsers: usersCount || 0,
                totalOrders: ordersCount || 0,
                totalNursery: nurseryCount || 0,
            });

            setLoading(false);
        };

        fetchStats();
    }, []);

    // Fetch users when card clicked
    const handleShowUsers = async () => {
        setLoadingUsers(true);
        const { data: usersData, error } = await supabase
            .from("profiles")
            .select("id, name, email, phone")
            .eq("role", "normal");

        if (!error && usersData) {
            setUsers(usersData as User[]);
            setShowUsers(true);
        }
        setLoadingUsers(false);
    };

    if (loading) {
        return (
            <div className="flex h-60 items-center justify-center text-gray-500 text-lg">
                Loading dashboard stats...
            </div>
        );
    }

    return (
        <div className="p-6 space-y-8">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-blue-500 flex items-center gap-3">
                    <Icon icon="mdi:chart-bar" width="32" height="32" className="text-indigo-600" />
                    Admin Dashboard Summary
                </h1>
                <p className="text-gray-600 mt-2 text-sm">
                    Overview of your users, orders, and admin statistics.
                </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Users Card */}
                <div
                    className="bg-white shadow-lg rounded-xl p-6 flex flex-col items-center justify-center gap-3 hover:shadow-xl transition-shadow cursor-pointer"
                    onClick={handleShowUsers}
                >
                    <Icon icon="mdi:account-group" width="36" height="36" className="text-indigo-500" />
                    <p className="text-gray-500 font-medium">Total Users</p>
                    <p className="text-3xl font-bold text-gray-800">{stats.totalUsers}</p>
                </div>

                {/* Orders Card */}
                <div
                    className="bg-white shadow-lg rounded-xl p-6 flex flex-col items-center justify-center gap-3 hover:shadow-xl transition-shadow cursor-pointer"
                    onClick={() => router.push("/dashboard/orders")}
                >
                    <Icon icon="mdi:cart-outline" width="36" height="36" className="text-indigo-500" />
                    <p className="text-gray-500 font-medium">Total Orders</p>
                    <p className="text-3xl font-bold text-gray-800">{stats.totalOrders}</p>
                </div>

                {/* Nursery Sellers Card */}
                <div
                    className="bg-white shadow-lg rounded-xl p-6 flex flex-col items-center justify-center gap-3 hover:shadow-xl transition-shadow cursor-pointer"
                    onClick={() => router.push("/dashboard/nursery-admins")}
                >
                    <Icon icon="mdi:account-tie" width="36" height="36" className="text-indigo-500" />
                    <p className="text-gray-500 font-medium">Total Nursery Sellers</p>
                    <p className="text-3xl font-bold text-gray-800">{stats.totalNursery}</p>
                </div>
            </div>

            {/* Users List */}
            {showUsers && (
                <div className="mt-8 bg-white shadow-md rounded-lg p-6">
                    <h2 className="text-xl font-semibold mb-4 text-pink-800 dark:text-blue-500">
                        All Users
                    </h2>
                    {loadingUsers ? (
                        <p>Loading users...</p>
                    ) : users.length === 0 ? (
                        <p>No users found.</p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="min-w-full table-auto border border-gray-200">
                                <thead>
                                    <tr className="bg-gray-400">
                                        <th className="px-4 py-2 border">ID</th>
                                        <th className="px-4 py-2 border">Name</th>
                                        <th className="px-4 py-2 border">Email</th>
                                        <th className="px-4 py-2 border">Mob No</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map((user) => (
                                        <tr key={user.id} className="text-center text-gray-700 hover:bg-gray-500">
                                            <td className="px-4 py-2 border">{user.id}</td>
                                            <td className="px-4 py-2 border">{user.name}</td>
                                            <td className="px-4 py-2 border">{user.email}</td>
                                            <td className="px-4 py-2 border">{user.phone}</td>
                                        
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
