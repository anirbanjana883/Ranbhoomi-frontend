import { FaCode } from "react-icons/fa";
export default function SolvedProblemStats({
  cardStyle,
  headingStyle,
  stats,
  easyLen,
  circ,
  medLen,
  hardLen,
  superLen,
  totalSolved,
  calcTotal
}) {
  return <div className={cardStyle}>
              <h2 className={headingStyle}>
                <FaCode size={14} className="text-zinc-500" /> Progress
              </h2>
              
              <div className="flex items-center gap-6 mt-2">
                
                <div className="relative w-24 h-24 shrink-0">
                  <svg className="w-full h-full transform -rotate-90 " viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="#27272a" strokeWidth="6" />
                    {stats.easy > 0 && <circle cx="50" cy="50" r="42" fill="none" stroke="#10b981" strokeWidth="6" strokeDasharray={`${easyLen} ${circ}`} strokeDashoffset={0} strokeLinecap="round" />}
                    {stats.medium > 0 && <circle cx="50" cy="50" r="42" fill="none" stroke="#f59e0b" strokeWidth="6" strokeDasharray={`${medLen} ${circ}`} strokeDashoffset={-easyLen} strokeLinecap="round" />}
                    {stats.hard > 0 && <circle cx="50" cy="50" r="42" fill="none" stroke="#ef4444" strokeWidth="6" strokeDasharray={`${hardLen} ${circ}`} strokeDashoffset={-(easyLen + medLen)} strokeLinecap="round" />}
                    {stats.superHard > 0 && <circle cx="50" cy="50" r="42" fill="none" stroke="#a855f7" strokeWidth="6" strokeDasharray={`${superLen} ${circ}`} strokeDashoffset={-(easyLen + medLen + hardLen)} strokeLinecap="round" />}
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-xl font-bold text-zinc-100 leading-none">{totalSolved}</span>
                    <span className="text-xs text-zinc-500 font-bold uppercase tracking-wide mt-1">Solved</span>
                  </div>
                </div>

                
                <div className="flex-1 space-y-3.5">
                  {[{
          label: 'Easy',
          count: stats.easy,
          color: 'text-emerald-400',
          bg: 'bg-emerald-500'
        }, {
          label: 'Medium',
          count: stats.medium,
          color: 'text-amber-400',
          bg: 'bg-amber-500'
        }, {
          label: 'Hard',
          count: stats.hard,
          color: 'text-orange-400',
          bg: 'bg-orange-500'
        }, {
          label: 'Super',
          count: stats.superHard,
          color: 'text-purple-400',
          bg: 'bg-purple-500'
        }].map(lvl => <div key={lvl.label}>
                      <div className="flex justify-between items-end mb-1.5 text-xs uppercase font-bold tracking-wider">
                        <span className={lvl.color}>{lvl.label}</span>
                        <span className="text-zinc-300 font-mono">{lvl.count || 0}</span>
                      </div>
                      <div className="w-full bg-zinc-800 rounded-full h-1 overflow-hidden">
                        <div className={`${lvl.bg} h-1 rounded-full`} style={{
              width: `${Math.min((lvl.count || 0) / calcTotal * 100, 100)}%`
            }}></div>
                      </div>
                    </div>)}
                </div>
              </div>
            </div>;
}
