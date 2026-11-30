import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FiShuffle, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import useProblemBrowser from '../hooks/useProblemBrowser';
import ProblemFilters from '../components/ProblemFilters';
import ProblemTable from '../components/ProblemTable';
import PracticeSidebar from '../components/PracticeSidebar';
export default function ProblemListPage() {
  const browser = useProblemBrowser();
  const {
    userData
  } = useSelector(state => state.user);
  const navigate = useNavigate();
  const canAccessPremium = ['Warrior', 'Gladiator'].includes(userData?.subscriptionPlan) || ['admin', 'master'].includes(userData?.role);
  const accessible = browser.problems.filter(problem => !problem.isPremium || canAccessPremium);
  const pickRandom = () => {
    if (accessible.length) navigate(`/problem/${accessible[Math.floor(Math.random() * accessible.length)].slug}`);
  };
  return <div className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
    <header className="practice-intro mb-8 flex flex-wrap items-end justify-between gap-4"><div><p className="mb-2 text-xs font-medium uppercase tracking-wider text-brand-400">Practice</p><h1 className="text-3xl font-semibold tracking-tight text-zinc-100">Your next problem starts here.</h1><p className="mt-3 text-sm text-zinc-400">Find your focus. Work through a challenge. Keep improving.</p></div><button disabled={browser.loading || !accessible.length} onClick={pickRandom} className="inline-flex items-center gap-2 rounded-md border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm text-zinc-200 hover:bg-zinc-800 disabled:opacity-50"><FiShuffle className="text-brand-400" />Pick for me</button></header>
    <div className="flex flex-col gap-7 lg:flex-row">
      <section className="min-w-0 flex-1" aria-label="Problem browser">
        <ProblemFilters {...browser} />
        {browser.filterError && <p role="status" className="mt-3 text-xs text-amber-300">{browser.filterError}</p>}
        <div className="mt-6 overflow-hidden rounded-lg border border-zinc-800">
          <ProblemTable {...browser} page={browser.filters.page} canAccessPremium={canAccessPremium} />
        </div>
        <div className="mt-5 flex items-center justify-between gap-3 text-xs text-zinc-400"><span aria-live="polite">{browser.loading ? 'Loading…' : `${browser.problems.length} ${browser.problems.length === 1 ? 'problem' : 'problems'} on this page`}</span><nav aria-label="Problem pagination" className="flex items-center gap-3"><button aria-label="Previous page" disabled={browser.filters.page === 1 || browser.loading} onClick={() => browser.updateFilter('page', browser.filters.page - 1)} className="rounded-md border border-zinc-700 p-2 hover:bg-zinc-800 disabled:opacity-40"><FiChevronLeft /></button><span>Page {browser.filters.page}</span><button aria-label="Next page" disabled={!browser.hasNext || browser.loading || !!browser.error} onClick={() => browser.updateFilter('page', browser.filters.page + 1)} className="rounded-md border border-zinc-700 p-2 hover:bg-zinc-800 disabled:opacity-40"><FiChevronRight /></button></nav></div>
      </section>
      <PracticeSidebar activeTag={browser.filters.tag} onTagSelect={value => browser.updateFilter('tag', value)} />
    </div>
  </div>;
}
