export default function ApplicationInput() {
  return (
    <section className="rounded-[10px] border border-[#24212d]/10 bg-[#fffefa] p-4 shadow-[0_8px_24px_rgba(36,33,45,.045)]">
      <div className="mb-3 flex items-center gap-3">
        <span className="flex h-6 w-6 items-center justify-center rounded-[5px] bg-[#7062a8] text-xs font-semibold text-white">
          1
        </span>
        <h2 className="text-[18px] font-semibold leading-[1.25] tracking-[-0.02em]">Paste application text</h2>
      </div>

      <textarea
        defaultValue={`Candidate: Piyush Kumar • Email: piyushkr446@gmail.com\nApplying for: Web Developer Intern role.\nSkills: React, Node.js, TypeScript, Express, Tailwind CSS, PostgreSQL, Git.\nAvailability: Available starting Jan 18, 2027 for 6 months (25–30 hours/week).\nLinks: GitHub: github.com/piyush, Portfolio: piyush.dev, LinkedIn: linkedin.com/in/piyush.`}
        className="h-[25vh] min-h-48 w-full resize-none rounded-[7px] border border-[#dedbe4] bg-[#f7f5f2] p-3.5 text-[13px] leading-[1.55] text-[#302e38] outline-none transition focus:border-[#7062a8] focus:bg-white focus:ring-3 focus:ring-[#7062a8]/10"
      />

      <button
        type="button"
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-[7px] bg-[#7062a8] px-4 py-3 text-[13px] leading-[1.35] font-semibold text-white shadow-[0_3px_10px_rgba(112,98,168,.18)] transition hover:bg-[#62549a] active:scale-[0.99]"
      >
        <span aria-hidden="true">✦</span>
        <span>Scan &amp; Save</span>
      </button>

      <p className="mt-2 text-center text-[13px] leading-[1.35] font-medium text-[#278443]">
        ✓ Saved successfully
      </p>
    </section>
  );
}