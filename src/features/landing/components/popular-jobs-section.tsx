import { Button } from "@/components/ui/button"

export default function PopularJobsSection(): React.ReactNode {
    return (
        <section className="py-12 lg:px-10 px-4 bg-muted/30">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-2xl font-bold mb-8 text-foreground">Popular Jobs</h2>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-12">
                    {[
                        "Plumbing",
                        "Roofing",
                        "Tutoring",
                        "Electric Work",
                        "Dish Installation",
                        "Cleaner",
                        "Lawyer",
                        "Painter",
                    ].map((job) => (
                        <Button key={job} variant="outline" className="h-12 bg-transparent">
                            {job}
                        </Button>
                    ))}
                </div>

                <div className="bg-accent/20 p-6 rounded-lg">
                    <h3 className="text-xl font-bold mb-6 text-foreground">Popular Jobs</h3>
                    <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                        {[
                            "Addis Ababa",
                            "Adama",
                            "Bahir Dar",
                            "Gondar",
                            "Hawassa",
                            "Bishoftu",
                            "Mekele",
                            "Jimma",
                            "Desse",
                            "Diredawa",
                        ].map((location) => (
                            <Button key={location} variant="ghost" className="justify-center h-10">
                                {location}
                            </Button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}