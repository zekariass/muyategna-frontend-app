"use client";
import { useQueryClient } from "@tanstack/react-query";

export default function LogoutButton() {
    const queryClient = useQueryClient();

    const handleLogout = () => {
        // Redirect to server logout route
        window.location.href = "/api/auth/logout";

        // Optional: invalidate queries to update UI immediately
        queryClient.invalidateQueries({ queryKey: ["auth-status"] });
    };

    return (
        <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-2 rounded"
        >
            Logout
        </button>
    );
}
