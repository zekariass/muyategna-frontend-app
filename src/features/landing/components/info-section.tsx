export default function InfoSection(): React.ReactNode {
    return (
        <section className="py-16 lg:px-20 px-4 bg-muted/30">
            <div className="max-w-7xl mx-auto">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h1 className="text-2xl md:text-3xl font-bold text-foreground text-balance md:text-left text-center">
                            Find a local and reliable professional for your job
                        </h1>
                    </div>
                    <div className="relative">
                        <img
                            src="/images/plumber.jpg"
                            alt="Professional service workers"
                            className="rounded-lg w-full h-96 object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}