const STATUS_STYLES = {
  Pending: "bg-[#f3f2f8] text-[#6d6a7c]",
  "Take forward": "bg-[#e8f8ef] text-[#178a4c]",
  "Ask first": "bg-[#fff6e0] text-[#b7791f]",
  Hold: "bg-[#eef0f4] text-[#525866]",
};

export default function CandidateList({ applications, selectedId, onSelect }) {
  return (
    <section className="flex flex-col overflow-hidden rounded-[18px] border border-[#e7e5ef] bg-white p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#ef3f49]">
            Directory
          </p>
          <h2 className="text-[20px] font-bold tracking-[-0.02em]">
            All candidates ({applications.length})
          </h2>
        </div>
      </div>

      {applications.length === 0 ? (
        <p className="py-12 text-center text-[13px] text-[#777482]">
          No applications saved yet. Switch to Sorter to analyze one.
        </p>
      ) : (
        <div className="space-y-2.5 overflow-y-auto pr-1">
          {applications.map((app) => {
            const isSelected = app._id === selectedId;
            return (
              <button
                key={app._id}
                type="button"
                onClick={() => onSelect(app._id)}
                className={`flex w-full items-center justify-between rounded-[12px] border p-3.5 text-left transition-all ${
                  isSelected
                    ? "border-[#6b4eff] bg-[#f8f6ff]"
                    : "border-[#eceaf3] bg-white hover:border-[#d5d1e3]"
                }`}
              >
                <div className="min-w-0 pr-3">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-[14px] font-bold text-[#24232b]">
                      {app.name || "Unnamed Candidate"}
                    </p>
                    {app.isDuplicate && (
                      <span className="rounded-md bg-[#fff1e6] px-2 py-0.5 text-[11px] font-semibold text-[#d96b27]">
                        Duplicate
                      </span>
                    )}
                  </div>
                  <p className="truncate text-[12px] text-[#777482]">
                    {app.email || "No email extracted"}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2.5">
                  <span className="text-[13px] font-bold text-[#24232b]">
                    {app.matchPercentage ?? 0}%
                  </span>
                  <span
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                      STATUS_STYLES[app.status] || STATUS_STYLES.Pending
                    }`}
                  >
                    {app.status || "Pending"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}