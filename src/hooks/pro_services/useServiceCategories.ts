// hooks/useServiceCategories.ts
"use client";

import { fetchServiceCategories, ServiceCategoryData } from "@/services/pro_services/service-categories";
import { useQuery } from "@tanstack/react-query";

export function useServiceCategories() {
    return useQuery<ServiceCategoryData, Error>({
        queryKey: ["serviceCategories"],
        queryFn: fetchServiceCategories,
        staleTime: 30 * 60 * 1000, // 30 minutes
        retry: 2, // retry failed requests
        refetchOnWindowFocus: false, // avoid noisy refetches
    });
}
