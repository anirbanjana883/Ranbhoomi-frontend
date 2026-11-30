import { FaPlus } from 'react-icons/fa';
export function CommunitySidebar({
  onNewPost,
  isLoggedIn
}) {
  return <div className="space-y-4">

      
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 ">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-orange-500 mb-1.5 font-bold">Ranbhoomi</p>
        <h3 className="text-lg font-semibold text-zinc-100 mb-2 tracking-tight">War Room</h3>
        <p className="text-sm text-zinc-300 leading-relaxed mb-5">
          Discuss system design patterns, share detailed interview experiences, ask hard questions, and help others climb the ladder.
        </p>
        <button onClick={onNewPost} disabled={!isLoggedIn} title={!isLoggedIn ? 'Log in to post' : ''} className="w-full flex items-center justify-center gap-2 py-2.5 bg-orange-500 hover:bg-orange-500 disabled:opacity-50 disabled:cursor-not-allowed text-zinc-950 font-mono text-sm font-bold rounded-md transition-colors">
          <FaPlus size={12} /> New Discussion
        </button>
        {!isLoggedIn && <p className="font-mono text-xs text-zinc-500 text-center mt-3">Login required to post</p>}
      </div>

      
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 ">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 font-bold mb-4">Rules of Engagement</p>
        <ul className="space-y-3">
          {['No spam or self-promotion.', 'Be respectful. No personal attacks.', 'Stay on-topic: DSA, interviews, CS concepts.', 'Mark spoilers clearly.', 'Search before posting duplicates.'].map((r, i) => <li key={i} className="flex items-start gap-3">
              <span className="font-mono text-xs text-orange-500 font-bold shrink-0 mt-0.5">{i + 1}.</span>
              <span className="text-sm text-zinc-300 leading-snug">{r}</span>
            </li>)}
        </ul>
      </div>
    </div>;
}
