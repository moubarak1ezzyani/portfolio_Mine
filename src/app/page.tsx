import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TechPills from "@/components/TechPills";
import FeaturedProjects from "@/components/FeaturedProjects";
import Timeline from "@/components/Timeline";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <TechPills />
      <FeaturedProjects />
      <Timeline />
      <Footer />
    </main>
  );
}
