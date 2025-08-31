'use client';
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useServiceCategories } from "@/hooks/pro_services/useServiceCategories";
import { ServiceCategory, ServiceCategoryData } from "@/services/pro_services/service-categories";
import ServiceSelect from "./service-select";
import CategorySelect from "./category-select";

export default function ServiceSearch(): React.ReactNode {
    const { data, isLoading } = useServiceCategories();
    console.log("Service Categories:", data);
    return (
        <div className="relative z-10 h-full flex flex-col justify-end pb-20">
            <div className="max-w-7xl mx-auto px-4 w-full flex justify-center">
                {<div className="text-center space-y-6">
                    <h1 className="text-2xl md:text-3xl font-bold text-white text-balance mb-6 drop-shadow-lg">
                        Find a local and reliable professional for your job
                    </h1>

                    {/* container now fits content */}
                    <div className="bg-black/90 backdrop-blur-sm p-6 rounded-xl shadow-2xl border border-white/10 inline-flex flex-col gap-4">
                        <h2 className="text-lg font-semibold text-white text-center">
                            What is your job about
                        </h2>

                        <div className="flex flex-col md:flex-row gap-4 items-center justify-center">
                            {/* <Select>
                                <SelectTrigger className="bg-white border-0 shadow-sm min-w-[220px]">
                                    <SelectValue placeholder="Select a service category" />
                                </SelectTrigger>
                        
                                {
                                    data?.content.map((category: ServiceCategory) => (
                                        <SelectContent key={category?.id} className="bg-white">
                                            <SelectItem value={category.id.toString()}>{category?.name}</SelectItem>
                                        </SelectContent>
                                    ))
                                }
                            </Select> */}
                            <CategorySelect />
                            <ServiceSelect />

                            {/* <Select>
                                <SelectTrigger className="bg-white border-0 shadow-sm min-w-[180px]">
                                    <SelectValue placeholder="Plumbers" />
                                </SelectTrigger>
                                <SelectContent className="bg-white">
                                    <SelectItem value="plumbers">Plumbers</SelectItem>
                                    <SelectItem value="electricians">Electricians</SelectItem>
                                    <SelectItem value="cleaners">Cleaners</SelectItem>
                                </SelectContent>
                            </Select> */}

                            <Button className="bg-primary hover:bg-primary/90 shadow-lg">
                                Next Step
                            </Button>
                        </div>
                    </div>
                </div>}
            </div>
        </div>
    )
}