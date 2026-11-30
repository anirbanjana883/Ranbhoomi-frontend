import { FaSearch, FaEdit, FaTrashAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
export default function TableSection({
  loading,
  problems,
  tableHeaderStyle,
  setDifficultyFilter,
  setSelectedTags,
  setSearchQuery,
  setSelectedCompany,
  tableCellStyle,
  DifficultyBadge,
  handleDelete
}) {
  return <div className="flex-1 min-h-0 bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden flex flex-col relative ">
          
          
          <div className="px-5 py-3.5 border-b border-zinc-800 bg-zinc-950/50 flex justify-between items-center shrink-0 z-10">
             <p className="text-xs font-bold text-zinc-400 uppercase tracking-wide">
               {loading ? "Updating Directory..." : `${problems.length} Problem${problems.length !== 1 ? "s" : ""} Found`}
             </p>
          </div>

          
          {loading && <div className="absolute inset-x-0 bottom-0 top-[48px] bg-zinc-950/60  flex items-center justify-center z-20">
              <div className="w-8 h-8 border-2 border-zinc-800 border-t-orange-500 rounded-full animate-spin"></div>
            </div>}

          
          <div className="flex-1 overflow-x-auto overflow-y-auto custom-scrollbar">
            <table className="w-full text-left whitespace-nowrap min-w-[800px]">
              
              <thead className="bg-zinc-950/80 border-b border-zinc-800 sticky top-0 z-10 ">
                <tr>
                  <th className={`${tableHeaderStyle} w-[40%]`}>Problem Title</th>
                  <th className={tableHeaderStyle}>Difficulty</th>
                  <th className={tableHeaderStyle}>Status</th>
                  <th className={tableHeaderStyle}>Tags</th>
                  <th className={`${tableHeaderStyle} text-center w-24`}>Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-zinc-800/50">
                {!loading && problems.length === 0 ? <tr>
                    <td colSpan="5" className="py-20 text-center">
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-zinc-950 border border-zinc-800 flex items-center justify-center">
                          <FaSearch className="text-zinc-600" size={16} />
                        </div>
                        <p className="text-zinc-300 text-sm font-semibold">No problems match your criteria.</p>
                        <button onClick={() => {
                  setDifficultyFilter("All");
                  setSelectedTags([]);
                  setSearchQuery("");
                  setSelectedCompany("All");
                }} className="text-orange-400 text-xs font-medium hover:underline">
                          Reset all filters
                        </button>
                      </div>
                    </td>
                  </tr> : problems.map(prob => <tr key={prob._id} className="hover:bg-zinc-800/40 transition-colors group">
                      
                      <td className={tableCellStyle}>
                        <div className="flex items-center gap-3">
                          <Link to={`/admin/problems/edit/${prob.slug}`} className="text-sm font-bold text-zinc-200 hover:text-orange-400 transition-colors">
                            {prob.title}
                          </Link>
                          {prob.isPremium && <span className="px-2 py-0.5 rounded border text-xs uppercase font-bold tracking-wide bg-amber-500/10 border-amber-500/20 text-amber-500">Premium</span>}
                        </div>
                        <div className="text-xs text-zinc-600 font-mono mt-1">{prob.slug}</div>
                      </td>

                      <td className={tableCellStyle}>
                        <DifficultyBadge difficulty={prob.difficulty} />
                      </td>

                      <td className={tableCellStyle}>
                        {prob.isPublished ? <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-md text-xs uppercase font-bold tracking-wide">
                            Published
                          </span> : <span className="px-2.5 py-1 bg-zinc-800 text-zinc-400 border border-zinc-700 rounded-md text-xs uppercase font-bold tracking-wide">
                            Hidden
                          </span>}
                      </td>

                      <td className={tableCellStyle}>
                        <div className="flex flex-wrap gap-1.5 max-w-[250px]">
                          {prob.tags?.slice(0, 2).map(tag => <span key={tag} className="inline-flex items-center px-2 py-0.5 rounded border text-xs font-medium bg-zinc-950 border-zinc-800 text-zinc-400 capitalize">
                              {tag.replace(/-/g, " ")}
                            </span>)}
                          {(prob.tags?.length || 0) > 2 && <span className="text-xs font-mono text-zinc-600 font-bold self-center px-1">
                              +{prob.tags.length - 2}
                            </span>}
                        </div>
                      </td>

                      <td className={`${tableCellStyle} text-center`}>
                        <div className="inline-flex gap-2">
                          <Link to={`/admin/problems/edit/${prob.slug}`} className="p-2 bg-zinc-800 text-zinc-400 border border-zinc-700 rounded-md hover:bg-zinc-700 hover:text-blue-400 transition-colors" title="Edit Problem">
                            <FaEdit size={14} />
                          </Link>
                          <button onClick={() => handleDelete(prob.slug, prob.title)} className="p-2 bg-zinc-800 text-zinc-400 border border-zinc-700 rounded-md hover:bg-zinc-700 hover:text-orange-400 transition-colors" title="Delete Problem">
                            <FaTrashAlt size={14} />
                          </button>
                        </div>
                      </td>

                    </tr>)}
              </tbody>
            </table>
          </div>
        </div>;
}
