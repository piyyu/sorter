const SAMPLE_REQUIREMENTS = [
  {
    title: "React Experience",
    quote: '"built 3 React applications including Brainbucket..."',
    status: "Match",
  },
  {
    title: "Availability (3-6 Months)",
    quote: '"available for 3 to 6 months starting Jan 18..."',
    status: "Match",
  },
  {
    title: "Full-stack or Node.js",
    quote: '"Express and Node.js backend..."',
    status: "Match",
  },
  {
    title: "Git / Portfolio Links",
    quote: '"GitHub link: github.com/..."',
    status: "Missing",
  },
];

export default function ApplicationList() {
  return (
    <section className="rounded-[10px] border border-[#24212d]/10 bg-[#fffefa] p-4 shadow-[0_8px_24px_rgba(36,33,45,.045)]">
      <div className="mb-1 flex items-center gap-3">
        <span className="flex h-6 w-6 items-center justify-center rounded-[5px] bg-[#7062a8] text-xs font-semibold text-white">
          2
        </span>
        <h2 className="text-[18px] font-semibold leading-[1.25] tracking-[-0.02em]">Role requirements</h2>
      </div>
      <p className="mb-3 ml-10 text-[13px] leading-[1.35] text-[#70737c]">
        Criteria matched against this candidate
      </p>

      <div className="space-y-2">
        {SAMPLE_REQUIREMENTS.map((item) => (
          <div
            key={item.title}
            className="rounded-[6px] border border-black/[0.055] bg-[#fafafa] px-3 py-2.5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="block text-[10px] font-medium uppercase tracking-[0.08em] text-[#86868b]">
                  Requirement
                </span>
                <p className="mt-0.5 text-[14px] leading-[1.35] font-semibold text-[#303139]">
                  {item.title}
                </p>
              </div>
              <span
                className={`inline-flex shrink-0 items-center rounded-full px-2 py-1 text-[10px] font-bold ${
                  item.status === "Match"
                    ? "bg-[#eaf7ef] text-[#287349]"
                    : "bg-[#ffecee] text-[#b83a49]"
                }`}
              >
                {item.status}
              </span>
            </div>
            <p className="mt-1.5 text-[12px] leading-[1.4] italic text-[#70737c]">{item.quote}</p>
            <button
              type="button"
              aria-label={`Remove ${item.title}`}
              className="mt-1 text-[16px] font-bold leading-none text-[#9b6870] transition hover:text-[#d23f53]"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}