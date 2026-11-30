import { Link } from 'react-router-dom';
import { FiArrowUpRight, FiMap, FiAward } from 'react-icons/fi';
const topics = ['array', 'string', 'hash-table', 'binary-search', 'two-pointers', 'dynamic-programming', 'tree', 'graph'];
export default function PracticeSidebar({
  activeTag,
  onTagSelect
}) {
  return <aside className="space-y-5 lg:w-64 lg:shrink-0">
    <div className="rounded-xl border border-zinc-700 bg-zinc-900 p-5"><div className="mb-4 flex items-center gap-2 text-orange-400"><FiMap /><h2 className="text-sm font-medium">A plan for your practice</h2></div><p className="mb-5 text-sm leading-6 text-zinc-400">Build confidence with a structured roadmap, from the fundamentals to advanced patterns.</p><Link to="/roadmaps" className="flex items-center gap-2 text-sm font-medium text-zinc-100 hover:text-orange-300">Explore roadmaps <FiArrowUpRight /></Link></div>
    <div className="rounded-xl border border-zinc-800 p-5"><h2 className="mb-4 text-sm font-medium">Explore topics</h2><div className="flex flex-wrap gap-2">{topics.map(tag => <button key={tag} aria-pressed={activeTag === tag} onClick={() => onTagSelect(activeTag === tag ? '' : tag)} className={`rounded-md border px-2.5 py-1.5 text-xs capitalize transition-colors ${activeTag === tag ? 'border-orange-500/40 bg-orange-500/10 text-orange-300' : 'border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-500'}`}>{tag.replaceAll('-', ' ')}</button>)}</div></div>
    <Link to="/contests" className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900 p-5 hover:border-zinc-600"><FiAward className="text-xl text-amber-300" /><div><h2 className="text-sm font-medium">Ready for a challenge?</h2><p className="mt-1 text-xs text-zinc-400">Explore upcoming contests</p></div><FiArrowUpRight className="ml-auto shrink-0 text-zinc-400" /></Link>
  </aside>;
}
