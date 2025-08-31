import HeroSection from "@/features/landing/components/hero-section"
import CategoriesSection from "@/features/landing/components/categories-section"
import Header from "@/components/header"
import InfoSection from "@/features/landing/components/info-section"
import PopularJobsSection from "@/features/landing/components/popular-jobs-section"
import Footer from "@/components/footer"
import HowToHireSection from "@/features/landing/components/how-to-hire-section"
import WhyChooseUsSection from "@/features/landing/components/why-choose-us-section"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <CategoriesSection />
      <HowToHireSection />
      <InfoSection />
      <WhyChooseUsSection />
      <PopularJobsSection />
      <Footer />
    </div>
  )
}
