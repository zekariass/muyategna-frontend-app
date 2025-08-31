import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

export default function CategoriesSection(): React.ReactNode {
    return (
        <section className="py-12 px-4 lg:px-20 container mx-auto">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-2xl font-bold mb-8 text-foreground">Categories</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {[
                        { name: "Home Services", icon: "🏠" },
                        { name: "Health Services", icon: "🏥" },
                        { name: "Legal Services", icon: "⚖️" },
                        { name: "Tutor Services", icon: "📚" },
                    ].map((category) => (
                        <Card key={category.name} className="hover:shadow-md transition-shadow cursor-pointer">
                            <CardContent className="p-6 text-center">
                                <div className="text-3xl mb-2">{category.icon}</div>
                                <h3 className="font-medium text-card-foreground">{category.name}</h3>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Horizontal Scroll Section */}
                <div className="flex justify-center">
                    <div>
                        <p className="text-center text-sm text-muted-foreground mb-6">
                            Click the above categories to get the specific sub-category
                        </p>
                        <div className="flex items-center space-x-4">
                            <Button variant="outline" size="icon">
                                <ChevronLeft className="h-4 w-4" />
                            </Button>
                            <div className="flex gap-4 flex-wrap">
                                {Array(5)
                                    .fill("Plumbers")
                                    .map((item, index) => (
                                        <Button key={index} variant="outline" className="whitespace-nowrap bg-transparent">
                                            {item}
                                        </Button>
                                    ))}
                            </div>
                            <Button variant="outline" size="icon">
                                <ChevronRight className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}