import { useState } from "react";
import axios from "axios";

const API_BASE = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/applications`;

export default function CandidateActions({ applicationId, currentStatus, onStatusUpdated }) {
  const [isUpdating, setIsUpdating] = useState(false);

  async function handleSelectStatus(status) {
    if (!applicationId || isUpdating) return;

    setIsUpdating(true);
    try {
      const res = await axios.patch(`${API_BASE}/${applicationId}/status`, { status });
      onStatusUpdated?.(res.data);
    } catch (error) {
      console.error("Error updating status:", error);
    } finally {
      setIsUpdating(false);
    }
  }

  return (
    <div className="mt-auto border-t border-[#24212d]/10 pt-5">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">
        <button
          type="button"
          disabled={isUpdating}
          onClick={() => handleSelectStatus("Take forward")}
          className={`rounded-[9px] bg-[#22c55e] px-3 py-3 text-[13px] font-extrabold text-white shadow-[0_5px_14px_rgba(34,197,94,.24)] transition hover:-translate-y-0.5 hover:bg-[#16a34a] disabled:opacity-60 ${
            currentStatus === "Take forward" ? "ring-4 ring-[#22c55e]/35" : ""
          }`}
        >
          {currentStatus === "Take forward" ? "✓ Take forward" : "Take forward"}
        </button>

        <button
          type="button"
          disabled={isUpdating}
          onClick={() => handleSelectStatus("Ask first")}
          className={`rounded-[9px] bg-[#fbbf24] px-3 py-3 text-[13px] font-extrabold text-[#422006] shadow-[0_5px_14px_rgba(251,191,36,.26)] transition hover:-translate-y-0.5 hover:bg-[#f59e0b] disabled:opacity-60 ${
            currentStatus === "Ask first" ? "ring-4 ring-[#fbbf24]/45" : ""
          }`}
        >
          {currentStatus === "Ask first" ? "✓ Ask first" : "Ask first"}
        </button>

        <button
          type="button"
          disabled={isUpdating}
          onClick={() => handleSelectStatus("Hold")}
          className={`rounded-[9px] bg-[#64748b] px-3 py-3 text-[13px] font-extrabold text-white shadow-[0_5px_14px_rgba(100,116,139,.24)] transition hover:-translate-y-0.5 hover:bg-[#475569] disabled:opacity-60 ${
            currentStatus === "Hold" ? "ring-4 ring-[#64748b]/35" : ""
          }`}
        >
          {currentStatus === "Hold" ? "✓ Hold" : "Hold"}
        </button>
      </div>
      <p className="mt-2 text-center text-[10px] text-[#817b87]">
        Manual review required · No auto-rejection
      </p>
    </div>
  );
}