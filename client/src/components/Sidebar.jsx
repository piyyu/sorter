import logoUrl from "../assets/logo.png";

const NAV_ITEMS = [
  { id: "sorter", label: "Sorter", icon: "⌁" },
  { id: "candidates", label: "Candidates", icon: "◫" },
];

export default function Sidebar({ numberOfProcessed, activeTab, onSelectTab }) {
  return (
    <aside className="hidden xl:flex xl:fixed xl:inset-y-0 xl:left-0 xl:w-[228px] xl:flex-col xl:border-r xl:border-[#e7e5ef] xl:bg-white">
      <div className="flex h-[72px] items-center gap-3 border-b border-[#eeedf3] px-5">
        <img src={logoUrl} alt="" className="h-9 w-9 rounded-[10px] object-contain" />
        <div>
          <p className="text-[15px] font-bold tracking-[-0.03em]">Application</p>
          <p className="text-[15px] font-bold tracking-[-0.03em]">Sorter</p>
        </div>
      </div>

      <nav className="space-y-1 px-3 py-5">
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`flex w-full items-center gap-3 rounded-[10px] px-3 py-2.5 text-left text-[13px] font-semibold transition-colors ${
                isActive
                  ? "bg-[#fff0f1] text-[#ef3f49]"
                  : "text-[#777482] hover:bg-[#f7f7fa]"
              }`}
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-[8px] border border-current/10 text-lg">
                {item.icon}
              </span>
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto m-3 rounded-[12px] bg-[#26232f] p-4 text-white">
        <p className="text-[12px] font-semibold">{numberOfProcessed} processed</p>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/20">
          <div className="h-full w-[75%] rounded-full bg-[#ffd84d]" />
        </div>
        <p className="mt-2 text-[10px] text-white/65">This week</p>
      </div>
    </aside>
  );
}