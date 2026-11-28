
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Users,
  BriefcaseBusiness,
  Search,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Reach talented people",
    description:
      "Connect with candidates who are ready to bring fresh ideas and skills to your company.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Manage opportunities",
    description:
      "Create job listings and keep your recruitment opportunities organized.",
  },
  {
    icon: Search,
    title: "Find the right match",
    description:
      "Discover potential candidates and make your hiring process more focused.",
  },
];

export default function ForEmployers() {
  return (
    <section className="relative overflow-hidden bg-[#0E0B1D] px-6 py-24 sm:px-10 lg:py-32">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 h-/[450px] w-/[450px] rounded-full bg-[#5A3B8C]/15 blur-[140px]" />

      <div className="relative mx-auto grid max-w-/[1400px] items-center gap-16 lg:grid-cols-2 lg:gap-20">

        {/* Left content */}
        <div>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#8B7CC7]/30 bg-[#2A1E4D]/60 px-4 py-2">
            <Sparkles size={14} className="text-[#8B7CC7]" />

            <span className="text-[10px] font-bold tracking-[0.2em] text-[#C9C2E3]">
              FOR EMPLOYERS
            </span>
          </div>

          <h2 className="mt-7 text-4xl font-bold leading-[1.15] tracking-tight text-[#C9C2E3] sm:text-5xl lg:text-6xl">

            Great teams

            <span className="block text-[#8B7CC7]">
              start with great people.
            </span>

          </h2>

          <p className="mt-7 max-w-xl text-sm leading-8 text-[#C9C2E3]/60 sm:text-base">
            Finding the right talent should be a smoother experience.
            HireLoop helps companies connect with people,
            discover potential, and build stronger teams.
          </p>

          {/* Benefits */}
          <div className="mt-10 space-y-7">

            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div key={feature.title} className="flex gap-4">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2A1E4D] text-[#8B7CC7]">
                    <Icon size={21} strokeWidth={1.7} />
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[#C9C2E3]">
                      {feature.title}
                    </h3>

                    <p className="mt-2 max-w-md text-sm leading-6 text-[#C9C2E3]/50">
                      {feature.description}
                    </p>
                  </div>

                </div>
              );
            })}

          </div>

          {/* CTA */}
          <div className="mt-11">
            <Link
              href="/register?role=employer"
              className="group inline-flex items-center gap-3 rounded-full bg-[#C9C2E3] px-8 py-4 text-sm font-bold text-[#0E0B1D] transition duration-300 hover:-translate-y-1 hover:bg-[#8B7CC7]"
            >
              Start Hiring

              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

        </div>

        {/* Right visual workspace */}
        <div className="relative">

          {/* Ambient glow */}
          <div className="absolute -inset-5 rounded-[35px] bg-[#5A3B8C]/20 blur-3xl" />

          <div className="relative overflow-hidden rounded-[28px] border border-[#8B7CC7]/25 bg-[#211B36] p-5 shadow-2xl sm:p-8">

            {/* Workspace header */}
            <div className="flex items-center justify-between border-b border-[#3A3A52] pb-6">

              <div>
                <p className="text-[10px] font-bold tracking-[0.2em] text-[#8B7CC7]">
                  HIRELOOP WORKSPACE
                </p>

                <h3 className="mt-2 text-xl font-bold text-[#C9C2E3]">
                  Hiring dashboard
                </h3>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#2A1E4D]">
                <Building2 size={23} className="text-[#8B7CC7]" />
              </div>

            </div>

            {/* Overview */}
            <div className="mt-7 flex items-center justify-between">

              <div>
                <p className="text-sm font-semibold text-[#C9C2E3]">
                  Your recruitment workspace
                </p>

                <p className="mt-1 text-xs text-[#C9C2E3]/45">
                  A preview of employer tools
                </p>
              </div>

              <span className="rounded-full border border-[#8B7CC7]/30 bg-[#2A1E4D] px-3 py-1.5 text-[10px] font-semibold text-[#C9C2E3]">
                PREVIEW
              </span>

            </div>

            {/* Dashboard rows */}
            <div className="mt-6 space-y-4">

              <div className="rounded-2xl border border-[#3A3A52] bg-[#0E0B1D]/65 p-5">

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2A1E4D]">
                      <BriefcaseBusiness size={19} className="text-[#8B7CC7]" />
                    </div>

                    <div>
                      <p className="text-sm font-bold text-[#C9C2E3]">
                        Job listings
                      </p>
                      <p className="mt-1 text-xs text-[#C9C2E3]/45">
                        Manage your opportunities
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight size={19} className="text-[#8B7CC7]" />
                </div>

              </div>

              <div className="rounded-2xl border border-[#3A3A52] bg-[#0E0B1D]/65 p-5">

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2A1E4D]">
                      <Users size={19} className="text-[#8B7CC7]" />
                    </div>

                    <div>
                      <p className="text-sm font-bold text-[#C9C2E3]">
                        Candidate discovery
                      </p>
                      <p className="mt-1 text-xs text-[#C9C2E3]/45">
                        Explore potential talent
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight size={19} className="text-[#8B7CC7]" />
                </div>

              </div>

              <div className="rounded-2xl border border-[#3A3A52] bg-[#0E0B1D]/65 p-5">

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2A1E4D]">
                      <CheckCircle2 size={19} className="text-[#8B7CC7]" />
                    </div>

                    <div>
                      <p className="text-sm font-bold text-[#C9C2E3]">
                        Application management
                      </p>
                      <p className="mt-1 text-xs text-[#C9C2E3]/45">
                        Organize your hiring workflow
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight size={19} className="text-[#8B7CC7]" />
                </div>

              </div>

            </div>

            {/* Bottom banner */}
            <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl bg-[#2A1E4D] p-5">

              <div>
                <p className="text-sm font-bold text-[#C9C2E3]">
                  Build your next great team.
                </p>

                <p className="mt-1 text-xs text-[#C9C2E3]/55">
                  Your hiring journey starts here.
                </p>
              </div>

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#5A3B8C]">
                <ArrowUpRight size={20} className="text-[#C9C2E3]" />
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
