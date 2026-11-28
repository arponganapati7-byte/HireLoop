
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Target,
  HeartHandshake,
  Lightbulb,
  Users,
  Compass,
  Sparkles,
  Globe2,
  BriefcaseBusiness,
} from "lucide-react";

const values = [
  {
    number: "01",
    icon: Users,
    title: "People first",
    description:
      "Every opportunity starts with people. We believe careers and companies grow stronger when the right people connect.",
  },
  {
    number: "02",
    icon: Lightbulb,
    title: "Progress through innovation",
    description:
      "We aim to make the hiring journey simpler, more organized, and more meaningful through thoughtful technology.",
  },
  {
    number: "03",
    icon: HeartHandshake,
    title: "Meaningful connections",
    description:
      "A great hiring experience is about more than filling a position. It's about creating connections that can grow.",
  },
];

const audiences = [
  {
    icon: BriefcaseBusiness,
    title: "For job seekers",
    description:
      "Discover opportunities, explore career paths, and take meaningful steps toward your professional future.",
    link: "/jobs",
    linkText: "Explore opportunities",
  },
  {
    icon: Globe2,
    title: "For employers",
    description:
      "Present your company, publish opportunities, and connect with people who can help your business move forward.",
    link: "/employers",
    linkText: "Discover employer tools",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0E0B1D] text-white">
      {/* Hero */}
      <section className="relative px-6 pb-28 pt-28 sm:pt-36">
        <div className="absolute left-1/2 top-0 h-/[500px]] -translate-x-1/2 rounded-full bg-[#5A3B8C]/20 blur-[150px]" />

        <div className="relative mx-auto max-w-5xl text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#8B7CC7]/30 bg-[#2A1E4D]/40 px-4 py-2 text-sm text-[#C9C2E3]">
            <Sparkles size={15} />
            GET TO KNOW HIRELOOP
          </div>

          <h1 className="mx-auto mt-9 max-w-4xl text-5xl font-semibold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
            Connecting people with{" "}
            <span className="text-[#A99AE3]">possibilities.</span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-[#C9C2E3]/70">
            HireLoop is built around a simple idea: finding the right
            opportunity or the right person should feel more straightforward,
            more human, and more connected.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/jobs"
              className="group inline-flex items-center gap-3 rounded-xl bg-[#8B7CC7] px-7 py-4 font-medium transition hover:-translate-y-1 hover:bg-[#9A8AD6]"
            >
              Explore opportunities
              <ArrowUpRight
                size={19}
                className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <Link
              href="/employers"
              className="inline-flex items-center gap-3 rounded-xl border border-white/15 px-7 py-4 transition hover:border-[#8B7CC7] hover:bg-white/5"
            >
              For employers
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="border-y border-white/5 bg-[#151126] px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm font-medium tracking-[0.2em] text-[#A99AE3]">
              OUR STORY
            </p>

            <h2 className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl">
              A better connection starts with a better experience.
            </h2>
          </div>

          <div className="space-y-6 text-base leading-8 text-[#C9C2E3]/65">
            <p>
              Searching for a job can feel overwhelming. Finding the right
              candidates can be just as challenging for employers. Too many
              disconnected steps can make a promising opportunity harder to
              reach.
            </p>

            <p>
              HireLoop is designed to bring these journeys closer together.
              It provides a place where job seekers can explore opportunities
              and employers can organize their hiring activities.
            </p>

            <p>
              Our goal is to create a platform where discovering, connecting,
              and growing become parts of one clearer experience.
            </p>
          </div>
        </div>
      </section>

      {/* Mission and vision */}
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          <div className="relative overflow-hidden rounded-/[2rem] border border-[#8B7CC7]/20 bg-gradient-to-br/ from-[#2A1E4D] to-[#171127] p-9 sm:p-12">
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#8B7CC7]/15 blur-3xl" />

            <div className="relative">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#8B7CC7]/20 text-[#C9C2E3]">
                <Target size={27} />
              </div>

              <p className="mt-9 text-sm font-medium tracking-[0.2em] text-[#B6A7EB]">
                OUR MISSION
              </p>

              <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl">
                Make career opportunities easier to discover.
              </h2>

              <p className="mt-5 leading-8 text-[#C9C2E3]/65">
                Build an accessible and organized space that helps job seekers
                and employers find meaningful connections.
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-/[2rem] border border-white/10 bg-[#211B36] p-9 sm:p-12">
            <div className="absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-[#5A3B8C]/25 blur-3xl" />

            <div className="relative">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#5A3B8C]/40 text-[#C9C2E3]">
                <Compass size={27} />
              </div>

              <p className="mt-9 text-sm font-medium tracking-[0.2em] text-[#B6A7EB]">
                OUR VISION
              </p>

              <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl">
                A world where potential meets opportunity.
              </h2>

              <p className="mt-5 leading-8 text-[#C9C2E3]/65">
                Create a connected hiring experience where people and
                organizations can discover new possibilities and grow together.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#151126] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-[0.2em] text-[#A99AE3]">
              WHAT GUIDES US
            </p>

            <h2 className="mt-5 text-4xl font-semibold sm:text-5xl">
              Built on values that matter.
            </h2>

            <p className="mt-5 leading-8 text-[#C9C2E3]/60">
              The principles behind the experience we want to create.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.number}
                  className="rounded-3xl border border-white/10 bg-white[0.025] p-8 transition hover:-translate-y-1 hover:border-[#8B7CC7]/40"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#5A3B8C]/35 text-[#B6A7EB]">
                      <Icon size={23} />
                    </div>
                    <span className="text-sm tracking-widest text-[#A99AE3]/60">
                      {value.number}
                    </span>
                  </div>

                  <h3 className="mt-8 text-xl font-semibold">
                    {value.title}
                  </h3>

                  <p className="mt-4 leading-7 text-[#C9C2E3]/60">
                    {value.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who we serve */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-medium tracking-[0.2em] text-[#A99AE3]">
              ONE PLATFORM, TWO JOURNEYS
            </p>
            <h2 className="mt-5 text-4xl font-semibold sm:text-5xl">
              Made for both sides of opportunity.
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {audiences.map((audience) => {
              const Icon = audience.icon;

              return (
                <div
                  key={audience.title}
                  className="rounded-/[2rem] border border-white/10 bg-[#211B36] p-9 sm:p-11"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#5A3B8C]/40 text-[#C9C2E3]">
                    <Icon size={26} />
                  </div>

                  <h3 className="mt-8 text-2xl font-semibold">
                    {audience.title}
                  </h3>

                  <p className="mt-4 max-w-md leading-8 text-[#C9C2E3]/60">
                    {audience.description}
                  </p>

                  <Link
                    href={audience.link}
                    className="mt-8 inline-flex items-center gap-2 font-medium text-[#B6A7EB] transition hover:text-white"
                  >
                    {audience.linkText}
                    <ArrowUpRight size={18} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 pb-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-/[2rem] border border-[#8B7CC7]/25 bg-gradient-to-br/ from-[#2A1E4D] to-[#171127] px-8 py-16 text-center sm:px-16 sm:py-20">
          <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-[#8B7CC7]/20 blur-[100px]" />

          <div className="relative">
            <Sparkles size={32} className="mx-auto text-[#B6A7EB]" />

            <h2 className="mx-auto mt-7 max-w-3xl text-4xl font-semibold sm:text-5xl">
              Your next chapter starts with a connection.
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-8 text-[#C9C2E3]/65">
              Discover what is possible with HireLoop.
            </p>

            <Link
              href="/jobs"
              className="mt-9 inline-flex items-center gap-3 rounded-xl bg-[#8B7CC7] px-8 py-4 font-medium transition hover:-translate-y-1 hover:bg-[#9A8AD6]"
            >
              Explore HireLoop
              <ArrowUpRight size={19} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
