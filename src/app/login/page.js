"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Eye,
  EyeOff,
  Mail,
  LockKeyhole,
  ArrowRight,
  BriefcaseBusiness,
  ShieldCheck,
  Sparkles,
  UserRound,
  Building2,
} from "lucide-react";

import Navbar from "@/components/layout/Navbar";

const roles = [
  {
    id: "job-seeker",
    label: "Job Seeker",
    icon: UserRound,
    heading: "Welcome back",
    description:
      "Sign in to discover opportunities, apply for jobs and manage your career.",
    button: "Sign In as Job Seeker",
  },
  {
    id: "employer",
    label: "Employer",
    icon: Building2,
    heading: "Welcome, Employer",
    description:
      "Sign in to publish opportunities, discover talent and manage your hiring process.",
    button: "Sign In as Employer",
  },
  {
    id: "admin",
    label: "Admin",
    icon: ShieldCheck,
    heading: "Admin Portal",
    description:
      "Sign in to access platform management and administrative tools.",
    button: "Admin Sign In",
  },
];

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState("job-seeker");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [message, setMessage] = useState("");

  const activeRole = roles.find(
    (role) => role.id === selectedRole
  );

  function handleRoleChange(roleId) {
    setSelectedRole(roleId);
    setMessage("");
  }

  function handleSubmit(e) {
    e.preventDefault();

    // Authentication will be connected through Better Auth later.
    setMessage(
      `The ${activeRole.label} login interface is ready. Authentication is not connected yet.`
    );
  }

  return (
    <main className="min-h-screen bg-[#0E0B1D] text-[#C9C2E3]">
      <Navbar />

      <section className="relative flex min-h-[calc(100vh-80px)] items-center justify-center overflow-hidden px-6 py-16">

        {/* Background decorations */}
        <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#5A3B8C]/15 blur-[120px]" />

        <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#8B7CC7]/10 blur-[120px]" />

        <div className="relative mx-auto grid w-full max-w-[1100px]/ overflow-hidden rounded-3xl border border-[#3A3A52] bg-[#211B36]/80 shadow-2xl lg:grid-cols-2">

          {/* Left Panel */}
          <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br. from-[#2A1E4D] via-[#211B36] to-[#0E0B1D] p-12 lg:flex">

            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#8B7CC7]/20" />

            <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-[#8B7CC7]/20" />

            <div className="relative">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#5A3B8C]">
                <BriefcaseBusiness size={28} className="text-white" />
              </div>

              <p className="mt-10 text-xs font-bold tracking-[0.25em] text-[#8B7CC7]">
                YOUR CAREER JOURNEY
              </p>

              <h1 className="mt-5 text-4xl font-bold leading-tight text-white xl:text-5xl">
                Find your next
                <span className="block text-[#8B7CC7]">
                  opportunity.
                </span>
              </h1>

              <p className="mt-6 max-w-sm text-sm leading-8 text-[#C9C2E3]/60">
                Whether you're building your career or growing
                your team, HireLoop helps you move forward.
              </p>
            </div>

            <div className="relative mt-16 rounded-2xl border border-[#8B7CC7]/20 bg-white/[0.04]. p-6 backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[#5A3B8C]/50 p-3">
                  <Sparkles size={22} className="text-[#C9C2E3]" />
                </div>

                <div>
                  <p className="font-bold text-white">
                    Your future starts here
                  </p>

                  <p className="mt-1 text-xs text-[#C9C2E3]/50">
                    One opportunity at a time.
                  </p>
                </div>
              </div>
            </div>

            <p className="relative mt-8 text-xs text-[#C9C2E3]/35">
              © 2026 HireLoop. All rights reserved.
            </p>
          </div>

          {/* Right Panel */}
          <div className="flex items-center justify-center p-7 sm:p-12 lg:p-14">

            <div className="w-full max-w-md">

              {/* Mobile Logo */}
              <div className="mb-8 lg:hidden">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#5A3B8C]">
                  <BriefcaseBusiness size={24} className="text-white" />
                </div>
              </div>

              <p className="text-xs font-bold tracking-[0.2em] text-[#8B7CC7]">
                WELCOME TO HIRELOOP
              </p>

              <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                {activeRole.heading}
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#C9C2E3]/55">
                {activeRole.description}
              </p>

              {/* Role Selection */}
              <div className="mt-8">
                <label className="mb-3 block text-sm font-semibold text-[#C9C2E3]">
                  Choose your account type
                </label>

                <div className="grid grid-cols-3 gap-2 rounded-2xl border border-[#3A3A52] bg-[#0E0B1D]/60 p-2">

                  {roles.map((role) => {
                    const Icon = role.icon;
                    const isActive = selectedRole === role.id;

                    return (
                      <button
                        key={role.id}
                        type="button"
                        onClick={() => handleRoleChange(role.id)}
                        aria-pressed={isActive}
                        className={`flex flex-col items-center justify-center gap-2 rounded-xl px-2 py-4 text-center transition ${
                          isActive
                            ? "bg-[#5A3B8C] text-white shadow-lg"
                            : "text-[#C9C2E3]/50 hover:bg-[#211B36] hover:text-white"
                        }`}
                      >
                        <Icon size={21} />

                        <span className="text-xs font-bold">
                          {role.label}
                        </span>
                      </button>
                    );
                  })}

                </div>
              </div>

              {/* Login Form */}
              <form onSubmit={handleSubmit} className="mt-8 space-y-6">

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-3 block text-sm font-semibold text-[#C9C2E3]"
                  >
                    Email address
                  </label>

                  <div className="flex items-center gap-3 rounded-xl border border-[#3A3A52] bg-[#0E0B1D]/70 px-4 transition focus-within:border-[#8B7CC7]">
                    <Mail size={19} className="shrink-0 text-[#8B7CC7]" />

                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      autoComplete="email"
                      required
                      className="w-full bg-transparent py-4 text-sm text-white outline-none placeholder:text-[#C9C2E3]/30"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <label
                      htmlFor="password"
                      className="text-sm font-semibold text-[#C9C2E3]"
                    >
                      Password
                    </label>

                    <Link
                      href="/forgot-password"
                      className="text-xs font-semibold text-[#8B7CC7] transition hover:text-white"
                    >
                      Forgot password?
                    </Link>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-[#3A3A52] bg-[#0E0B1D]/70 px-4 transition focus-within:border-[#8B7CC7]">
                    <LockKeyhole size={19} className="shrink-0 text-[#8B7CC7]" />

                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      required
                      className="w-full bg-transparent py-4 text-sm text-white outline-none placeholder:text-[#C9C2E3]/30"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="text-[#8B7CC7] transition hover:text-white"
                    >
                      {showPassword ? (
                        <EyeOff size={19} />
                      ) : (
                        <Eye size={19} />
                      )}
                    </button>
                  </div>
                </div>

                {/* Remember Me */}
                <label className="flex cursor-pointer items-center gap-3 text-sm text-[#C9C2E3]/60">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 accent-[#8B7CC7]"
                  />
                  Remember me
                </label>

                {/* Submit */}
                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#5A3B8C] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#8B7CC7] hover:text-[#0E0B1D]"
                >
                  {activeRole.button}

                  <ArrowRight
                    size={18}
                    className="transition group-hover:translate-x-1"
                  />
                </button>

                {message && (
                  <p
                    role="status"
                    className="rounded-xl border border-[#8B7CC7]/30 bg-[#5A3B8C]/20 p-4 text-sm leading-6 text-[#C9C2E3]"
                  >
                    {message}
                  </p>
                )}

              </form>

              {/* Registration */}
              {selectedRole !== "admin" && (
                <div className="mt-9 border-t border-[#3A3A52] pt-7 text-center">
                  <p className="text-sm text-[#C9C2E3]/50">
                    Don't have an account?{" "}
                    <Link
                      href={`/register?role=${selectedRole}`}
                      className="font-bold text-[#8B7CC7] transition hover:text-white"
                    >
                      Create account
                    </Link>
                  </p>
                </div>
              )}

              {/* Admin Security */}
              {selectedRole === "admin" && (
                <div className="mt-7 rounded-xl border border-[#8B7CC7]/20 bg-[#5A3B8C]/10 p-4">
                  <div className="flex items-center gap-2 text-[#C9C2E3]">
                    <ShieldCheck size={18} className="text-[#8B7CC7]" />

                    <span className="text-xs font-bold">
                      Restricted administrator access
                    </span>
                  </div>

                  <p className="mt-2 text-xs leading-6 text-[#C9C2E3]/50">
                    Administrator accounts are provisioned securely.
                    Public admin registration is not available.
                  </p>
                </div>
              )}

              {/* Footer */}
              <div className="mt-8 flex items-center justify-center gap-2 text-xs text-[#C9C2E3]/35">
                <ShieldCheck size={15} />
                Secure authentication will be powered by Better Auth.
              </div>

            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
