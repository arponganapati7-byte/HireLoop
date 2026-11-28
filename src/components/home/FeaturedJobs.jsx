
import Link from "next/link";
import {
  ArrowUpRight,
  Bookmark,
  MapPin,
  Clock3,
  BriefcaseBusiness,
  Wallet,
} from "lucide-react";

const featuredJobs = [
  {
    id: 1,
    title: "Senior Frontend Developer",
    company: "TechNova",
    location: "Remote",
    type: "Full-time",
    salary: "$80k – $110k",
    category: "Development",
    initials: "T",
    featured: true,
  },
  {
    id: 2,
    title: "Product Designer",
    company: "Layers Studio",
    location: "New York",
    type: "Full-time",
    salary: "$70k – $95k",
    category: "Design",
    initials: "L",
    featured: true,
  },
  {
    id: 3,
    title: "Product Manager",
    company: "Vertex Labs",
    location: "Hybrid",
    type: "Contract",
    salary: "$90k – $120k",
    category: "Management",
    initials: "V",
    featured: false,
  },
  {
    id: 4,
    title: "Digital Marketing Specialist",
    company: "Nexora",
    location: "Remote",
    type: "Full-time",
    salary: "$55k – $75k",
    category: "Marketing",
    initials: "N",
    featured: false,
  },
];

export default function FeaturedJobs() {
  return (
    <section className="relative overflow-hidden bg-[#0E0B1D] px-6 py-24 sm:px-10 lg:py-32">

      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#2A1E4D]/30 blur-[130px]" />

      <div className="relative mx-auto max-w-/[1400px]">

        {/* Section heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.25em] text-[#8B7CC7]">
              HANDPICKED OPPORTUNITIES
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#C9C2E3] sm:text-4xl lg:text-5xl">
              Featured
              <span className="text-[#8B7CC7]"> opportunities.</span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#C9C2E3]/60 sm:text-base">
              Explore interesting roles from companies looking
              for talented people like you.
            </p>
          </div>

          <Link
            href="/jobs"
            className="group inline-flex w-fit items-center gap-3 rounded-full border border-[#8B7CC7]/50 px-6 py-3.5 text-sm font-semibold text-[#C9C2E3] transition duration-300 hover:border-[#8B7CC7] hover:bg-[#2A1E4D]"
          >
            View All Jobs
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>

        </div>

        {/* Job cards */}
        <div className="mt-14 grid gap-5 lg:grid-cols-2">

          {featuredJobs.map((job) => (
            <article
              key={job.id}
              className="group rounded-[22px] border border-[#3A3A52]/80 bg-[#211B36]/80 p-6 transition duration-300 hover:-translate-y-1 hover:border-[#8B7CC7]/60 hover:bg-[#2A1E4D]/70 sm:p-8"
            >

              {/* Card top */}
              <div className="flex items-start justify-between gap-4">

                <div className="flex min-w-0 items-center gap-4">

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#5A3B8C] text-xl font-bold text-[#C9C2E3]">
                    {job.initials}
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#C9C2E3]/70">
                      {job.company}
                    </p>

                    <h3 className="mt-1 truncate text-lg font-bold text-[#C9C2E3] sm:text-xl">
                      {job.title}
                    </h3>
                  </div>

                </div>

                <button
                  type="button"
                  aria-label={`Save ${job.title}`}
                  title="Save job"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#3A3A52] text-[#8B7CC7] transition hover:border-[#8B7CC7] hover:bg-[#5A3B8C] hover:text-[#C9C2E3]"
                >
                  <Bookmark size={18} />
                </button>

              </div>

              {/* Job details */}
              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-xs text-[#C9C2E3]/60">

                <span className="flex items-center gap-2">
                  <MapPin size={15} className="text-[#8B7CC7]" />
                  {job.location}
                </span>

                <span className="flex items-center gap-2">
                  <Clock3 size={15} className="text-[#8B7CC7]" />
                  {job.type}
                </span>

                <span className="flex items-center gap-2">
                  <BriefcaseBusiness size={15} className="text-[#8B7CC7]" />
                  {job.category}
                </span>

              </div>

              {/* Card footer */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#3A3A52] pt-5">

                <div className="flex items-center gap-2">
                  <Wallet size={18} className="text-[#8B7CC7]" />
                  <span className="text-sm font-bold text-[#C9C2E3]">
                    {job.salary}
                  </span>
                  <span className="text-xs text-[#C9C2E3]/40">
                    / year
                  </span>
                </div>

                <Link
                  href="/jobs"
                  className="group/apply inline-flex items-center gap-2 text-sm font-bold text-[#8B7CC7] transition hover:text-[#C9C2E3]"
                >
                  View Details
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover/apply:-translate-y-0.5 group-hover/apply:translate-x-0.5"
                  />
                </Link>

              </div>

              {job.featured && (
                <div className="mt-5">
                  <span className="rounded-full border border-[#8B7CC7]/30 bg-[#5A3B8C]/20 px-3 py-1.5 text-[10px] font-bold tracking-wider text-[#C9C2E3]">
                    FEATURED
                  </span>
                </div>
              )}

            </article>
          ))}

        </div>

        {/* Bottom note */}
        <div className="mt-12 flex flex-col items-center justify-center gap-3 text-center">
          <p className="text-sm text-[#C9C2E3]/50">
            Your next opportunity could be one click away.
          </p>

          <Link
            href="/jobs"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#8B7CC7] transition hover:text-[#C9C2E3]"
          >
            Explore all opportunities
            <ArrowUpRight size={16} />
          </Link>
        </div>

      </div>
    </section>
  );
}
