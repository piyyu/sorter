const SAMPLE_SKILLS = [
  "React",
  "Tailwind CSS",
  "Node.js",
  "TypeScript",
  "PostgreSQL",
  "Git",
  "API Integration",
];

import CandidateActions from "./CandidateActions";

export default function ReviewCard() {
  return (
    <section className="rounded-[10px] border border-[#24212d]/10 bg-[#fffefa] p-4 shadow-[0_8px_24px_rgba(36,33,45,.045)]">
      <div className="mb-3 flex items-center gap-3">
        <span className="flex h-6 w-6 items-center justify-center rounded-[5px] bg-[#7062a8] text-xs font-semibold text-white">
          3
        </span>
        <h2 className="text-[18px] font-semibold leading-[1.25] tracking-[-0.02em]">AI review</h2>
      </div>

      <div className="mb-3 flex items-center gap-2 rounded-[6px] border border-amber-200 bg-amber-50 px-3.5 py-2 text-[13px] leading-[1.35] font-medium text-amber-900">
        <span aria-hidden="true">•</span>
        <span>
          Duplicate Applicant: 1 previous submission found for this email
        </span>
      </div>

      <div className="mb-3 flex items-center gap-4 rounded-[6px] bg-[#f5f5f7] p-3">
        <div
          className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full"
          style={{
            background: "conic-gradient(#7062a8 302deg, #dedee3 0deg)",
          }}
        >
          <div className="h-10 w-10 rounded-full bg-[#f5f5f7]" />
        </div>
        <div>
          <div className="text-[24px] leading-[1.15] font-semibold tracking-[-0.03em] text-[#24252b]">84% match</div>
          <p className="mt-1 text-[13px] leading-[1.35] text-[#70737c]">4 of 5 criteria met</p>
        </div>
      </div>

      <div className="space-y-2.5 text-[14px] leading-[1.45]">
        <div>
          <span className="text-[12px] leading-[1.35] font-medium text-[#70737c]">Name</span>
          <p className="mt-0.5 text-[18px] font-bold text-[#303139]">Piyush Kumar</p>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2">
          <div>
            <span className="text-[12px] leading-[1.35] font-medium text-[#70737c]">Contact</span>
            <p className="mt-0.5 text-[#424245]">piyushkr446@gmail.com</p>
          </div>

          <div>
            <span className="text-[12px] leading-[1.35] font-medium text-[#70737c]">
              Availability
            </span>
            <p className="mt-0.5 text-[#424245]">
              20-30 hrs/week, available from Jan 18, 2027
            </p>
          </div>
        </div>

        <div>
          <span className="text-[12px] leading-[1.35] font-medium text-[#70737c]">AI summary</span>
          <p className="mt-0.5 leading-relaxed text-[#424245]">
            Skilled React developer with experience in full-stack AI tools.
            Readily available for the 3-6 month internship starting Jan 18.
          </p>
        </div>

        <div>
          <span className="text-[12px] leading-[1.35] font-medium text-[#70737c]">
            Skills
          </span>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {SAMPLE_SKILLS.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-[#f5f5f7] px-2.5 py-1 text-[11px] font-medium text-[#424245]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div>
          <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#70737c]">Links</span>
          <div className="mt-2 flex flex-wrap gap-2 text-xs font-semibold">
            <a href="https://github.com/piyush" target="_blank" rel="noreferrer" className="rounded-full border border-[#d8d5df] bg-white px-3 py-1.5 text-[#34363d] transition hover:border-[#7062a8] hover:text-[#7062a8]">
              GitHub
            </a>
            <a href="https://linkedin.com/in/piyush" target="_blank" rel="noreferrer" className="rounded-full border border-[#d8d5df] bg-white px-3 py-1.5 text-[#34363d] transition hover:border-[#7062a8] hover:text-[#7062a8]">
              LinkedIn
            </a>
            <a href="https://piyush.dev" target="_blank" rel="noreferrer" className="rounded-full border border-[#d8d5df] bg-white px-3 py-1.5 text-[#34363d] transition hover:border-[#7062a8] hover:text-[#7062a8]">
              Portfolio
            </a>
          </div>
        </div>

        <p className="text-[11px] text-[#8a8791]">
          AI unavailable — raw application saved
        </p>
      </div>

      <CandidateActions />
    </section>
  );
}