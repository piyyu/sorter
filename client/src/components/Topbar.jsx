import logoUrl from "../assets/logo.png";

export default function Topbar() {
  return (
    <header className="sticky top-0 z-20 flex h-[72px] items-center gap-2 border-b border-[#e7e5ef] bg-white/95 px-3 backdrop-blur sm:gap-3 sm:px-4 xl:px-6">
      <img src={logoUrl} alt="" className="h-9 w-9 shrink-0 rounded-[10px] object-contain xl:hidden" />
      <div className="hidden xl:block">
        <p className="text-[12px] font-semibold text-[#9995a2]">Workspace</p>
        <p className="text-[14px] font-bold text-[#292631]">Candidate sorter</p>
      </div>

      <label className="relative ml-auto min-w-0 w-full max-w-[430px]">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#85828d]"
        >
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4 4" strokeLinecap="round" />
        </svg>
        <input
          type="search"
          placeholder="Search candidates"
          className="w-full rounded-[10px] border border-[#dedce7] bg-[#f8f8fb] py-2.5 pl-11 pr-3 text-[13px] outline-none transition placeholder:text-[#aaa7b2] focus:border-[#7357d3] focus:bg-white focus:ring-4 focus:ring-[#7357d3]/10"
        />
      </label>
      <button type="button" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#7357d3] text-sm font-bold text-white">
        PK
      </button>
    </header>
  );
}
