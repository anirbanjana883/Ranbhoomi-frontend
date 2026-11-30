import { FaCalendarAlt, FaClock, FaUserSecret, FaCopy, FaEdit, FaLock, FaChevronRight, FaCheckCircle, FaFire, FaCircle, FaTrophy, FaEyeSlash } from "react-icons/fa";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
export default function ScrollableContentArea({
  contest,
  InfoTile,
  fmtDate,
  startTime,
  endTime,
  isHost,
  isPrivateContest,
  contestStatus,
  navigate,
  onRegisterClick,
  isRegistering,
  needsBlurOverlay,
  hideDetailsForHype,
  DifficultyBadge
}) {
  return <main className="flex-1 min-h-0 overflow-y-auto custom-scrollbar p-4 sm:p-6 lg:p-8">
        <div className="max-w-4xl mx-auto space-y-6">

          
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 ">
            <p className="text-sm text-zinc-400 leading-relaxed mb-6 whitespace-pre-wrap">{contest.description}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <InfoTile icon={<FaCalendarAlt size={14} />} label="Starts At" value={fmtDate(startTime)} />
              <InfoTile icon={<FaClock size={14} />} label="Ends At" value={fmtDate(endTime)} />
            </div>

            
            {isHost && isPrivateContest && <div className="mb-6 bg-zinc-950 border border-zinc-800 rounded-lg p-5">
                <p className="text-xs uppercase tracking-wide font-bold text-zinc-500 flex items-center gap-2 mb-4">
                  <FaUserSecret size={12} /> Host Controls
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex-1 flex items-center justify-between bg-zinc-900 border border-zinc-800 px-4 py-2.5 rounded-md">
                    <span className="text-xs uppercase tracking-wide font-bold text-zinc-500">Invite Code</span>
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-zinc-100 font-semibold tracking-wide text-sm">{contest.inviteCode}</span>
                      <button onClick={() => {
                  navigator.clipboard.writeText(contest.inviteCode);
                  toast.success('Copied!');
                }} className="text-zinc-500 hover:text-zinc-300 transition-colors" title="Copy Code"><FaCopy size={14} /></button>
                    </div>
                  </div>
                  {contestStatus === 'upcoming' ? <button onClick={() => navigate(`/contest/edit-private/${contest.slug}`)} className="sm:w-auto w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-zinc-800 border border-zinc-700 text-zinc-200 hover:bg-zinc-700 hover:text-white font-medium rounded-md transition-colors text-xs ">
                      <FaEdit size={12} /> Edit Settings
                    </button> : <div className="sm:w-auto w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-zinc-900 border border-zinc-800 text-zinc-600 rounded-md text-xs font-medium">
                      <FaLock size={10} /> Updates Locked
                    </div>}
                </div>
              </div>}

            
            <div className="pt-6 border-t border-zinc-800/60 flex flex-wrap gap-3">
              
              
              {!contest.isRegistered && contestStatus !== 'past' && <button onClick={onRegisterClick} disabled={isRegistering} className="inline-flex items-center gap-2 px-8 py-3 bg-orange-500 text-zinc-950 font-semibold rounded-md hover:bg-orange-500 transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed ">
                  {isRegistering ? 'Processing…' : isPrivateContest ? 'Unlock & Join Arena' : 'Register for Arena'}
                  {!isRegistering && <FaChevronRight size={10} />}
                </button>}

              
              {contest.isRegistered && contestStatus === 'upcoming' && <>
                  <div className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-medium rounded-md text-sm">
                    <FaCheckCircle size={14} /> Registered Successfully
                  </div>
                  <button onClick={() => navigate(`/contest/${contest.slug}/ranking`)} className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-800 border border-zinc-700 text-zinc-300 hover:bg-zinc-700 hover:text-white font-medium rounded-md transition-colors text-sm ">
                    Arena Standings <FaChevronRight size={10} />
                  </button>
                </>}

              
              {contest.isRegistered && contestStatus === 'live' && <>
                  <button onClick={() => navigate(`/contest/${contest.slug}/problem/${contest.problems[0]?.problem?.slug}`)} className="inline-flex items-center gap-2 px-8 py-3 bg-orange-500 text-zinc-950 font-semibold rounded-md hover:bg-orange-500 transition-colors text-sm  animate-pulse">
                    <FaFire size={14} /> Enter Arena Now
                  </button>
                  <button onClick={() => navigate(`/contest/${contest.slug}/ranking`)} className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-800 border border-zinc-700 text-zinc-300 hover:bg-zinc-700 hover:text-white font-medium rounded-md transition-colors text-sm ">
                    <FaCircle className="text-emerald-500 animate-pulse" size={10} /> Live Standings <FaChevronRight size={10} />
                  </button>
                </>}

              
              {contestStatus === 'past' && <button onClick={() => navigate(`/contest/${contest.slug}/ranking`)} className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-800 border border-zinc-700 text-zinc-200 hover:bg-zinc-700 hover:text-white font-medium rounded-md transition-colors text-sm ">
                  <FaTrophy className="text-amber-400" size={12} /> View Final Rankings <FaChevronRight size={10} />
                </button>}
            </div>
          </div>

          
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden  relative">
            <div className="px-6 py-4 border-b border-zinc-800 bg-zinc-950 flex items-center justify-between z-20 relative">
              <h2 className="text-sm font-bold text-zinc-100 tracking-tight">Contest Problems</h2>
              <span className="text-xs uppercase tracking-wide font-bold px-2.5 py-0.5 rounded border border-zinc-800 bg-zinc-900 text-zinc-500">
                {contest.problems?.length || 0} Total
              </span>
            </div>

            
            {needsBlurOverlay && contest.problems?.length > 0 && <div className="absolute inset-x-0 bottom-0 top-[60px] z-10 flex flex-col items-center justify-center bg-zinc-950/60 rounded-b-xl">
                 <FaLock className="text-zinc-500 mb-3" size={28} />
                 <p className="text-zinc-200 font-bold text-sm tracking-tight mb-1">Arena Locked</p>
                 <p className="text-zinc-400 text-xs">Register above to reveal the challenges.</p>
              </div>}

            {contest.problems?.length > 0 ? <div className={`overflow-x-auto ${needsBlurOverlay ? 'opacity-30 pointer-events-none select-none' : ''}`}>
                <table className="w-full text-left whitespace-nowrap min-w-[600px]">
                  <thead className="bg-zinc-950/50 border-b border-zinc-800">
                    <tr>
                      <th className="px-6 py-3 text-xs uppercase tracking-wide font-bold text-zinc-500 w-12 text-center">#</th>
                      <th className="px-6 py-3 text-xs uppercase tracking-wide font-bold text-zinc-500">Problem Title</th>
                      <th className="px-6 py-3 text-xs uppercase tracking-wide font-bold text-zinc-500 w-32">Difficulty</th>
                      <th className="px-6 py-3 text-xs uppercase tracking-wide font-bold text-zinc-500 text-right">Tags</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/50">
                    {contest.problems.map(({
                problem
              }, i) => <tr key={problem._id} className="hover:bg-zinc-800/30 transition-colors group">
                        
                        <td className="px-6 py-4 text-center">
                          <span className="font-mono text-xs font-medium text-zinc-500 group-hover:text-zinc-300 transition-colors">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                        </td>
                        
                        <td className="px-6 py-4">
                          {hideDetailsForHype ? <span className="flex items-center gap-2 text-zinc-500 text-sm font-medium italic">
                              <FaEyeSlash size={12} className="text-zinc-600" /> Hidden until start time
                            </span> : contestStatus === 'live' || contestStatus === 'past' ? <Link to={`/contest/${contest.slug}/problem/${problem.slug}`} className="text-sm font-semibold text-zinc-200 hover:text-orange-400 transition-colors">
                              {problem.title}
                            </Link> : <span className="text-sm font-medium text-zinc-400">{problem.title}</span>}
                        </td>
                        
                        <td className="px-6 py-4">
                          {hideDetailsForHype ? <span className="text-zinc-700 text-xs font-bold">???</span> : <DifficultyBadge difficulty={problem.difficulty} />}
                        </td>
                        
                        <td className="px-6 py-4 text-right">
                          {hideDetailsForHype ? <span className="text-xs font-medium px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-zinc-700 italic">
                               Classified
                             </span> : <div className="flex justify-end gap-1.5 flex-wrap">
                              {problem.tags?.slice(0, 2).map(tag => <span key={tag} className="text-xs font-medium px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-zinc-400 capitalize">
                                  {tag}
                                </span>)}
                              {(problem.tags?.length ?? 0) > 2 && <span className="font-mono text-zinc-500 text-xs font-medium px-1">
                                  +{problem.tags.length - 2}
                                </span>}
                            </div>}
                        </td>
                        
                      </tr>)}
                  </tbody>
                </table>
              </div> : <div className="p-12 flex flex-col items-center justify-center text-zinc-500">
                <p className="text-sm font-medium">No problems have been added to this arena yet.</p>
              </div>}
          </div>

        </div>
      </main>;
}
