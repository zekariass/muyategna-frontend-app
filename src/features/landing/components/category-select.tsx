'use client';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useServiceCategories } from "@/hooks/pro_services/useServiceCategories";
import { ServiceCategory } from "@/services/pro_services/service-categories";
import { useSelectedCategoryStore } from "@/store/store";
import { JSX } from "react";

export default function CategorySelect(): JSX.Element {
    const { data, isLoading } = useServiceCategories();
    const setSelectedCategoryId = useSelectedCategoryStore((state) => state.setSelectedCategoryId);

    return (
        <Select onValueChange={(value) => setSelectedCategoryId(Number(value))}>
            <SelectTrigger className="bg-white border-0 shadow-sm min-w-[220px]">
                <SelectValue placeholder="Select a service category" />
            </SelectTrigger>

            <SelectContent className="bg-white">
                {isLoading ? (
                    <SelectItem value="Categories" disabled>Loading categories...</SelectItem>
                ) : (
                    data?.content.map((category: ServiceCategory) => (
                        <SelectItem key={category.id} value={category.id.toString()}>
                            {category.name}
                        </SelectItem>
                    ))
                )}
            </SelectContent>
        </Select>
    );
}
