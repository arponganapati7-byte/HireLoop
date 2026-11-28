import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/home/HeroSection";
import TrustedCompanies from "@/components/home/TrustedCompanies";
import JobSearchSection from "@/components/home/JobSearchSection";
import FeaturedJobs from "@/components/home/FeaturedJobs";
import WhyHireLoop from "@/components/home/WhyHireLoop";
import ForEmployers from "@/components/home/ForEmployers";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0E0B1D]">
      <Navbar />
      <HeroSection />
      <TrustedCompanies />
      <JobSearchSection />
      <FeaturedJobs />
      <WhyHireLoop />
      <ForEmployers />
    </main>
  );
}