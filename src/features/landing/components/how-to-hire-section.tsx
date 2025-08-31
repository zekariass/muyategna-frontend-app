export default function HowToHireSection(): React.ReactNode {
    return (
        <section className="py-12 px-4 bg-muted/30">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-2xl font-bold text-center mb-12 text-foreground">How to hire the right professional</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        {
                            step: "Step 1",
                            title: "Tell us what to do",
                            description: "Quickly describe your job so professionals know exactly what you need. The clearer the info, the better the quotes. Our simple question flow will guide you.",
                            image: "/images/job-post-laptop.png",
                        },
                        {
                            step: "Step 2",
                            title: "Receive up to 5 quotes or interests",
                            description: "Get multiple offers from professionals who are ready to help. Compare their ideas, prices, and availability to find the best match. The process is simple, fast, and lets you choose with confidence.",
                            image: "/images/quotes-on-computer.png",
                        },
                        {
                            step: "Step 3",
                            title: "Choose and hire the professional",
                            description: "Pick the professional who fits your needs, budget, and timeline. Confirm the details and get started with confidence, knowing you’ve found the right person for the job.",
                            image: "/images/hand-shake.jpg",
                        },
                    ].map((item) => (
                        <div key={item.step} className="text-center">
                            <img
                                src={item.image || "/placeholder.svg"}
                                alt={item.title}
                                className="rounded-lg mb-4 w-full h-48 object-cover"
                            />
                            <h3 className="font-semibold text-lg mb-2 text-foreground">{item.step}</h3>
                            <p className="text-muted-foreground">{item.title}</p>
                            <p className="text-sm text-muted-foreground mt-2">{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}