import { FiSearch, FiX } from 'react-icons/fi';
export default function ProblemFilters({
  filters,
  tags,
  companies,
  updateFilter,
  resetFilters
}) {
  const selected = filters.difficulty || filters.tag || filters.company || filters.search;
  return <div className="space-y-4">
    <div role="group" aria-label="Difficulty" className="flex flex-wrap gap-2">{['', 'Easy', 'Medium', 'Hard', 'Super Hard'].map(value => <button key={value} aria-pressed={filters.difficulty === value} onClick={() => updateFilter('difficulty', value)} className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${filters.difficulty === value ? 'border-zinc-200 bg-zinc-200 text-zinc-950' : 'border-zinc-700 bg-zinc-900 text-zinc-300 hover:bg-zinc-800'}`}>{value || 'All problems'}</button>)}</div>
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <label className="relative min-w-[180px] flex-1"><span className="sr-only">Search problems</span><FiSearch className="pointer-events-none absolute left-3 top-3 text-zinc-400" /><input value={filters.search} onChange={event => updateFilter('search', event.target.value)} placeholder="Search questions" className="w-full rounded-md border border-zinc-700 bg-zinc-900 py-2 pl-9 pr-3 text-sm text-zinc-100 focus:border-orange-500 focus:outline-none" /></label>
      <select aria-label="Filter by topic" value={filters.tag} onChange={event => updateFilter('tag', event.target.value)} className="max-w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-200 sm:max-w-48"><option value="">All topics</option>{tags.map(tag => <option key={tag} value={tag}>{tag.replaceAll('-', ' ')}</option>)}</select>
      <select aria-label="Filter by company" value={filters.company} onChange={event => updateFilter('company', event.target.value)} className="max-w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-200 sm:max-w-44"><option value="">All companies</option>{companies.map(company => <option key={company} value={company}>{company}</option>)}</select>
      {selected && <button onClick={resetFilters} className="inline-flex items-center justify-center gap-1.5 px-2 py-2 text-xs text-zinc-400 hover:text-zinc-100"><FiX />Reset</button>}
    </div>
  </div>;
}
