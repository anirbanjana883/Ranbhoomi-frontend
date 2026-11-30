import { Link } from 'react-router-dom';
import { FiLock, FiArrowRight } from 'react-icons/fi';
import EmptyState from '../../../shared/ui/EmptyState';
import LoadingState from '../../../shared/ui/LoadingState';
import { PAGE_SIZE } from '../services/problemContracts';
const difficultyColors = {
  Easy: 'text-emerald-400',
  Medium: 'text-amber-300',
  Hard: 'text-red-400',
  'Super Hard': 'text-violet-300'
};
export default function ProblemTable({
  problems,
  page,
  loading,
  error,
  retry,
  resetFilters,
  canAccessPremium
}) {
  if (loading) return <LoadingState label="Loading problems…" />;
  if (error) return <div role="alert"><EmptyState title="Problems couldn’t load" description={error} action={<button onClick={retry} className="rounded-md border border-zinc-700 px-4 py-2 text-sm hover:bg-zinc-800">Try again</button>} /></div>;
  if (!problems.length) return <EmptyState title="No matching problems" description="Try another search or clear your filters to explore more questions." action={<button onClick={resetFilters} className="text-sm text-orange-400 hover:underline">Clear filters</button>} />;
  return <div className="overflow-x-auto"><table className="w-full min-w-[590px] text-left text-sm">
    <caption className="sr-only">Practice problems, page {page}</caption>
    <thead className="border-b border-zinc-700 text-xs font-normal text-zinc-400"><tr><th scope="col" className="w-16 px-4 py-3 font-normal">#</th><th scope="col" className="px-4 py-3 font-normal">Title</th><th scope="col" className="w-32 px-4 py-3 font-normal">Difficulty</th><th scope="col" className="px-4 py-3 font-normal">Topics</th><th scope="col" className="w-12"><span className="sr-only">Open</span></th></tr></thead>
    <tbody>{problems.map((problem, index) => <tr key={problem._id || problem.slug} className="group border-b border-zinc-800 transition-colors even:bg-zinc-900/50 hover:bg-zinc-800/70">
      <td className="px-4 py-4 font-mono text-xs text-zinc-400">{(page - 1) * PAGE_SIZE + index + 1}</td>
      <td className="px-4 py-4"><Link to={problem.isPremium && !canAccessPremium ? '/premium' : `/problem/${problem.slug}`} className="inline-flex items-center gap-2 font-medium text-zinc-200 hover:text-orange-300">{problem.title}{problem.isPremium && <><FiLock className="shrink-0 text-amber-300" aria-hidden="true" /><span className="sr-only">(Premium)</span></>}</Link></td>
      <td className={`px-4 py-4 text-xs ${difficultyColors[problem.difficulty] || 'text-zinc-300'}`}>{problem.difficulty}</td>
      <td className="px-4 py-4"><div className="flex flex-wrap gap-1.5">{problem.tags?.slice(0, 2).map(tag => <span key={tag} className="rounded bg-zinc-800 px-2 py-0.5 text-xs text-zinc-400">{tag.replaceAll('-', ' ')}</span>)}</div></td>
      <td className="pr-4 text-zinc-500"><FiArrowRight aria-hidden="true" /></td>
    </tr>)}</tbody>
  </table></div>;
}
