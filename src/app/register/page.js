
"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { authClient } from "@/lib/auth-client";

import {
  UserRound,
  Building2,
  Eye,
  EyeOff,
  ArrowRight,
  BriefcaseBusiness,
  ShieldCheck,
  CheckCircle2,
  Loader2,
} from "lucide-react";

import Navbar from "@/components/layout/Navbar";

function RegisterForm() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const requestedRole = searchParams.get("role");

  const initialRole =
    requestedRole === "employer" ? "employer" : "job-seeker";

  const [role, setRole] = useState(initialRole);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    password: "",
    confirmPassword: "",
  });

  const isEmployer = role === "employer";

  const inputStyle =
    "w-full rounded-xl border border-white/10 bg-[#171329] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-[#77718F] focus:border-[#8B7CC7]";

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleRoleChange = (newRole) => {
    setRole(newRole);
    setMessage("");
  };

  // REAL BETTER AUTH REGISTRATION
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (loading) return;

    if (formData.password.length < 8) {
      setMessage("Password must be at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    if (isEmployer) {
      setMessage(
        "Employer registration is coming soon. Company verification will be required before an employer account is activated."
      );
      return;
    }

    try {
      setLoading(true);

      const { data, error } = await authClient.signUp.email({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
      });

      if (error) {
        setMessage(
          error.message || "Registration failed. Please try again."
        );
        return;
      }

      if (data) {
        setMessage("Account created successfully! Redirecting...");

        router.push("/");
        router.refresh();
      }
    } catch (error) {
      console.error("Registration error:", error);

      setMessage(
        "Something went wrong. Please check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#0E0B1D] px-5 pb-20 pt-32 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">

          {/* LEFT INFORMATION SECTION */}

          <section className="hidden lg:block">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#8B7CC7]/30 bg-[#2A1E4D]/40 px-4 py-2 text-sm text-[#C9C2E3]">
              <BriefcaseBusiness size={16} />
              Start your journey with HireLoop
            </div>

            <h1 className="max-w-xl text-5xl font-bold leading-tight">
              Your next chapter
              <span className="block text-[#A995E8]">
                starts here.
              </span>
            </h1>

            <p className="mt-6 max-w-lg leading-8 text-[#A9A3BD]">
              Create your account and discover opportunities,
              connect with talented people, and build your future
              with HireLoop.
            </p>

            <div className="mt-10 space-y-5">
              {[
                "Discover opportunities that match your goals",
                "Build your professional profile",
                "Connect with companies and talented people",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2
                    className="text-[#A995E8]"
                    size={20}
                  />
                  <span className="text-sm text-[#C9C2E3]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-14 rounded-2xl border border-white/10 bg-gradient-to-br. from-[#2A1E4D] to-[#171329] p-7">
              <p className="text-lg font-semibold">
                One platform. New possibilities.
              </p>

              <p className="mt-2 text-sm leading-6 text-[#B9B1D0]">
                Whether you&apos;re looking for your next job or
          
                searching for the right talent, HireLoop brings
                opportunities together.
              </p>
            </div>
          </section>

          {/* REGISTRATION FORM */}

          <section className="mx-auto w-full max-w-md">
            <div className="mb-8 text-center lg:text-left">
              <p className="mb-3 text-sm font-medium text-[#A995E8]">
                CREATE YOUR ACCOUNT
              </p>

              <h2 className="text-3xl font-bold">
                Join HireLoop
              </h2>

              <p className="mt-2 text-sm text-[#A9A3BD]">
                Choose your account type to get started.
              </p>
            </div>

            {/* ROLE SELECTOR */}

            <div className="mb-7 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleRoleChange("job-seeker")}
                className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-medium transition ${
                  role === "job-seeker"
                    ? "border-[#8B7CC7] bg-[#2A1E4D] text-white"
                    : "border-white/10 bg-[#171329] text-[#A9A3BD] hover:border-[#8B7CC7]/50"
                }`}
              >
                <UserRound size={18} />
                Job Seeker
              </button>

              <button
                type="button"
                onClick={() => handleRoleChange("employer")}
                className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-medium transition ${
                  role === "employer"
                    ? "border-[#8B7CC7] bg-[#2A1E4D] text-white"
                    : "border-white/10 bg-[#171329] text-[#A9A3BD] hover:border-[#8B7CC7]/50"
                }`}
              >
                <Building2 size={18} />
                Employer
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-2xl border border-white/10 bg-[#171329]/80 p-6 shadow-2xl sm:p-8"
            >
              {/* NAME */}

              <div>
                <label className="mb-2 block text-sm text-[#C9C2E3]">
                  {isEmployer ? "Contact Person Name" : "Full Name"}
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className={inputStyle}
                  autoComplete="name"
                  required
                />
              </div>

              {/* COMPANY */}

              {isEmployer && (
                <div>
                  <label className="mb-2 block text-sm text-[#C9C2E3]">
                    Company Name
                  </label>

                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Enter your company name"
                    className={inputStyle}
                    autoComplete="organization"
                    required
                  />
                </div>
              )}

              {/* EMAIL */}

              <div>
                <label className="mb-2 block text-sm text-[#C9C2E3]">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={inputStyle}
                  autoComplete="email"
                  required
                />
              </div>

              {/* PASSWORD */}

              <div>
                <label className="mb-2 block text-sm text-[#C9C2E3]">
                  Password
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="At least 8 characters"
                    className={`${inputStyle} pr-12`}
                    autoComplete="new-password"
                    minLength={8}
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A9A3BD]"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {/* CONFIRM PASSWORD */}

              <div>
                <label className="mb-2 block text-sm text-[#C9C2E3]">
                  Confirm Password
                </label>

                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Enter your password again"
                    className={`${inputStyle} pr-12`}
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A9A3BD]"
                    aria-label={
                      showConfirmPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {/* MESSAGE */}

              {message && (
                <p
                  role="status"
                  aria-live="polite"
                  className="rounded-xl border border-[#8B7CC7]/30 bg-[#2A1E4D]/50 p-3 text-sm text-[#C9C2E3]"
                >
                  {message}
                </p>
              )}

              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r. from-[#5A3B8C] to-[#8B7CC7] py-4 font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Creating Account...
                  </>
                ) : (
                  <>
                    Create {isEmployer ? "Employer" : "Job Seeker"} Account
                    <ArrowRight size={18} />
                  </>
                )}
              </button>

              <p className="text-center text-xs leading-5 text [#827B9A]">
                By creating an account, you agree to HireLoop&apos;s
                Terms of Service and Privacy Policy.
              </p>
            </form>

            {/* LOGIN LINK */}

            <p className="mt-7 text-center text-sm text-[#A9A3BD]">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-[#B9A5F0] hover:text-white"
              >
                Sign in
              </Link>
            </p>

            {/* SECURITY NOTE */}

            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#827B9A]">
              <ShieldCheck size={15} />
              Your account will be protected by Better Auth
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#0E0B1D] text-white" />
      }
    >
      <RegisterForm />
    </Suspense>
  );
}


