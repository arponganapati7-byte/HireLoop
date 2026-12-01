
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import { Search, ArrowLeft } from "lucide-react";

export default function JobNotFound() {
  return (
    <>
      <Navbar />

      <main className="flex min-h-[75vh] items-center justify-center bg-[#0E0B1D] px-6 text-center text-white">
        <div className="max-w-lg">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#5A3B8C]/40 text-[#B6A7EB]">
            <Search size={35} />
          </div>

          <p className="mt-8 text-sm font-semibold tracking-[0.2em] text-[#A99AE3]">
            404 · JOB NOT FOUND
          </p>

          <h1 className="mt-5 text-4xl font-semibold sm:text-5xl">
            This opportunity is unavailable.
          </h1>

          <p className="mt-5 leading-8 text-[#C9C2E3]/60">
            We couldn&apos;t find the job you&apos;re looking for. It may not exist or
            may have been removed.
          </p>

          <Link
            href="/jobs"
            className="mt-9 inline-flex items-center gap-2 rounded-xl bg-[#8B7CC7] px-7 py-4 font-medium transition hover:bg-[#9A8AD6]"
          >
            <ArrowLeft size={18} />
            Browse available jobs
          </Link>
        </div>
      </main>
    </>
  );
}



