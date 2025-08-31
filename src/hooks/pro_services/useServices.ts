import { fetchServices, ServiceListData } from "@/services/pro_services/services";
import { useQuery } from "@tanstack/react-query";

export function useServices(categoryId?: number | null | undefined) {
    return useQuery<ServiceListData, Error>(
        {
            queryKey: ["services", categoryId],
            queryFn: () => fetchServices(categoryId),
            staleTime: 30 * 60 * 1000, // 30 minutes
            retry: 2, // retry failed requests
            refetchOnWindowFocus: false, // avoid noisy refetches
            enabled: categoryId !== null && categoryId !== undefined, // only run if categoryId is provided
        }
    );
}