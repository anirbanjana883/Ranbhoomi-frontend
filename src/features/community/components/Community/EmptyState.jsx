import { FaSearch, FaTimes, FaPlus } from 'react-icons/fa';
export function EmptyState({
  isSearch,
  query,
  onClear,
  onNew,
  isLoggedIn
}) {
  return <div className="flex flex-col items-center justify-center py-24 text-center border border-zinc-800 border-dashed rounded-xl bg-zinc-900/50">
      <div className="w-14 h-14 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center mb-5">
        <FaSearch className="text-zinc-400" size={20} />
      </div>
      <p className="text-xl font-semibold text-zinc-200 mb-2 tracking-tight">
        {isSearch ? `No results for "${query}"` : 'The arena is silent.'}
      </p>
      <p className="text-sm text-zinc-400 mb-8 max-w-sm leading-relaxed">
        {isSearch ? 'Try adjusting your search parameters or checking your spelling.' : 'Be the first warrior to initiate contact and share your experience.'}
      </p>
      {isSearch && <button onClick={onClear} className="font-mono text-sm text-orange-500 hover:text-orange-400 transition-colors font-bold flex items-center gap-1">
          <FaTimes size={12} /> Clear Search
        </button>}
      {!isSearch && isLoggedIn && <button onClick={onNew} className="flex items-center gap-2 px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-100 font-mono text-sm font-bold rounded-md transition-colors">
          <FaPlus size={12} /> Create First Post
        </button>}
    </div>;
}
