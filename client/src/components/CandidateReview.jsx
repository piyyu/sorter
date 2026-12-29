import CandidateActions from "./CandidateActions";

export default function CandidateReview({ application, onStatusUpdated }) {
  if (!application) {
    return (
      <section className="flex min-h-[300px] items-center justify-center rounded-[16px] border border-[#ebeaf1] bg-white p-6 text-center shadow-[0_10px_30px_rgba(40,36,57,.06)] xl:h-full">
        <p className="text-[14px] font-semibold text-[#817b87]">
          No application selected. Paste one on the left to analyze.
        </p>
      </section>
    );
  }

  const pct = application.matchPercentage ?? 0;
  const gaugeDeg = Math.round((pct / 100) * 360);
  const matches = application.requirementMatches || [];
  const metCount = matches.filter((m) => m.met).length;

  return (
    <section className="flex min-h-0 flex-col rounded-[16px] border border-[#ebeaf1] bg-white shadow-[0_10px_30px_rgba(40,36,57,.06)] xl:h-full">
      <div className="flex items-center justify-between gap-3 border-b border-[#eeedf3] px-4 py-4 sm:px-6 sm:py-5">
        <div>
          <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#ef3f49]">Review</p>
          <h2 className="mt-1 text-[20px] font-bold tracking-[-0.04em] sm:text-[22px]">AI review</h2>
        </div>
        <div className="flex items-center gap-2">
          {application.isDuplicate && (
            <div className="shrink-0 rounded-[8px] bg-[#fff1e8] px-3 py-2 text-[12px] font-bold text-[#b95626] sm:px-4 sm:text-[14px]">
              Duplicate
            </div>
          )}
          <div className="shrink-0 rounded-[8px] bg-[#f1eff8] px-3 py-2 text-[12px] font-bold text-[#5d50a1]">
            {application.status}
          </div>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-4 sm:p-6">
        <div className="grid grid-cols-[88px_minmax(0,1fr)] items-center gap-3 rounded-[14px] bg-[#26232f] p-4 text-white sm:grid-cols-[104px_1fr] sm:gap-5 sm:p-5">
          <div
            className="relative flex h-[88px] w-[88px] items-center justify-center rounded-full"
            style={{ background: `conic-gradient(#ffd84d ${gaugeDeg}deg, #464152 0deg)` }}
          >
            <div className="flex h-[70px] w-[70px] items-center justify-center rounded-full bg-[#26232f]">
              <span className="text-[26px] font-bold">{pct}</span>
            </div>
          </div>
          <div>
            <p className="text-[21px] font-bold">
              {pct >= 75 ? "Strong match" : pct >= 40 ? "Partial match" : "Low match"}
            </p>
            <p className="mt-1 text-[13px] text-white/65">
              {metCount} of {matches.length} criteria met
            </p>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/15">
              <div className="h-full rounded-full bg-[#ffd84d]" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9995a2]">Name</p>
            <p className="mt-2 text-[18px] font-bold text-[#302e38]">
              {application.name || "Not extracted"}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9995a2]">Contact</p>
            <p className="mt-2 break-all text-[15px] font-semibold">
              {application.email || "Not extracted"}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9995a2]">Availability</p>
            <p className="mt-2 text-[15px] font-semibold">
              {application.availability || "Not specified"}
            </p>
          </div>
        </div>

        <div className="mt-7">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9995a2]">AI summary</p>
          <p className="mt-2 whitespace-pre-line text-[15px] leading-[1.65] text-[#56525e]">
            {application.summary || "No summary generated."}
          </p>
        </div>

        <div className="mt-7">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9995a2]">Skills</p>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {application.skills?.length > 0 ? (
              application.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-[8px] bg-[#f1eff8] px-3.5 py-2 text-[13px] font-bold text-[#5d50a1]"
                >
                  {skill}
                </span>
              ))
            ) : (
              <span className="text-[13px] text-[#817b87]">None extracted</span>
            )}
          </div>
        </div>

        <div className="mt-7 mb-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9995a2]">Links</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {application.links?.length > 0 ? (
              application.links.map((link) => {
                const href = /^https?:\/\//i.test(link) ? link : `https://${link}`;
                return (
                  <a
                    key={link}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-[#dedce7] bg-white px-3 py-1.5 text-[12px] font-bold text-[#34363d] no-underline transition hover:border-[#7357d3] hover:text-[#7357d3]"
                  >
                    {link.replace(/^https?:\/\//i, "")} ↗
                  </a>
                );
              })
            ) : (
              <span className="text-[13px] text-[#817b87]">No links extracted</span>
            )}
          </div>
        </div>

        {application.aiFailed && (
          <p className="mb-4 rounded-[8px] border border-amber-200 bg-amber-50 px-3 py-2 text-[12px] font-semibold text-amber-900">
            AI unavailable — raw application saved ({application.aiNotice || "extraction failed"})
          </p>
        )}

        <CandidateActions
          applicationId={application._id}
          currentStatus={application.status}
          onStatusUpdated={onStatusUpdated}
        />
      </div>
    </section>
  );
}