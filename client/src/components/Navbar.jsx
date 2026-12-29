import logoUrl from "../assets/logo.png";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-[#1f1d2b]/8 bg-[#fbfaf8]/95 backdrop-blur-xl">
      <div className="flex w-full items-center gap-5 px-5 py-3 lg:px-7">
        <div className="flex min-w-fit items-center gap-3">
          <img
            src={logoUrl}
            alt=""
            className="h-10 w-10 rounded-[8px] object-contain"
          />
          <div>
            <h1 className="text-[17px] font-semibold leading-tight text-[#24212d]">
              Application Sorter
            </h1>
            <p className="mt-0.5 text-[11px] text-[#77737f]">
              Candidate assessment
            </p>
          </div>
        </div>

        <div className="ml-auto hidden w-full max-w-sm md:block">
          <input
            type="search"
            placeholder="Search applications..."
            className="w-full rounded-[7px] border border-[#dedbe4] bg-[#f4f2ef] px-3.5 py-2 text-[13px] text-[#24212d] outline-none transition placeholder:text-[#96919e] focus:border-[#7062a8] focus:bg-white focus:ring-3 focus:ring-[#7062a8]/10"
          />
        </div>

        <div className="hidden items-center gap-2 rounded-[7px] border border-[#e4e1e8] bg-white px-3 py-2 text-[12px] text-[#65616d] sm:flex">
          <span className="font-semibold text-[#24212d]">24</span>
          candidates
        </div>
      </div>
    </header>
  );
}
