import { HeroSection } from "@/components/sections/HeroSection";
import { AboutUsSection } from "@/components/sections/AboutUsSection";
import { ExploreDestinationsSection } from "@/components/sections/ExploreDestinationsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ContactUsSection } from "@/components/sections/ContactUsSection";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="w-full bg-background flex flex-col flex-1">
        <HeroSection />
        <AboutUsSection />
        <ExploreDestinationsSection />
        <TestimonialsSection />
        <ServicesSection />
        <ContactUsSection />
      </main>
      <Footer />
    </>
  );
}
