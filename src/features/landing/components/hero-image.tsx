import Image from "next/image";

export default function HeroImage(): React.ReactNode {
    return (
        <div className="absolute inset-0 w-full h-full">
            {/* Optimized Next.js Image */}
            <Image
                src="/images/hero.jpg"
                alt="Professional service workers"
                fill
                className="object-cover [object-position:50%_30%]"
                priority
                sizes="100vw"
            />

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/40"></div>
        </div>
    )
}