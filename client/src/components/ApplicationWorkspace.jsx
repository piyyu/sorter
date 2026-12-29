import { useState } from "react";
import axios from "axios";

const API_BASE = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/applications`;

const INITIAL_REQUIREMENTS = [
  "React experience",
  "Availability 3–6 months",
  "Node.js",
  "Portfolio links",
];

export default function ApplicationWorkspace({ selectedApplication, onCreated }) {
  const [rawText, setRawText] = useState(
    `Candidate: Aarav Sharma • aarav.sharma@example.com\nRole: Web Developer Intern\nSkills: React, Node.js, TypeScript, Express, Tailwind CSS, PostgreSQL, Git\nAvailability: Jan 18, 2027 · 25–30 hrs/week · 6 months\nLinks: github.com/aarav-dev • aarav.example.com • linkedin.com/in/aarav-sharma`
  );
  const [requirements, setRequirements] = useState(INITIAL_REQUIREMENTS);
  const [newRequirement, setNewRequirement] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  async function handleAnalyzeAndSave() {
    if (!rawText.trim() || isSaving) return;

    setIsSaving(true);
    setSaved(false);
    try {
      const res = await axios.post(API_BASE, {
        rawText,
        requirements,
      });
      onCreated?.(res.data);
      setSaved(true);
    } catch (error) {
      console.error("Error saving application:", error);
    } finally {
      setIsSaving(false);
    }
  }

  function addRequirement(event) {
    event.preventDefault();
    const requirement = newRequirement.trim();
    if (
      !requirement ||
      requirements.some((item) => item.toLowerCase() === requirement.toLowerCase())
    ) {
      return;
    }
    setRequirements((current) => [...current, requirement]);
    setNewRequirement("");
  }

  const displayedRequirements = requirements.map((title) => {
    const match = selectedApplication?.requirementMatches?.find(
      (m) => m.requirement.toLowerCase() === title.toLowerCase()
    );
    return {
      title,
      status: match ? (match.met ? "Match" : "Missing") : null,
      quote: match?.quote ? `"${match.quote}"` : "",
    };
  });

  return (
    <div className="min-h-0 space-y-4 sm:space-y-5 xl:flex xl:h-full xl:flex-col">
      <section className="flex flex-col rounded-[16px] border border-[#ebeaf1] bg-white p-4 shadow-[0_10px_30px_rgba(40,36,57,.06)] sm:p-5 xl:flex-[1.15]">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#7357d3]">Input</p>
            <h2 className="mt-1 text-[20px] font-bold tracking-[-0.04em] sm:text-[22px]">Paste application</h2>
          </div>
          {saved && (
            <span className="shrink-0 rounded-full bg-[#ecf8f0] px-2.5 py-1 text-[11px] font-bold text-[#2f8050]">
              Saved
            </span>
          )}
        </div>

        <textarea
          value={rawText}
          onChange={(event) => setRawText(event.target.value)}
          className="h-[220px] w-full resize-none rounded-[12px] border-2 border-[#eceaf3] bg-[#fafafe] p-4 text-[14px] leading-[1.65] text-[#37343f] outline-none transition focus:border-[#7357d3] focus:bg-white sm:p-5 sm:text-[15px] xl:h-full xl:min-h-[190px]"
        />

        <button
          type="button"
          onClick={handleAnalyzeAndSave}
          disabled={isSaving}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-[11px] bg-[#7357d3] px-4 py-3 text-[13px] font-bold text-white shadow-[0_8px_18px_rgba(115,87,211,.24)] transition hover:-translate-y-0.5 hover:bg-[#654bc4] disabled:opacity-60"
        >
          <span className="text-lg">✦</span>
          {isSaving ? "Analyzing & saving..." : "Analyze & save"}
        </button>
      </section>

      <section className="flex min-h-0 flex-col rounded-[16px] border border-[#ebeaf1] bg-white p-4 shadow-[0_10px_30px_rgba(40,36,57,.06)] sm:p-5 xl:flex-1">
        <div className="mb-3 flex items-end justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#ef3f49]">Match rules</p>
            <h2 className="mt-1 text-[20px] font-bold tracking-[-0.04em] sm:text-[22px]">Role requirements</h2>
          </div>
        </div>

        <form onSubmit={addRequirement} className="mb-3 flex gap-2">
          <input
            value={newRequirement}
            onChange={(event) => setNewRequirement(event.target.value)}
            placeholder="Add a required skill..."
            className="min-w-0 flex-1 rounded-[9px] border border-[#dedce7] bg-[#fafafe] px-3 py-2.5 text-[13px] font-semibold outline-none focus:border-[#7357d3] focus:ring-4 focus:ring-[#7357d3]/10"
          />
          <button
            type="submit"
            className="rounded-[9px] bg-[#7357d3] px-4 py-2.5 text-[13px] font-bold text-white transition hover:bg-[#654bc4]"
          >
            Add
          </button>
        </form>

        <div className="grid min-h-0 flex-1 content-start gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
          {displayedRequirements.map((requirement) => (
            <div key={requirement.title} className="rounded-[11px] border border-[#efedf4] bg-[#fafafe] p-3">
              <div className="flex items-start justify-between gap-3">
                <p className="text-[14px] font-bold">{requirement.title}</p>
                <div className="flex items-center gap-2">
                  {requirement.status && (
                    <span
                      className={`rounded-full px-2 py-1 text-[10px] font-bold ${
                        requirement.status === "Match"
                          ? "bg-[#eaf7ef] text-[#287349]"
                          : "bg-[#ffecee] text-[#b83a49]"
                      }`}
                    >
                      {requirement.status}
                    </span>
                  )}
                  <button
                    type="button"
                    aria-label={`Delete ${requirement.title}`}
                    onClick={() =>
                      setRequirements((current) =>
                        current.filter((item) => item !== requirement.title)
                      )
                    }
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] text-[18px] font-bold text-[#9b6870] transition hover:bg-[#ffecee] hover:text-[#d23f53]"
                  >
                    ×
                  </button>
                </div>
              </div>
              {requirement.quote && (
                <p className="mt-1.5 text-[11px] leading-[1.4] italic text-[#817b87]">
                  {requirement.quote}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}