import { apiFetch } from "@/lib/api/client";

// One item in the content array
export interface ServiceData {
    id: number;
    serviceCategoryId: number;
    name: string;
    description: string;
    deliveryMode: string;
    createdAt: string; // ISO date string
    updatedAt: string | null;
    links: any[]; // could refine later if links have a structure
}

// The `data` object
export interface ServiceListData {
    links: any[];
    content: ServiceData[];
}

export async function fetchServices(categoryId: Number | null | undefined): Promise<ServiceListData> {
    return apiFetch<ServiceListData>(
        `/api/v1/public/professional-service/categories/${categoryId}/services`
    );
}