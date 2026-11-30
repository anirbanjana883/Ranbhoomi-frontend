import DifficultyBadge from "../DifficultyBadge.jsx";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import TestCaseDisplay from "../TestCaseDisplay.jsx";
import NotesPanel from "../NotesPanel.jsx";
import { IoIosLock } from "react-icons/io";
import { FaPaperPlane, FaTrash } from "react-icons/fa";
export default function ScrollableContentArea({
  activeLeftTab,
  problem,
  slug,
  loadingSolution,
  solution,
  solutionError,
  loadingSubmissions,
  submissions,
  SubmissionRow,
  handlePostComment,
  newComment,
  setNewComment,
  isPosting,
  loadingComments,
  comments,
  userData,
  handleDeleteComment
}) {
  return <div className="p-5 flex-grow overflow-y-auto custom-scrollbar bg-zinc-950">
        
        
        {activeLeftTab === "description" && <div className="animate-in fade-in duration-300">
            
            <div className="flex items-center gap-3 mb-5">
              <DifficultyBadge difficulty={problem.difficulty} />
              <div className="flex flex-wrap gap-1.5">
                {problem.tags?.map(tag => <span key={tag} className="inline-block px-2 py-0.5 bg-zinc-900 border border-zinc-700/60 text-zinc-300 rounded-md text-xs font-medium whitespace-nowrap">
                    {tag}
                  </span>)}
              </div>
            </div>
            
            
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 md:p-6  mb-8">
              <article className="max-w-none text-zinc-300 problem-description-markdown leading-relaxed">
                <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>
                  {problem.description}
                </ReactMarkdown>
              </article>
            </div>

            
            <div className="mt-8 border-t border-zinc-800/60 pt-6">
              <h2 className="text-lg font-bold text-zinc-100 mb-4 tracking-tight">Examples</h2>
              {problem.testCases && problem.testCases.length > 0 ? problem.testCases.map((tc, index) => <TestCaseDisplay key={tc._id || index} testCase={tc} index={index} />) : <div className="bg-zinc-900/50 border border-zinc-800 border-dashed rounded-lg p-6 text-center">
                  <p className="text-zinc-500 italic text-sm">No sample test cases provided.</p>
                </div>}
            </div>
          </div>}

        
        {activeLeftTab === "notes" && <NotesPanel slug={slug} />}

        
        {activeLeftTab === "solution" && <div className="animate-in fade-in duration-300">
            {loadingSolution && <div className="flex justify-center items-center h-48">
                <div className="w-8 h-8 border-4 border-zinc-800 border-t-orange-500 rounded-full animate-spin"></div>
              </div>}
            
            {!loadingSolution && solution && <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 md:p-6 ">
                <article className="max-w-none text-zinc-300 problem-description-markdown leading-relaxed">
                  <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>
                    {solution}
                  </ReactMarkdown>
                </article>
              </div>}
            
            {!loadingSolution && solutionError && <div className="flex flex-col items-center justify-center h-full text-center p-4 mt-10">
                <div className="p-8 bg-zinc-900 border border-zinc-800 rounded-xl max-w-sm w-full ">
                  <IoIosLock size={44} className="text-amber-500 mb-4 mx-auto" />
                  <h2 className="text-lg font-bold text-white tracking-tight">Solution Locked</h2>
                  <p className="text-zinc-400 mt-2 text-sm leading-relaxed">
                    {solutionError}
                  </p>
                </div>
              </div>}
          </div>}

        
        {activeLeftTab === "submissions" && <div className="animate-in fade-in duration-300">
            <h2 className="text-lg font-bold text-zinc-100 mb-4 tracking-tight">My Submissions</h2>
            {loadingSubmissions ? <div className="flex justify-center items-center h-48">
                <div className="w-8 h-8 border-4 border-zinc-800 border-t-orange-500 rounded-full animate-spin"></div>
              </div> : !submissions || submissions.length === 0 ? <div className="flex flex-col items-center justify-center text-center p-4 mt-10">
                <div className="p-8 bg-zinc-900/50 border border-zinc-800 border-dashed rounded-xl max-w-sm w-full">
                  <FaPaperPlane size={32} className="text-zinc-700 mb-4 mx-auto" />
                  <h2 className="text-sm font-bold text-zinc-300 tracking-tight">No Submissions Yet</h2>
                  <p className="text-zinc-500 mt-2 text-xs">
                    You have not submitted any solutions for this problem.
                  </p>
                </div>
              </div> : <div className="space-y-3">
                {submissions.map(sub => <SubmissionRow key={sub._id} submission={sub} />)}
              </div>}
          </div>}

        
        {activeLeftTab === "discuss" && <div className="flex flex-col h-full animate-in fade-in duration-300">
            
            
            <form onSubmit={handlePostComment} className="mb-8">
              <div className="relative">
                <textarea value={newComment} onChange={e => setNewComment(e.target.value)} placeholder="Share your thoughts, hints, or solution..." className="w-full bg-zinc-900 text-zinc-200 border border-zinc-800 rounded-xl p-4 pr-12 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 text-sm resize-none transition-all placeholder:text-zinc-600 " rows="3" />
                <button type="submit" disabled={isPosting || !newComment.trim()} className="absolute bottom-4 right-4 text-zinc-500 hover:text-orange-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors" title="Post Comment">
                  <FaPaperPlane size={14} />
                </button>
              </div>
            </form>

            
            <div className="flex-grow space-y-5">
              {loadingComments ? <div className="flex justify-center items-center py-10">
                   <div className="w-6 h-6 border-2 border-zinc-800 border-t-orange-500 rounded-full animate-spin"></div>
                </div> : !comments || comments.length === 0 ? <div className="text-center py-10 bg-zinc-900/50 border border-zinc-800 border-dashed rounded-xl">
                   <p className="text-sm text-zinc-500 font-medium">No discussions yet. Start the conversation!</p>
                </div> : comments.map(comment => <div key={comment._id} className="flex gap-3 group">
                    
                    <div className="flex-shrink-0 mt-1">
                      {comment.user?.photoUrl ? <img src={comment.user.photoUrl} alt={comment.user.name} className="w-8 h-8 rounded-full border border-zinc-700 object-cover" /> : <div className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-400 text-xs font-bold uppercase">
                            {comment.user?.name?.charAt(0) || "?"}
                         </div>}
                    </div>
                    
                    
                    <div className="flex-grow min-w-0">
                      <div className="flex items-center gap-2 mb-1.5">
                          <span className="text-sm font-semibold text-zinc-200">{comment.user?.name || "Anonymous"}</span>
                          <span className="text-xs text-zinc-500 font-medium uppercase tracking-wide">{new Date(comment.createdAt).toLocaleDateString()}</span>
                      </div>
                      
                      <div className="bg-zinc-900 border border-zinc-800/80 rounded-lg rounded-tl-none p-3.5 relative hover:border-zinc-700 transition-colors">
                          <p className="text-sm text-zinc-300 leading-relaxed whitespace-pre-wrap break-words">
                              {comment.text}
                          </p>
                          
                          
                          {userData && userData._id === comment.user?._id && <button onClick={() => handleDeleteComment(comment._id)} className="absolute top-2 right-2 text-zinc-600 hover:text-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-1 bg-zinc-950 rounded" title="Delete Comment">
                                  <FaTrash size={12} />
                              </button>}
                      </div>
                    </div>
                  </div>)}
            </div>
          </div>}

      </div>;
}
