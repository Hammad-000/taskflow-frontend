"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export default function LogoutButton() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

   const handleLogout = async () => {
    setLoading(true);

    try {
        const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/api/auth/logout`,
            {
                method: "POST",
                credentials: "include",
            }
        );

        const data = await response.json().catch(() => null);

        console.log("Logout status:", response.status);
        console.log("Logout response:", data);

        if (!response.ok) {
            throw new Error(data?.message || "Logout failed");
        }

        router.replace("/login");
        router.refresh();
    } catch (error) {
        console.error("Logout error:", error);
        alert("Logout failed. Please check the console");
    } finally {
        setLoading(false);
    }
};

    return (
        <button
            onClick={handleLogout}
            disabled={loading}
            title="Logout"
            className="flex size-9 shrink-0 items-center justify-center rounded-md text-red-500 hover:bg-red-500/10"
        >
            <LogOut size={18} />
        </button>
    );
}