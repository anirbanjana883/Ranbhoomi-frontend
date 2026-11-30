import BrandLogo from '../../../../shared/ui/BrandLogo';
import { FaCircle, FaPlay, FaPaperPlane, FaPlus } from "react-icons/fa";
export default function Header({
  problem,
  activeTab,
  handleRunCode,
  isRunning,
  isSubmitting,
  role,
  handleSubmit,
  setIsModalOpen
}) {
  return <header className="shrink-0 flex items-center justify-between h-14 px-5 bg-zinc-950 border-b border-zinc-800 z-20 ">
        <div className="flex items-center gap-5 min-w-0 overflow-hidden"><BrandLogo compact className="hidden sm:inline-flex" />
          <div className="flex items-center gap-2 bg-brand-500/10 border border-brand-500/20 rounded-md py-1.5 px-3 shrink-0">
            <FaCircle size={8} className="text-brand-400 animate-pulse" />
            <span className="text-brand-400 font-bold text-xs tracking-wide uppercase hidden sm:inline">
              Live Session
            </span>
          </div>
          <div className="w-px h-5 bg-zinc-800 shrink-0 hidden sm:block" />
          <h1 className="text-[14px] font-bold text-zinc-100 whitespace-nowrap truncate tracking-tight">
            {problem?.title || "Waiting for problem selection..."}
          </h1>
        </div>

        
        {activeTab === "coding" && problem && <div className="flex items-center gap-3">
            <button onClick={handleRunCode} disabled={isRunning || isSubmitting} className="flex items-center gap-2 px-4 py-1.5 rounded-md font-semibold text-xs transition-colors duration-200 bg-zinc-800 text-zinc-300 border border-zinc-700 hover:bg-zinc-700 hover:text-white disabled:opacity-50">
              {isRunning ? <div className="w-3 h-3 border-2 border-zinc-400 border-t-white rounded-full animate-spin"></div> : <FaPlay size={10} className="text-emerald-500" />}
              <span>{isRunning ? "Running..." : "Run"}</span>
            </button>

            {role === "interviewer" && <button onClick={handleSubmit} disabled={isRunning || isSubmitting} className="flex items-center gap-2 px-4 py-1.5 rounded-md font-semibold text-xs transition-colors duration-200 bg-brand-500 text-zinc-950 hover:bg-brand-500  disabled:opacity-50">
                {isSubmitting ? <div className="w-3 h-3 border-2 border-brand-300 border-t-white rounded-full animate-spin"></div> : <FaPaperPlane size={10} />}
                <span>{isSubmitting ? "Judging..." : "Submit"}</span>
              </button>}
          </div>}

        
        <div className="flex items-center gap-3">
          {role === "interviewer" && <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-zinc-700 bg-zinc-800 text-zinc-300 text-xs font-bold transition-all hover:bg-zinc-700 hover:text-white">
              <FaPlus size={10} />
              <span className="hidden sm:inline">Change Problem</span>
            </button>}

          <div className="bg-zinc-900 border border-zinc-800 rounded-md py-1.5 px-3 flex items-center gap-2 hidden sm:flex">
            <span className="text-xs text-zinc-500 font-bold uppercase tracking-wide">
              Role:
            </span>
            <span className={`text-xs font-bold uppercase tracking-wider ${role === "interviewer" ? "text-brand-400" : "text-blue-500"}`}>
              {role || "Connecting..."}
            </span>
          </div>
        </div>
      </header>;
}
