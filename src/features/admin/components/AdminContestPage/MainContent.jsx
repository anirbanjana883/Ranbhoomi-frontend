import { Link } from "react-router-dom";
import { FaPlus, FaSyncAlt, FaTrophy, FaEdit, FaTrashAlt } from "react-icons/fa";
export default function MainContent({
  SECTIONS,
  contests,
  fmtDate,
  handleCalculate,
  calculatingSlug,
  handleDelete
}) {
  return <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 pb-20 space-y-8">

        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
          <div>
            <h2 className="text-xl font-bold text-zinc-100">Arenas</h2>
            <p className="text-sm text-zinc-500 mt-0.5">
              Create, edit, and orchestrate official coding arenas.
            </p>
          </div>
          
          <Link to="/admin/contests/create" className="sm:hidden flex items-center justify-center gap-2 px-4 py-2.5 bg-orange-500 hover:bg-orange-500 text-zinc-950 text-sm font-semibold rounded-xl transition-colors">
            <FaPlus size={11} /> Create Contest
          </Link>
        </div>

        
        {SECTIONS.map(({
      key,
      label,
      rankable,
      emptyText,
      badge,
      icon
    }) => {
      const data = contests[key] || [];
      return <section key={key}>

              
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  {icon}
                  <h3 className="text-base font-bold text-zinc-200">{label}</h3>
                  {badge}
                  <span className="font-mono text-xs text-zinc-600">({data.length})</span>
                </div>
              </div>

              
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
                {data.length === 0 ? <div className="px-6 py-10 text-center">
                    <p className="text-sm text-zinc-600 font-medium">{emptyText}</p>
                  </div> : <div className="overflow-x-auto">
                    <table className="w-full text-left whitespace-nowrap min-w-[620px]">
                      <thead>
                        <tr className="border-b border-zinc-800 bg-zinc-950/60">
                          <th className="px-5 py-3 text-xs uppercase tracking-wide font-bold text-zinc-600">Title</th>
                          <th className="px-5 py-3 text-xs uppercase tracking-wide font-bold text-zinc-600">Start</th>
                          <th className="px-5 py-3 text-xs uppercase tracking-wide font-bold text-zinc-600">End</th>
                          <th className="px-5 py-3 text-xs uppercase tracking-wide font-bold text-zinc-600 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-800/40">
                        {data.map(contest => <tr key={contest._id} className="hover:bg-zinc-800/30 transition-colors group">
                            
                            <td className="px-5 py-3.5">
                              <Link to={`/admin/contests/edit/${contest.slug}`} className="text-sm font-semibold text-zinc-200 hover:text-orange-400 transition-colors">
                                {contest.title}
                              </Link>
                              <p className="text-xs text-zinc-600 font-mono mt-0.5">{contest.slug}</p>
                            </td>

                            
                            <td className="px-5 py-3.5">
                              <span className="text-sm text-zinc-400">{fmtDate(contest.startTime)}</span>
                            </td>

                            
                            <td className="px-5 py-3.5">
                              <span className="text-sm text-zinc-400">{fmtDate(contest.endTime)}</span>
                            </td>

                            
                            <td className="px-5 py-3.5">
                              <div className="flex items-center justify-end gap-1.5">

                                {rankable && <button onClick={() => handleCalculate(contest.slug, contest.title)} disabled={calculatingSlug === contest.slug} title="Calculate Rankings" className="w-8 h-8 flex items-center justify-center rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-400 hover:text-amber-400 hover:border-amber-500/40 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
                                    {calculatingSlug === contest.slug ? <FaSyncAlt size={12} className="animate-spin text-amber-400" /> : <FaTrophy size={12} />}
                                  </button>}

                                <Link to={`/admin/contests/edit/${contest.slug}`} title="Edit Contest" className="w-8 h-8 flex items-center justify-center rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-400 hover:text-blue-400 hover:border-blue-500/40 transition-colors">
                                  <FaEdit size={12} />
                                </Link>

                                <button onClick={() => handleDelete(contest.slug, contest.title)} title="Delete Contest" className="w-8 h-8 flex items-center justify-center rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-400 hover:text-orange-400 hover:border-orange-500/40 transition-colors">
                                  <FaTrashAlt size={12} />
                                </button>
                              </div>
                            </td>
                          </tr>)}
                      </tbody>
                    </table>
                  </div>}
              </div>
            </section>;
    })}
      </main>;
}
