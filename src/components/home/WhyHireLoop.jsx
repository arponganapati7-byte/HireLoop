
import {
  ArrowUpRight,
  Target,
  Handshake,
  TrendingUp,
  Sparkles,
} from "lucide-react";

const benefits = [
  {
    number: "01",
    title: "Opportunities that fit",
    description:
      "Discover career opportunities that align with your skills, interests, and professional ambitions.",
    icon: Target,
  },
  {
    number: "02",
    title: "Meaningful connections",
    description:
      "Bring talented people and ambitious companies together through a simpler hiring experience.",
    icon: Handshake,
  },
  {
    number: "03",
    title: "A path toward growth",
    description:
      "Explore new possibilities, build professional connections, and take your next career step.",
    icon: TrendingUp,
  },
];

export default function WhyHireLoop() {
  return (
    <section className="relative overflow-hidden bg-[#0E0B1D] px-6 py-24 sm:px-10 lg:py-32">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-/[400px] w-/[400px] rounded-full bg-[#5A3B8C]/15 blur-[130px]" />

      <div className="relative mx-auto grid max-w-/[1400px] gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">

        {/* Left editorial content */}
        <div className="flex flex-col justify-center">

          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#8B7CC7]/30 bg-[#2A1E4D]/60 px-4 py-2">
            <Sparkles size={14} className="text-[#8B7CC7]" />

            <span className="text-[10px] font-bold tracking-[0.2em] text-[#C9C2E3]">
              WHY HIRELOOP
            </span>
          </div>

          <h2 className="mt-7 text-4xl font-bold leading-[1.15] tracking-tight text-[#C9C2E3] sm:text-5xl lg:text-6xl">
            A better way to

            <span className="block text-[#8B7CC7]">
              build your future.
            </span>
          </h2>

          <p className="mt-7 max-w-lg text-sm leading-8 text-[#C9C2E3]/60 sm:text-base">
            Finding the right opportunity should feel exciting,
            not overwhelming. HireLoop brings people and
            companies closer through a more thoughtful
            recruitment experience.
          </p>

          {/* Decorative quote panel */}
          <div className="mt-10 max-w-md rounded-2xl border border-[#3A3A52] bg-[#211B36]/70 p-6">

            <div className="text-3xl font-bold text-[#8B7CC7]">
              “
            </div>

            <p className="mt-1 text-base font-medium leading-7 text-[#C9C2E3]">
              Your next opportunity could be the beginning
              of something extraordinary.
            </p>

            <div className="mt-5 h-px w-16 bg-[#8B7CC7]/60" />

            <p className="mt-4 text-[10px] font-bold tracking-[0.2em] text-[#8B7CC7]">
              DISCOVER YOUR POTENTIAL
            </p>

          </div>

        </div>

        {/* Right benefits list */}
        <div className="flex flex-col justify-center">

          <div className="mb-7">
            <p className="text-xs font-bold tracking-[0.2em] text-[#8B7CC7]">
              THE HIRELOOP EXPERIENCE
            </p>

            <h3 className="mt-3 text-2xl font-bold text-[#C9C2E3] sm:text-3xl">
              Everything starts with the right connection.
            </h3>
          </div>

          <div className="border-t border-[#3A3A52]">

            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.number}
                  className="group border-b border-[#3A3A52] py-7 transition duration-300 hover:bg-[#211B36]/50 sm:py-9 sm:px-5"
                >

                  <div className="flex items-start gap-5 sm:gap-7">

                    {/* Number */}
                    <span className="pt-1 text-xs font-semibold tracking-widest text-[#8B7CC7]/60">
                      {benefit.number}
                    </span>

                    {/* Icon */}
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#8B7CC7]/20 bg-[#2A1E4D]/60 text-[#8B7CC7] transition duration-300 group-hover:border-[#8B7CC7]/60 group-hover:bg-[#5A3B8C] group-hover:text-[#C9C2E3]">
                      <Icon size={22} strokeWidth={1.7} />
                    </div>

                    {/* Content */}
                    <div className="min-w-0 flex-1">

                      <div className="flex items-center justify-between gap-3">

                        <h4 className="text-lg font-bold text-[#C9C2E3] sm:text-xl">
                          {benefit.title}
                        </h4>

                        <ArrowUpRight
                          size={19}
                          className="shrink-0 text-[#8B7CC7]/50 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#C9C2E3]"
                        />

                      </div>

                      <p className="mt-3 max-w-md text-sm leading-7 text-[#C9C2E3]/50">
                        {benefit.description}
                      </p>

                    </div>

                  </div>

                </div>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
}
