import { FaFireAlt, FaMedal, FaTerminal, FaCode } from "react-icons/fa";
import CalendarHeatmap from "react-calendar-heatmap";
import { Tooltip as ReactTooltip } from "react-tooltip";
import ActivityGraph from "../ActivityGraph.jsx";
import ContestRatingGraph from "../ContestRatingGraph.jsx";
export default function ProfileSummary({
  cardStyle,
  headingStyle,
  stats,
  graphData
}) {
  return <div className="lg:col-span-2 space-y-6 min-w-0">
            
            
            <div className={cardStyle}>
              <h2 className={headingStyle}>
                <FaFireAlt size={14} className="text-orange-500" /> Consistency Graph
              </h2>
              <div className="w-full overflow-x-auto pb-2 custom-scrollbar">
                <div className="min-w-[700px]">
                  <CalendarHeatmap startDate={new Date(new Date().setFullYear(new Date().getFullYear() - 1))} endDate={new Date()} values={stats.heatmap || []} classForValue={value => {
            if (!value) return "color-empty";
            return `color-scale-${Math.min(value.count, 4)}`;
          }} tooltipDataAttrs={value => ({
            "data-tooltip-id": "heatmap-tooltip",
            "data-tooltip-content": value.date ? `${value.date}: ${value.count} submissions` : "No activity"
          })} />
                  <ReactTooltip id="heatmap-tooltip" style={{
            backgroundColor: "#18181b",
            border: "1px solid #3f3f46",
            color: "#e4e4e7",
            fontSize: "11px",
            fontWeight: "bold",
            padding: "6px 12px",
            zIndex: 100,
            borderRadius: "6px"
          }} />
                </div>
              </div>
            </div>

            
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <ActivityGraph data={graphData} />
              <ContestRatingGraph data={stats.contestHistory} />
            </div>

            
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
              
              
              <div className={cardStyle}>
                <h2 className={headingStyle}>
                  <FaMedal size={14} className="text-amber-500" /> Arena History
                </h2>
                <div className="h-[300px] overflow-y-auto custom-scrollbar pr-2 space-y-2">
                  {stats.contestHistory && stats.contestHistory.length > 0 ? stats.contestHistory.map(contest => <div key={contest.contestId} className="flex justify-between items-center p-3.5 bg-zinc-950 border border-zinc-800/80 rounded-lg hover:bg-zinc-800 transition-colors group">
                        <div className="min-w-0 pr-4">
                          <div className="font-bold text-sm text-zinc-200 truncate group-hover:text-zinc-100">{contest.title}</div>
                          <div className="text-xs text-zinc-500 font-mono mt-1 uppercase tracking-wide">
                            {new Date(contest.date).toLocaleDateString()}
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="text-zinc-100 font-semibold text-lg">#{contest.rank}</div>
                          <div className="text-xs text-zinc-500 font-bold uppercase tracking-wide mt-0.5">
                            Score <span className="text-amber-500">{contest.score}</span>
                          </div>
                        </div>
                      </div>) : <div className="h-full flex flex-col items-center justify-center text-zinc-600 border border-dashed border-zinc-800 rounded-lg bg-zinc-950/50">
                      <FaMedal size={24} className="mb-3 opacity-50" />
                      <p className="text-xs font-bold uppercase tracking-wide">No history</p>
                    </div>}
                </div>
              </div>

              
              <div className={cardStyle}>
                <h2 className={headingStyle}>
                  <FaTerminal size={14} className="text-zinc-500" /> Recent Submissions
                </h2>
                <div className="h-[300px] overflow-y-auto custom-scrollbar pr-2 space-y-2">
                  {stats.recent.map((sub, idx) => <div key={idx} className="flex justify-between items-center p-3.5 bg-zinc-950 border border-zinc-800/80 rounded-lg hover:bg-zinc-800 transition-colors group">
                      <div className="min-w-0 pr-4">
                        <div className="font-bold text-sm text-zinc-200 truncate group-hover:text-zinc-100">
                          {sub.title}
                        </div>
                        <div className="text-xs text-zinc-500 font-mono mt-1 uppercase tracking-wide flex items-center gap-1.5">
                          {new Date(sub.date).toLocaleDateString()} 
                          <span className="w-1 h-1 rounded-full bg-zinc-700"></span> 
                          <span className="text-zinc-400 font-semibold">{sub.language}</span>
                        </div>
                      </div>
                      <span className={`shrink-0 text-xs px-2.5 py-1 rounded font-semibold uppercase tracking-wide border ${sub.status === "Accepted" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" : "bg-orange-500/10 text-orange-400 border-orange-500/30"}`}>
                        {sub.status === "Accepted" ? "AC" : "WA"}
                      </span>
                    </div>)}
                  {stats.recent.length === 0 && <div className="h-full flex flex-col items-center justify-center text-zinc-600 border border-dashed border-zinc-800 rounded-lg bg-zinc-950/50">
                      <FaCode size={24} className="mb-3 opacity-50" />
                      <p className="text-xs font-bold uppercase tracking-wide">No battles fought</p>
                    </div>}
                </div>
              </div>

            </div>
          </div>;
}
