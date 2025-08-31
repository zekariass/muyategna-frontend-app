import { Star, MapPin, Quote } from "lucide-react"
export default function WhyChooseUsSection(): React.ReactNode {
    return (
        <section className="py-12 lg:px-10 px-4">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-2xl font-bold mb-12 text-foreground text-center">Why you should rely on AfriMuya</h2>
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="relative">
                        <img
                            src="/images/pro_fridge.jpg"
                            alt="Professional community"
                            className="rounded-lg w-full"
                        />
                    </div>

                    <div className="space-y-8">
                        <div className="flex items-start space-x-4">
                            <Star className="h-6 w-6 text-primary mt-1" />
                            <div>
                                <h3 className="font-semibold text-lg mb-2 text-foreground">Honest Reviews and Rating</h3>
                                <p className="text-muted-foreground">
                                    See what others have to say before you hire. Our community-driven reviews and ratings give you
                                    insights into the quality and reliability of each professional, so you always know who you can
                                    trust.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <MapPin className="h-6 w-6 text-primary mt-1" />
                            <div>
                                <h3 className="font-semibold text-lg mb-2 text-foreground">Local Professional</h3>
                                <p className="text-muted-foreground">
                                    Find trusted professionals near you who can get a call away. Supporting local talent means faster
                                    service and peace of mind.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <Quote className="h-6 w-6 text-primary mt-1" />
                            <div>
                                <h3 className="font-semibold text-lg mb-2 text-foreground">Compare from quotes</h3>
                                <p className="text-muted-foreground">
                                    No more guessing what you should cost. Get clear quotes upfront, compare them easily, and hire the
                                    pro that matches your budget and expectations.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}