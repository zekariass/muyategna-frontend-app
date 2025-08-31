import { apiFetch } from "@/lib/api/client";

// One item in the content array
export interface ServiceCategory {
    id: number;
    name: string;
    description: string;
    createdAt: string; // ISO date string
    updatedAt: string | null;
    links: any[]; // could refine later if links have a structure
}

// The `data` object
export interface ServiceCategoryData {
    links: any[];
    content: ServiceCategory[];
}


export async function fetchServiceCategories(): Promise<ServiceCategoryData> {
    return apiFetch<ServiceCategoryData>(
        "/api/v1/public/professional-service/service-categories"
    );
}