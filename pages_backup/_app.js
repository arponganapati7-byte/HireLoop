import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/home/HeroSection";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0E0B1D]">
      <Navbar />
      <HeroSection />
    </main>
  );
}