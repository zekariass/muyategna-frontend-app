'use client';
import { useQueryClient } from "@tanstack/react-query";

export function useLogout() {
    const queryClient = useQueryClient();

    const logout = () => {
        queryClient.invalidateQueries({ queryKey: ["auth-status"] });
        window.location.href = "/api/auth/logout";
    };

    return logout;
}
