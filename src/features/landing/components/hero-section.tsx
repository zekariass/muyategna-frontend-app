import ServiceSearch from "./service-search";
import HeroImage from "./hero-image";

export default function HeroSection(): React.ReactNode {
    return (
        <section className="relative h-screen">
            <HeroImage />
            <ServiceSearch />
        </section>
    )
}