
const companies = [
  "NEXORA",
  "Vertex",
  "Layers",
  "CloudSync",
  "NOVA TECH",
  "HORIZON",
];

export default function TrustedCompanies() {
  return (
    <section className="bg-[#0E0B1D] px-6 py-20 sm:px-10 lg:py-24">
      <div className="mx-auto max-w-\[1400px]">

        <p className="text-center text-xs font-semibold tracking-[0.25em] text-[#8B7CC7]">
          OPPORTUNITIES FROM COMPANIES THAT MOVE THE WORLD
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-12 gap-y-9 border-y border-[#3A3A52]/70 py-10 sm:gap-x-16 lg:justify-between lg:px-8">

          {companies.map((company) => (
            <div
              key={company}
              className="cursor-default text-lg font-bold tracking-wider text-[#C9C2E3]/45 transition duration-300 hover:text-[#C9C2E3] sm:text-xl"
            >
              {company}
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
