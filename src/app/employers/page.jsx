
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Users,
  Target,
  ChartNoAxesCombined,
  ShieldCheck,
  Check,
  Sparkles,
  Building2,
} from "lucide-react";

const benefits = [
  {
    icon: Target,
    title: "Reach the right people",
    description:
      "Connect with candidates whose skills and ambitions match your opportunities.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Manage every opportunity",
    description:
      "Create job listings and keep your hiring activity organized in one place.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Make better decisions",
    description:
      "Keep track of applicants and move promising candidates through your hiring process.",
  },
];

const steps = [
  {
    number: "01",
    title: "Create your company profile",
    description:
      "Introduce your organization and help candidates understand what makes your workplace unique.",
  },
  {
    number: "02",
    title: "Publish your opportunities",
    description:
      "Share your open positions with job seekers looking for their next career opportunity.",
  },
  {
    number: "03",
    title: "Connect with talent",
    description:
      "Review applications, discover promising candidates, and manage your hiring journey.",
  },
];

export default function EmployersPage() {
  return (
    <main className="min-h-screen bg-[#0E0B1D] text-white">
      {/* Hero */}
      <section className="relative overflow-hidden px-6 pb-24 pt-24 sm:pt-32">
        <div className="absolute -right-40 -top-32 h-/[500px] w-/[500px] rounded-full bg-[#5A3B8C]/20 blur-[130px]" />
        <div className="absolute -bottom-40 -left-40 h-/[400px] w-/[400px] rounded-full bg-[#2A1E4D]/50 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#8B7CC7]/30 bg-[#2A1E4D]/50 px-4 py-2 text-sm text-[#C9C2E3]">
              <Sparkles size={15} />
              HIRING, REIMAGINED
            </div>

            <h1 className="max-w-2xl text-5xl font-semibold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
              Great teams start with{" "}
              <span className="text-[#A99AE3]">great people.</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-[#C9C2E3]/75">
              Find the people who move your business forward. HireLoop helps
              employers discover talent and manage hiring with confidence.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/register?role=employer"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#8B7CC7] px-7 py-4 font-medium text-white shadow-[0_10px_40px_rgba(139,124,199,0.25)] transition hover:-translate-y-1 hover:bg-[#9A8AD6]"
              >
                Start hiring
                <ArrowUpRight
                  size={19}
                  className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                href="/jobs"
                className="inline-flex items-center gap-3 rounded-xl border border-white/15 px-7 py-4 text-white transition hover:border-[#8B7CC7] hover:bg-white/5"
              >
                Explore talent opportunities
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-6 text-sm text-[#C9C2E3]/65">
              <span className="flex items-center gap-2">
                <Check size={16} className="text-[#A99AE3]" />
                Simple job management
              </span>
              <span className="flex items-center gap-2">
                <Check size={16} className="text-[#A99AE3]" />
                Organized applications
              </span>
            </div>
          </div>

          {/* Hiring workspace preview */}
          <div className="relative">
            <div className="absolute inset-0 rounded-/[2rem] bg-[#8B7CC7]/10 blur-3xl" />

            <div className="relative rounded-/[2rem] border border-white/10 bg-[#211B36] p-5 shadow-2xl sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#5A3B8C]">
                    <Building2 size={21} />
                  </div>
                  <div>
                    <p className="font-medium">Company workspace</p>
                    <p className="text-xs text-[#C9C2E3]/50">
                      Hiring overview · Preview
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-[#8B7CC7]/15 px-3 py-1 text-xs text-[#C9C2E3]">
                  Demo
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 py-6">
                <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5">
                  <BriefcaseBusiness
                    size={20}
                    className="text-[#A99AE3]"
                  />
                  <p className="mt-5 text-3xl font-semibold">08</p>
                  <p className="mt-1 text-sm text-[#C9C2E3]/55">
                    Active listings
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5">
                  <Users size={20} className="text-[#A99AE3]" />
                  <p className="mt-5 text-3xl font-semibold">124</p>
                  <p className="mt-1 text-sm text-[#C9C2E3]/55">
                    Applications
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5">
                <div className="mb-5 flex items-center justify-between">
                  <p className="font-medium">Recent applications</p>
                  <span className="text-xs text-[#A99AE3]">Preview</span>
                </div>

                {[
                  ["JD", "Frontend Developer", "Candidate preview"],
                  ["MK", "Product Designer", "Candidate preview"],
                  ["AR", "Backend Developer", "Candidate preview"],
                ].map((item) => (
                  <div
                    key={item[0]}
                    className="flex items-center justify-between border-t border-white/10 py-4 first:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#5A3B8C]/60 text-sm">
                        {item[0]}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{item[1]}</p>
                        <p className="text-xs text-[#C9C2E3]/45">
                          {item[2]}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-[#8B7CC7]/15 px-3 py-1 text-xs text-[#C9C2E3]">
                      New
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-center text-xs text-[#C9C2E3]/35">
                Illustrative interface — not live hiring data
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="border-t border-white/5 bg-[#151126] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-[0.2em] text-[#A99AE3]">
              WHY HIRELOOP
            </p>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
              Hiring should feel more human.
            </h2>
            <p className="mt-5 leading-8 text-[#C9C2E3]/65">
              Spend less time managing scattered hiring tasks and more time
              connecting with people who can make a difference.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.title}
                  className="rounded-3xl border border-white/10 bg-white[0.025] p-8 transition hover:-translate-y-1 hover:border-[#8B7CC7]/50"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#5A3B8C]/35 text-[#B6A7EB]">
                    <Icon size={23} />
                  </div>
                  <h3 className="mt-7 text-xl font-semibold">
                    {benefit.title}
                  </h3>
                  <p className="mt-4 leading-7 text-[#C9C2E3]/60">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-medium tracking-[0.2em] text-[#A99AE3]">
              GET STARTED
            </p>
            <h2 className="mt-5 text-4xl font-semibold sm:text-5xl">
              Your next great hire starts here.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-8 text-[#C9C2E3]/60">
              A straightforward journey from creating your company profile to
              connecting with your next great candidate.
            </p>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className="border-t border-[#8B7CC7]/40 pt-7">
                <p className="text-sm tracking-widest text-[#A99AE3]">
                  {step.number}
                </p>
                <h3 className="mt-5 text-2xl font-semibold">{step.title}</h3>
                <p className="mt-4 leading-7 text-[#C9C2E3]/60">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-/[2rem] border border-[#8B7CC7]/25 bg-gradient-to-br/ from-[#2A1E4D] to-[#171127] px-8 py-16 text-center sm:px-16 sm:py-20">
          <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-[#8B7CC7]/20 blur-[100px]" />

          <div className="relative">
            <ShieldCheck size={35} className="mx-auto text-[#B6A7EB]" />
            <h2 className="mx-auto mt-7 max-w-3xl text-4xl font-semibold sm:text-5xl">
              Ready to build a stronger team?
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-8 text-[#C9C2E3]/65">
              Create your employer account and take the first step toward
              finding people who move your business forward.
            </p>
            <Link
              href="/register?role=employer"
              className="mt-9 inline-flex items-center gap-3 rounded-xl bg-[#8B7CC7] px-8 py-4 font-medium transition hover:-translate-y-1 hover:bg-[#9A8AD6]"
            >
              Get started today
              <ArrowUpRight size={19} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
