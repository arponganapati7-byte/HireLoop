
"use client";

import { useState } from "react";
import { Bookmark } from "lucide-react";

export default function SaveJobButton({ jobId }) {
  const [saved, setSaved] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setSaved((current) => !current)}
      aria-pressed={saved}
      className={`inline-flex items-center justify-center gap-2 rounded-xl border px-6 py-3 text-sm font-medium transition ${
        saved
          ? "border-[#8B7CC7] bg-[#5A3B8C] text-white"
          : "border-white/15 bg-white\/[0.04] text-[#C9C2E3] hover:border-[#8B7CC7]"
      }`}
    >
      <Bookmark size={17} fill={saved ? "currentColor" : "none"} />
      {saved ? "Saved" : "Save Job"}
    </button>
  );
}