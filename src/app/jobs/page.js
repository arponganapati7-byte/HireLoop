
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  MapPin,
  BriefcaseBusiness,
  Clock3,
  Bookmark,
  ArrowUpRight,
  SlidersHorizontal,
  Building2,
  Wallet,
} from "lucide-react";

const jobs = [
  {
    id: 1,
    title: "Senior Frontend Developer",
    company: "TechNova",
    location: "Remote",
    category: "Development",
    type: "Full-time",
    workplace: "Remote",
    salary: "$80k - $110k",
    posted: "2 days ago",
    description:
      "Build modern web experiences using React, JavaScript and modern frontend technologies.",
    initials: "T",
    featured: true,
  },
  {
    id: 2,
    title: "Product Designer",
    company: "Layers Studio",
    location: "New York",
    category: "Design",
    type: "Full-time",
    workplace: "Hybrid",
    salary: "$70k - $95k",
    posted: "1 day ago",
    description:
      "Create thoughtful user experiences and collaborate with product and engineering teams.",
    initials: "L",
    featured: true,
  },
  {
    id: 3,
    title: "Product Manager",
    company: "Vertex Labs",
    location: "New York",
    category: "Management",
    type: "Contract",
    workplace: "Hybrid",
    salary: "$90k - $120k",
    posted: "3 days ago",
    description:
      "Lead product initiatives and coordinate cross-functional teams to deliver great products.",
    initials: "V",
    featured: false,
  },
  {
    id: 4,
    title: "Digital Marketing Specialist",
    company: "Nexora",
    location: "Remote",
    category: "Marketing",
    type: "Full-time",
    workplace: "Remote",
    salary: "$55k - $75k",
    posted: "4 days ago",
    description:
      "Develop creative campaigns and help brands connect with their target audiences.",
    initials: "N",
    featured: false,
  },
  {
    id: 5,
    title: "Business Analyst",
    company: "Horizon Group",
    location: "London",
    category: "Business",
    type: "Part-time",
    workplace: "On-site",
    salary: "$45k - $65k",
    posted: "5 days ago",
    description:
      "Analyze business requirements and help teams make informed decisions.",
    initials: "H",
    featured: false,
  },
  {
    id: 6,
    title: "Customer Support Executive",
    company: "CloudSync",
    location: "Remote",
    category: "Customer Support",
    type: "Full-time",
    workplace: "Remote",
    salary: "$35k - $50k",
    posted: "1 week ago",
    description:
      "Support customers and deliver helpful solutions across multiple communication channels.",
    initials: "C",
    featured: false,
  },
];

const categories = [
  "Development",
  "Design",
  "Business",
  "Marketing",
  "Management",
  "Customer Support",
];

const employmentTypes = ["Full-time", "Part-time", "Contract"];
const workplaces = ["Remote", "Hybrid", "On-site"];

function FilterGroup({ title, options, selected, onChange }) {
  return (
    <div className="border-b border-[#3A3A52] py-6">
      <h3 className="mb-4 text-sm font-bold text-[#C9C2E3]">
        {title}
      </h3>

      <div className="space-y-3">
        {options.map((option) => (
          <label
            key={option}
            className="flex cursor-pointer items-center gap-3 text-sm text-[#C9C2E3]/65 transition hover:text-[#C9C2E3]"
          >
            <input
              type="checkbox"
              checked={selected.includes(option)}
              onChange={() => onChange(option)}
              className="h-4 w-4 accent-[#8B7CC7]"
            />
            {option}
          </label>
        ))}
      </div>
    </div>
  );
}

export default function JobsPage() {
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [selectedWorkplaces, setSelectedWorkplaces] = useState([]);
  const [sortBy, setSortBy] = useState("relevant");
  const [savedJobs, setSavedJobs] = useState([]);

  function toggleFilter(value, setter, current) {
    setter(
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value]
    );
  }

  function clearFilters() {
    setKeyword("");
    setLocation("");
    setSelectedCategories([]);
    setSelectedTypes([]);
    setSelectedWorkplaces([]);
  }

  const filteredJobs = useMemo(() => {
    let result = jobs.filter((job) => {
      const searchText =
        `${job.title} ${job.company} ${job.category}`.toLowerCase();

      const matchesKeyword =
        !keyword || searchText.includes(keyword.toLowerCase());

      const matchesLocation =
        !location ||
        job.location.toLowerCase().includes(location.toLowerCase()) ||
        job.workplace.toLowerCase().includes(location.toLowerCase());

      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(job.category);

      const matchesType =
        selectedTypes.length === 0 ||
        selectedTypes.includes(job.type);

      const matchesWorkplace =
        selectedWorkplaces.length === 0 ||
        selectedWorkplaces.includes(job.workplace);

      return (
        matchesKeyword &&
        matchesLocation &&
        matchesCategory &&
        matchesType &&
        matchesWorkplace
      );
    });

    if (sortBy === "newest") {
      result = [...result].sort(
        (a, b) => a.id - b.id
      );
    }

    return result;
  }, [
    keyword,
    location,
    selectedCategories,
    selectedTypes,
    selectedWorkplaces,
    sortBy,
  ]);

  function toggleSave(id) {
    setSavedJobs((current) =>
      current.includes(id)
        ? current.filter((jobId) => jobId !== id)
        : [...current, id]
    );
  }

  return (
    <main className="min-h-screen bg-[#0E0B1D] text-[#C9C2E3]">

      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-[#3A3A52] bg-[#0E0B1D]/90 backdrop-blur-xl">
        <nav className="mx-auto flex h-20 max-w-/[1400px] items-center justify-between px-6">

          <Link href="/" className="text-2xl font-extrabold tracking-tight">
            Hire<span className="text-[#8B7CC7]">Loop</span>.
          </Link>

          <div className="hidden items-center gap-8 text-sm text-[#C9C2E3]/65 sm:flex">
            <Link href="/" className="transition hover:text-[#C9C2E3]">
              Home
            </Link>
            <Link href="/jobs" className="text-[#8B7CC7]">
              Find Jobs
            </Link>
            <Link href="/companies" className="transition hover:text-[#C9C2E3]">
              Companies
            </Link>
          </div>

          <Link
            href="/register"
            className="rounded-full bg-[#5A3B8C] px-5 py-3 text-sm font-bold transition hover:bg-[#8B7CC7] hover:text-[#0E0B1D]"
          >
            Get Started
          </Link>

        </nav>
      </header>

      {/* Page heading */}
      <section className="relative overflow-hidden border-b border-[#3A3A52] bg-[#211B36] px-6 py-20">

        <div className="pointer-events-none absolute -right-20 -top-40 h-96 w-96 rounded-full border border-[#8B7CC7]/15" />

        <div className="relative mx-auto max-w-/[1400px]">

          <p className="text-xs font-bold tracking-[0.25em] text-[#8B7CC7]">
            EXPLORE OPPORTUNITIES
          </p>

          <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Find your next
            <span className="block text-[#8B7CC7]">
              opportunity.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-7 text-[#C9C2E3]/60 sm:text-base">
            Explore exciting opportunities, discover great companies,
            and find a role that matches your ambitions.
          </p>

          {/* Search */}
          <div className="mt-10 grid max-w-4xl gap-3 rounded-2xl border border-[#3A3A52] bg-[#0E0B1D]/80 p-3 sm:grid-cols-[1.3fr_1fr_auto]">

            <div className="flex items-center gap-3 px-3">
              <Search size={19} className="shrink-0 text-[#8B7CC7]" />
              <input
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Job title, keyword or company"
                aria-label="Search jobs"
                className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-[#C9C2E3]/35"
              />
            </div>

            <div className="flex items-center gap-3 border-t border-[#3A3A52] px-3 sm:border-l sm:border-t-0">
              <MapPin size={19} className="shrink-0 text-[#8B7CC7]" />
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City or remote"
                aria-label="Search location"
                className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-[#C9C2E3]/35"
              />
            </div>

            <button
              onClick={() => {}}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#5A3B8C] px-7 py-4 text-sm font-bold transition hover:bg-[#8B7CC7] hover:text-[#0E0B1D]"
            >
              <Search size={17} />
              Search
            </button>

          </div>

        </div>
      </section>

      {/* Jobs content */}
      <section className="mx-auto grid max-w-/[1400px] gap-10 px-6 py-16 lg:grid-cols-[270px_1fr]">

        {/* Sidebar */}
        <aside className="h-fit rounded-2xl border border-[#3A3A52] bg-[#211B36]/70 p-6">

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <SlidersHorizontal size={18} className="text-[#8B7CC7]" />
              <h2 className="font-bold">Filters</h2>
            </div>

            <button
              onClick={clearFilters}
              className="text-xs font-semibold text-[#8B7CC7] hover:text-[#C9C2E3]"
            >
              Clear all
            </button>
          </div>

          <FilterGroup
            title="Job Category"
            options={categories}
            selected={selectedCategories}
            onChange={(value) =>
              toggleFilter(value, setSelectedCategories, selectedCategories)
            }
          />

          <FilterGroup
            title="Employment Type"
            options={employmentTypes}
            selected={selectedTypes}
            onChange={(value) =>
              toggleFilter(value, setSelectedTypes, selectedTypes)
            }
          />

          <FilterGroup
            title="Workplace"
            options={workplaces}
            selected={selectedWorkplaces}
            onChange={(value) =>
              toggleFilter(value, setSelectedWorkplaces, selectedWorkplaces)
            }
          />

        </aside>

        {/* Listings */}
        <div>

          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

            <div>
              <h2 className="text-xl font-bold sm:text-2xl">
                Available opportunities
              </h2>

              <p className="mt-2 text-sm text-[#C9C2E3]/45">
                Showing {filteredJobs.length} sample opportunities
              </p>
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort jobs"
              className="rounded-xl border border-[#3A3A52] bg-[#211B36] px-4 py-3 text-sm text-[#C9C2E3] outline-none"
            >
              <option value="relevant">Most relevant</option>
              <option value="newest">Newest first</option>
            </select>

          </div>

          <div className="space-y-5">

            {filteredJobs.map((job) => (
              <article
                key={job.id}
                className="rounded-2xl border border-[#3A3A52] bg-[#211B36]/70 p-6 transition duration-300 hover:-translate-y-1 hover:border-[#8B7CC7]/60 hover:bg-[#2A1E4D]/60 sm:p-8"
              >

                <div className="flex items-start justify-between gap-4">

                  <div className="flex min-w-0 items-center gap-4">

                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#5A3B8C] text-xl font-bold">
                      {job.initials}
                    </div>

                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#C9C2E3]/60">
                        {job.company}
                      </p>

                      <h3 className="mt-1 text-lg font-bold sm:text-xl">
                        {job.title}
                      </h3>
                    </div>

                  </div>

                  <button
                    onClick={() => toggleSave(job.id)}
                    aria-label={savedJobs.includes(job.id) ? "Unsave job" : "Save job"}
                    title={savedJobs.includes(job.id) ? "Unsave job" : "Save job"}
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition ${
                      savedJobs.includes(job.id)
                        ? "border-[#8B7CC7] bg-[#5A3B8C] text-[#C9C2E3]"
                        : "border-[#3A3A52] text-[#8B7CC7] hover:border-[#8B7CC7]"
                    }`}
                  >
                    <Bookmark size={18} fill={savedJobs.includes(job.id) ? "currentColor" : "none"} />
                  </button>

                </div>

                <p className="mt-6 text-sm leading-7 text-[#C9C2E3]/55">
                  {job.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-3 text-xs text-[#C9C2E3]/65">

                  <span className="flex items-center gap-2 rounded-full bg-[#0E0B1D]/70 px-3 py-2">
                    <MapPin size={14} className="text-[#8B7CC7]" />
                    {job.location}
                  </span>

                  <span className="flex items-center gap-2 rounded-full bg-[#0E0B1D]/70 px-3 py-2">
                    <BriefcaseBusiness size={14} className="text-[#8B7CC7]" />
                    {job.type}
                  </span>

                  <span className="flex items-center gap-2 rounded-full bg-[#0E0B1D]/70 px-3 py-2">
                    <Building2 size={14} className="text-[#8B7CC7]" />
                    {job.category}
                  </span>

                  <span className="flex items-center gap-2 rounded-full bg-[#0E0B1D]/70 px-3 py-2">
                    <Clock3 size={14} className="text-[#8B7CC7]" />
                    {job.posted}
                  </span>

                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#3A3A52] pt-5">

                  <div className="flex items-center gap-2">
                    <Wallet size={18} className="text-[#8B7CC7]" />
                    <span className="text-sm font-bold">{job.salary}</span>
                    <span className="text-xs text-[#C9C2E3]/40">/ year</span>
                  </div>

                  <Link
                    href={`/jobs/${job.id}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#5A3B8C] px-5 py-3 text-sm font-bold transition hover:bg-[#8B7CC7] hover:text-[#0E0B1D]"
                  >
                    View Details
                    <ArrowUpRight size={16} />
                  </Link>

                </div>

              </article>
            ))}

            {filteredJobs.length === 0 && (
              <div className="rounded-2xl border border-dashed border-[#3A3A52] px-6 py-16 text-center">

                <Search size={35} className="mx-auto text-[#8B7CC7]" />

                <h3 className="mt-5 text-lg font-bold">
                  No opportunities found
                </h3>

                <p className="mt-2 text-sm text-[#C9C2E3]/50">
                  Try changing your search or clearing some filters.
                </p>

                <button
                  onClick={clearFilters}
                  className="mt-6 rounded-full bg-[#5A3B8C] px-6 py-3 text-sm font-bold hover:bg-[#8B7CC7] hover:text-[#0E0B1D]"
                >
                  Clear filters
                </button>

              </div>
            )}

          </div>
        </div>

      </section>

    </main>
  );
}
