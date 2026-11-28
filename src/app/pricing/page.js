
"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Sparkles,
  Zap,
  Building2,
  CircleHelp,
} from "lucide-react";

const plans = [
  {
    name: "Starter",
    description: "Everything you need to begin your journey.",
    monthly: 0,
    yearly: 0,
    icon: Zap,
    features: [
      "Browse job opportunities",
      "Create a job seeker profile",
      "Apply for available jobs",
      "Track your applications",
      "Basic profile visibility",
    ],
    unavailable: [
      "Advanced application insights",
      "Priority profile visibility",
    ],
    button: "Get started for free",
    href: "/register?plan=starter",
    popular: false,
  },
  {
    name: "Pro",
    description: "More visibility and tools for ambitious professionals.",
    monthly: 12,
    yearly: 9,
    icon: Sparkles,
    features: [
      "Everything in Starter",
      "Advanced application insights",
      "Priority profile visibility",
      "Enhanced career dashboard",
      "Personalized job recommendations",
      "Priority support",
    ],
    unavailable: [],
    button: "Choose Pro",
    href: "/register?plan=pro",
    popular: true,
  },
  {
    name: "Business",
    description: "Powerful hiring tools for growing organizations.",
    monthly: 39,
    yearly: 29,
    icon: Building2,
    features: [
      "Create a company profile",
      "Publish job opportunities",
      "Manage job applications",
      "Access candidate profiles",
      "Organize hiring workflows",
      "Employer dashboard",
      "Priority support",
    ],
    unavailable: [],
    button: "Start hiring",
    href: "/register?role=employer&plan=business",
    popular: false,
  },
];

const faqs = [
  {
    question: "Can I start with a free account?",
    answer:
      "Yes. The Starter plan is designed to help job seekers explore HireLoop and begin their job search.",
  },
  {
    question: "Can I change my plan later?",
    answer:
      "The planned subscription system will allow users to upgrade or change their plans as their needs evolve.",
  },
  {
    question: "Are these real subscription prices?",
    answer:
      "No. These are demonstration prices for the current HireLoop prototype. Final pricing will be decided before launch.",
  },
  {
    question: "How can employers get started?",
    answer:
      "Employers can create an account and set up their company profile to begin exploring the hiring experience.",
  },
];

export default function PricingPage() {
  const [billing, setBilling] = useState("monthly");
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <Navbar />

      <main className="min-h-screen overflow-hidden bg-[#0E0B1D] text-white">
        {/* Hero */}
        <section className="relative px-6 pb-16 pt-24 sm:pt-32">
          <div className="absolute left-1/2 top-0 h-\[450px] w-\[700px] -translate-x-1/2 rounded-full bg-[#5A3B8C]/20 blur-[150px]" />

          <div className="relative mx-auto max-w-4xl text-center">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#8B7CC7]/30 bg-[#2A1E4D]/40 px-4 py-2 text-sm text-[#C9C2E3]">
              <Sparkles size={15} />
              SIMPLE AND TRANSPARENT
            </div>

            <h1 className="mt-9 text-5xl font-semibold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              The right plan for your{" "}
              <span className="text-[#A99AE3]">next chapter.</span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-[#C9C2E3]/65">
              Whether you're building your career or building a team,
              discover a plan that moves you forward.
            </p>

            {/* Billing switch */}
            <div className="mt-10 inline-flex items-center gap-1 rounded-2xl border border-white/10 bg-[#211B36] p-1.5">
              <button
                onClick={() => setBilling("monthly")}
                className={`rounded-xl px-5 py-3 text-sm font-medium transition ${
                  billing === "monthly"
                    ? "bg-[#8B7CC7] text-white shadow-lg"
                    : "text-[#C9C2E3]/60 hover:text-white"
                }`}
              >
                Monthly
              </button>

              <button
                onClick={() => setBilling("yearly")}
                className={`flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition ${
                  billing === "yearly"
                    ? "bg-[#8B7CC7] text-white shadow-lg"
                    : "text-[#C9C2E3]/60 hover:text-white"
                }`}
              >
                Yearly
                <span className="rounded-full bg-[#B6A7EB]/20 px-2 py-0.5 text-[10px] text-[#D8D0F5]">
                  SAVE 25%
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Pricing cards */}
        <section className="px-6 pb-28">
          <div className="mx-auto grid max-w-7xl items-stretch gap-6 lg:grid-cols-3">
            {plans.map((plan) => {
              const Icon = plan.icon;
              const price =
                billing === "monthly" ? plan.monthly : plan.yearly;

              return (
                <article
                  key={plan.name}
                  className={`relative flex flex-col rounded-.[2rem] border p-8 transition duration-300 hover:-translate-y-2 ${
                    plan.popular
                      ? "border-[#A99AE3]/70 bg-gradient-to-b. from-[#35275A] to-[#1A142B] shadow-[0_20px_80px_rgba(90,59,140,0.18)]"
                      : "border-white/10 bg-[#211B36]"
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#8B7CC7] px-5 py-2 text-xs font-semibold tracking-wide text-white">
                      MOST POPULAR
                    </div>
                  )}

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#8B7CC7]/20 text-[#C9C2E3]">
                    <Icon size={23} />
                  </div>

                  <h2 className="mt-7 text-2xl font-semibold">
                    {plan.name}
                  </h2>

                  <p className="mt-3 min-h-12 text-sm leading-6 text-[#C9C2E3]/55">
                    {plan.description}
                  </p>

                  <div className="mt-8 flex items-baseline gap-2">
                    <span className="text-5xl font-semibold tracking-tight">
                      ${price}
                    </span>
                    <span className="text-sm text-[#C9C2E3]/50">
                      / month
                    </span>
                  </div>

                  <p className="mt-2 text-xs text-[#C9C2E3]/40">
                    {price === 0
                      ? "Free forever"
                      : billing === "yearly"
                        ? "Billed annually · Demo price"
                        : "Billed monthly · Demo price"}
                  </p>

                  <Link
                    href={plan.href}
                    className={`mt-8 flex items-center justify-center gap-2 rounded-xl px-5 py-4 text-sm font-semibold transition hover:-translate-y-0.5 ${
                      plan.popular
                        ? "bg-[#8B7CC7] text-white hover:bg-[#9A8AD6]"
                        : "border border-white/15 bg-white\/[0.04] text-white hover:border-[#8B7CC7] hover:bg-[#8B7CC7]/10"
                    }`}
                  >
                    {plan.button}
                    <ArrowUpRight size={17} />
                  </Link>

                  <div className="my-8 border-t border-white/10" />

                  <p className="mb-5 text-sm font-medium text-[#C9C2E3]/80">
                    What's included
                  </p>

                  <ul className="space-y-4">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-[#C9C2E3]/70"
                      >
                        <Check
                          size={17}
                          className="mt-0.5 shrink-0 text-[#A99AE3]"
                        />
                        {feature}
                      </li>
                    ))}

                    {plan.unavailable.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-[#C9C2E3]/30"
                      >
                        <span className="mt-0.5 w-[17px]\ text-center">—</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-6 text-[#C9C2E3]/40">
            All prices and plan features are illustrative prototype content.
            Subscription checkout and billing are not active yet.
          </p>
        </section>

        {/* Comparison banner */}
        <section className="border-y border-white/5 bg-[#151126] px-6 py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="text-sm font-medium tracking-[0.2em] text-[#A99AE3]">
                ONE PLATFORM
              </p>

              <h2 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">
                Built for every side of the hiring journey.
              </h2>

              <p className="mt-6 max-w-xl leading-8 text-[#C9C2E3]/60">
                HireLoop brings job seekers and employers into one connected
                experience, making it easier to discover opportunities and
                manage the hiring process.
              </p>

              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-2 font-medium text-[#B6A7EB] transition hover:text-white"
              >
                Learn about HireLoop
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-[#211B36] p-7">
                <Zap size={25} className="text-[#B6A7EB]" />
                <h3 className="mt-6 text-xl font-semibold">For job seekers</h3>
                <p className="mt-3 text-sm leading-7 text-[#C9C2E3]/55">
                  Discover opportunities and organize your career journey.
                </p>
                <Link
                  href="/jobs"
                  className="mt-6 inline-flex items-center gap-2 text-sm text-[#B6A7EB]"
                >
                  Find jobs <ArrowUpRight size={16} />
                </Link>
              </div>

              <div className="rounded-3xl border border-white/10 bg-[#211B36] p-7">
                <Building2 size={25} className="text-[#B6A7EB]" />
                <h3 className="mt-6 text-xl font-semibold">For employers</h3>
                <p className="mt-3 text-sm leading-7 text-[#C9C2E3]/55">
                  Organize hiring and connect with promising candidates.
                </p>
                <Link
                  href="/employers"
                  className="mt-6 inline-flex items-center gap-2 text-sm text-[#B6A7EB]"
                >
                  Explore hiring <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-6 py-24">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <CircleHelp
                size={30}
                className="mx-auto text-[#A99AE3]"
              />
              <p className="mt-5 text-sm font-medium tracking-[0.2em] text-[#A99AE3]">
                HAVE QUESTIONS?
              </p>
              <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">
                Frequently asked questions.
              </h2>
            </div>

            <div className="mt-14 space-y-3">
              {faqs.map((faq, index) => (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#211B36]"
                >
                  <button
                    onClick={() =>
                      setOpenFaq(openFaq === index ? -1 : index)
                    }
                    className="flex w-full items-center justify-between gap-5 px-6 py-6 text-left"
                  >
                    <span className="font-medium">{faq.question}</span>
                    <span className="text-xl text-[#A99AE3]">
                      {openFaq === index ? "−" : "+"}
                    </span>
                  </button>

                  {openFaq === index && (
                    <div className="border-t border-white/5 px-6 py-5 text-sm leading-7 text-[#C9C2E3]/60">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="px-6 pb-24">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-\[2rem] border border-[#8B7CC7]/25 bg-gradient-to-br. from-[#2A1E4D] to-[#171127] px-8 py-16 text-center sm:px-16 sm:py-20">
            <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-[#8B7CC7]/20 blur-[100px]" />

            <div className="relative">
              <Sparkles size={32} className="mx-auto text-[#B6A7EB]" />

              <h2 className="mx-auto mt-7 max-w-3xl text-4xl font-semibold sm:text-5xl">
                Ready to make your next move?
              </h2>

              <p className="mx-auto mt-5 max-w-xl leading-8 text-[#C9C2E3]/65">
                Start exploring opportunities and possibilities with HireLoop.
              </p>

              <Link
                href="/register"
                className="mt-9 inline-flex items-center gap-3 rounded-xl bg-[#8B7CC7] px-8 py-4 font-medium transition hover:-translate-y-1 hover:bg-[#9A8AD6]"
              >
                Get started
                <ArrowUpRight size={19} />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
