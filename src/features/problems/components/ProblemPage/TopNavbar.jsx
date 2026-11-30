import BrandLogo from '../../../../shared/ui/BrandLogo';
import { FaArrowLeft, FaPlay, FaPaperPlane, FaRobot } from "react-icons/fa";
import { IoIosLock } from "react-icons/io";
export default function TopNavbar({
  navigate,
  problem,
  handleRun,
  isRunning,
  isSubmitting,
  runBtnStyle,
  runStatusText,
  handleSubmit,
  submitBtnStyle,
  setShowAI,
  showAI
}) {
  return <header className="shrink-0 flex items-center justify-between h-14 px-5 bg-zinc-950 border-b border-zinc-800 z-20 ">
        
        <div className="flex items-center gap-5 min-w-0 overflow-hidden"><BrandLogo compact className="hidden sm:inline-flex" />
          <button onClick={() => navigate("/practice")} className="group flex items-center gap-2 text-zinc-400 font-semibold text-xs tracking-wider 
                       bg-zinc-900 border border-zinc-800 rounded-md py-1.5 px-3 
                       transition-colors hover:border-zinc-700 hover:bg-zinc-800 hover:text-zinc-200">
            <FaArrowLeft size={10} className="group-hover:-translate-x-0.5 transition-transform" />
            <span className="uppercase">List</span>
          </button>

          <div className="flex items-center gap-3 overflow-hidden">
            <h1 className="text-[15px] font-bold text-zinc-100 whitespace-nowrap truncate tracking-tight">
              {problem.title}
            </h1>
            {problem.isPremium && <div className="bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded-md flex items-center ">
                <IoIosLock className="text-amber-500 text-sm" />
              </div>}
          </div>
        </div>

        
        <div className="flex items-center gap-3">
          <button onClick={handleRun} disabled={isRunning || isSubmitting} className={runBtnStyle}>
            {isRunning ? <div className="w-3 h-3 border-2 border-zinc-400 border-t-white rounded-full animate-spin"></div> : <FaPlay size={10} className="text-emerald-500" />}
            <span>{isRunning ? runStatusText || "Running" : "Run"}</span>
          </button>

          <button onClick={handleSubmit} disabled={isRunning || isSubmitting} className={submitBtnStyle}>
            {isSubmitting ? <div className="w-3 h-3 border-2 border-brand-200 border-t-white rounded-full animate-spin"></div> : <FaPaperPlane size={10} />}
            <span>{isSubmitting ? "Judging..." : "Submit"}</span>
          </button>
        </div>

        
        <div className="flex items-center gap-3">
          <button onClick={() => setShowAI(!showAI)} title="Ask AI" className={`flex items-center gap-2 px-3 py-1.5 rounded-md border text-xs font-bold transition-all ${showAI ? "border-brand-500/50 bg-brand-500/10 text-brand-400" : "border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800"}`}>
            <FaRobot size={14} /> AI Tutor
          </button>
        </div>
      </header>;
}
