
'use client';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useServices } from "@/hooks/pro_services/useServices";
import { ServiceData } from "@/services/pro_services/services";
import { useSelectedCategoryStore } from "@/store/store";
import { JSX, useState } from "react";

export default function ServiceSelect(): JSX.Element {

    const selectedCategoryId = useSelectedCategoryStore((state) => state.selectedCategoryId);
    const { data, isLoading } = useServices(selectedCategoryId);

    return <>
        <Select>
            <SelectTrigger className="bg-white border-0 shadow-sm min-w-[180px]">
                <SelectValue placeholder="Plumbers" />
            </SelectTrigger>
            <SelectContent className="bg-white">
                {isLoading &&
                    <SelectItem value="Services" disabled>Loading Services...</SelectItem>
                }



                {(data?.content && data.content.length > 0) ? data.content.map((service: ServiceData) => (
                    <SelectItem key={service.id} value={service.id.toString()}>
                        {service.name}
                    </SelectItem>
                )) :
                    <SelectItem value="No Services" disabled>No services available</SelectItem>}


            </SelectContent>
        </Select>
    </>;
}