
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  MapPin,
  Users,
} from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#0E0B1D] px-4 pb-10 pt-5 sm:px-6 lg:px-10">

      {/* Main hero panel */}
      <div className="relative mx-auto max-w-/[1500px] overflow-hidden rounded-[30px] border border-[#3A3A52]/70 bg-[#211B36] shadow-2xl">

        {/* Decorative background circles */}
        <div className="pointer-events-none absolute -right-24 -top-/[180px] h-/[600px] w-/[600px] rounded-full border border-[#8B7CC7]/20" />

        <div className="pointer-events-none absolute -right-20 -top-/[130px] h-/[480px] w-/[480px] rounded-full border border-[#8B7CC7]/15" />

        <div className="pointer-events-none absolute -bottom-72 left-[40%] h-/[550px] w-/[550px] rounded-full border border-[#8B7CC7]/15" />

        <div className="pointer-events-none absolute -left-40 top-[20%] h-/[400px] w-/[400px] rounded-full border border-[#8B7CC7]/10" />

        {/* Background lighting */}
        <div className="pointer-events-none absolute right-[15%] top-[10%] h-72 w-72 rounded-full bg-[#5A3B8C]/20 blur-[120px]" />

        <div className="pointer-events-none absolute bottom-[5%] left-[15%] h-64 w-64 rounded-full bg-[#5A3B8C]/15 blur-[110px]" />

        {/* Hero content */}
        <div className="relative flex min-h-/[620px] items-center justify-center px-6 py-24 sm:px-12 lg:min-h-/[680px] lg:px-20">

          <div className="relative z-10 mx-auto max-w-4xl text-center">

            {/* Eyebrow badge */}
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#8B7CC7]/30 bg-[#2A1E4D]/70 px-5 py-2.5">

              <span className="h-2 w-2 rounded-full bg-[#8B7CC7]" />

              <span className="text-[10px] font-bold tracking-[0.15em] text-[#C9C2E3] sm:text-xs">
                A BETTER WAY TO BUILD YOUR CAREER
              </span>

            </div>

            {/* Main heading */}
            <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-[#C9C2E3] sm:text-6xl lg:text-[82px]">

              Discover Your

              <span className="mt-2 block text-[#8B7CC7]">
                Next Opportunity.
              </span>

            </h1>

            {/* Description */}
            <p className="mx-auto mt-8 max-w-2xl text-sm leading-7 text-[#C9C2E3]/65 sm:text-lg sm:leading-9">
              Find meaningful work, connect with ambitious companies,
              and take control of your career journey.
              Your next chapter starts with HireLoop.
            </p>

            {/* Hero actions */}
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

              <Link
                href="/jobs"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#C9C2E3] px-8 py-4 text-sm font-bold text-[#0E0B1D] shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-1 hover:bg-[#8B7CC7] sm:w-auto"
              >
                Explore Opportunities

                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/register"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#C9C2E3]/35 px-8 py-4 text-sm font-semibold text-[#C9C2E3] transition duration-300 hover:-translate-y-1 hover:border-[#8B7CC7] hover:bg-[#2A1E4D] sm:w-auto"
              >
                Hire Talent

                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>

            </div>

            {/* Tagline */}
            <p className="mt-9 text-[11px] font-medium tracking-[0.22em] text-[#C9C2E3]/45 sm:text-xs">
              DISCOVER <span className="mx-1 text-[#8B7CC7]">·</span>
              CONNECT <span className="mx-1 text-[#8B7CC7]">·</span>
              GROW
            </p>

          </div>
        </div>

        {/* Bottom information panel */}
        <div className="relative mx-5 mb-6 grid overflow-hidden rounded-2xl border border-[#3A3A52] bg-[#0E0B1D]/75 backdrop-blur-xl sm:mx-10 sm:grid-cols-3 lg:mx-16 lg:mb-10">

          {/* Opportunities */}
          <div className="flex items-center gap-4 border-b border-[#3A3A52] p-5 transition duration-300 hover:bg-[#2A1E4D]/40 sm:border-b-0 sm:border-r">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#2A1E4D]">
              <MapPin size={24} className="text-[#8B7CC7]" />
            </div>

            <div>
              <p className="text-sm font-bold text-[#C9C2E3]">
                Explore Opportunities
              </p>

              <p className="mt-1 text-xs text-[#C9C2E3]/50">
                Find roles that fit your goals
              </p>
            </div>

          </div>

          {/* Companies */}
          <div className="flex items-center gap-4 border-b border-[#3A3A52] p-5 transition duration-300 hover:bg-[#2A1E4D]/40 sm:border-b-0 sm:border-r">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#2A1E4D]">
              <Building2 size={24} className="text-[#8B7CC7]" />
            </div>

            <div>
              <p className="text-sm font-bold text-[#C9C2E3]">
                Connect with Companies
              </p>

              <p className="mt-1 text-xs text-[#C9C2E3]/50">
                Discover your next workplace
              </p>
            </div>

          </div>

          {/* Career growth */}
          <div className="flex items-center gap-4 p-5 transition duration-300 hover:bg-[#2A1E4D]/40">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#2A1E4D]">
              <Users size={24} className="text-[#8B7CC7]" />
            </div>

            <div>
              <p className="text-sm font-bold text-[#C9C2E3]">
                Grow Your Career
              </p>

              <p className="mt-1 text-xs text-[#C9C2E3]/50">
                Take your next step forward
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
