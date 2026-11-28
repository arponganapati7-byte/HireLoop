
import Link from "next/link";
import {
  Search,
  MapPin,
  ArrowUpRight,
  Code2,
  Palette,
  BarChart3,
  Megaphone,
  BriefcaseBusiness,
  Headphones,
} from "lucide-react";

const categories = [
  {
    name: "Development",
    jobs: "120+",
    description: "Build products and digital experiences.",
    icon: Code2,
  },
  {
    name: "Design",
    jobs: "85+",
    description: "Create meaningful visual experiences.",
    icon: Palette,
  },
  {
    name: "Business",
    jobs: "64+",
    description: "Shape strategies and business growth.",
    icon: BarChart3,
  },
  {
    name: "Marketing",
    jobs: "92+",
    description: "Connect brands with their audiences.",
    icon: Megaphone,
  },
  {
    name: "Management",
    jobs: "48+",
    description: "Lead teams and exciting projects.",
    icon: BriefcaseBusiness,
  },
  {
    name: "Customer Support",
    jobs: "36+",
    description: "Help people and build relationships.",
    icon: Headphones,
  },
];

export default function JobSearchSection() {
  return (
    <section className="relative overflow-hidden bg-[#0E0B1D] px-6 py-24 sm:px-10 lg:py-32">

      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#2A1E4D]/30 blur-[120px]" />

      <div className="relative mx-auto max-w-/[1400px]">

        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">

          <span className="text-xs font-bold tracking-[0.25em] text-[#8B7CC7]">
            FIND YOUR DIRECTION
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-[#C9C2E3] sm:text-4xl lg:text-5xl">
            Discover opportunities
            <span className="block text-[#8B7CC7]">
              that inspire you.
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#C9C2E3]/60 sm:text-base">
            Explore exciting career paths, find roles that match your
            ambitions, and take the next step toward your future.
          </p>
        </div>

        {/* Search panel */}
        <div className="mx-auto mt-14 max-w-5xl rounded-/[24px] border border-[#3A3A52] bg-[#211B36] p-4 shadow-2xl sm:p-5">

          <div className="grid gap-3 md:grid-cols-[1.4fr_1fr_auto]">

            {/* Job keyword */}
            <div className="flex items-center gap-3 rounded-xl border border-[#3A3A52] bg-[#0E0B1D]/70 px-4 py-4">
              <Search size={20} className="shrink-0 text-[#8B7CC7]" />

              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold tracking-widest text-[#8B7CC7]">
                  WHAT ARE YOU LOOKING FOR?
                </p>
                <input
                  type="text"
                  placeholder="Job title or keyword"
                  aria-label="Job title or keyword"
                  className="mt-1 w-full bg-transparent text-sm text-[#C9C2E3] outline-none placeholder:text-[#C9C2E3]/40"
                />
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-3 rounded-xl border border-[#3A3A52] bg-[#0E0B1D]/70 px-4 py-4">
              <MapPin size={20} className="shrink-0 text-[#8B7CC7]" />

              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold tracking-widest text-[#8B7CC7]">
                  LOCATION
                </p>
                <input
                  type="text"
                  placeholder="City or remote"
                  aria-label="Job location"
                  className="mt-1 w-full bg-transparent text-sm text-[#C9C2E3] outline-none placeholder:text-[#C9C2E3]/40"
                />
              </div>
            </div>

            {/* Search action */}
            <Link
              href="/jobs"
              className="flex min-h-/[65px] items-center justify-center gap-2 rounded-xl bg-[#5A3B8C] px-7 text-sm font-bold text-[#C9C2E3] transition duration-300 hover:bg-[#8B7CC7] hover:text-[#0E0B1D]"
            >
              Search Jobs
              <ArrowUpRight size={18} />
            </Link>

          </div>
        </div>

        {/* Popular categories */}
        <div className="mt-20">

          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#8B7CC7]">
                EXPLORE YOUR INTERESTS
              </p>

              <h3 className="mt-3 text-2xl font-bold text-[#C9C2E3] sm:text-3xl">
                Browse by category
              </h3>
            </div>

            <Link
              href="/jobs"
              className="group flex items-center gap-2 text-sm font-semibold text-[#8B7CC7] transition hover:text-[#C9C2E3]"
            >
              View all categories
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          {/* Category cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <Link
                  href={`/jobs?category=${encodeURIComponent(category.name)}`}
                  key={category.name}
                  className="group rounded-2xl border border-[#3A3A52]/80 bg-[#211B36]/70 p-6 transition duration-300 hover:-translate-y-1 hover:border-[#8B7CC7]/60 hover:bg-[#2A1E4D]"
                >
                  <div className="flex items-start justify-between">

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#2A1E4D] text-[#8B7CC7] transition duration-300 group-hover:bg-[#5A3B8C] group-hover:text-[#C9C2E3]">
                      <Icon size={23} strokeWidth={1.7} />
                    </div>

                    <ArrowUpRight
                      size={19}
                      className="text-[#C9C2E3]/30 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#8B7CC7]"
                    />

                  </div>

                  <h4 className="mt-7 text-lg font-bold text-[#C9C2E3]">
                    {category.name}
                  </h4>

                  <p className="mt-2 text-sm leading-6 text-[#C9C2E3]/50">
                    {category.description}
                  </p>

                  <div className="mt-6 border-t border-[#3A3A52] pt-4">
                    <span className="text-xs font-semibold tracking-wide text-[#8B7CC7]">
                      {category.jobs} SAMPLE JOBS
                    </span>
                  </div>

                </Link>
              );
            })}

          </div>
        </div>
      </div>
    </section>
  );
}