import { Link } from 'react-router-dom';
import { FiArrowUpRight, FiCode, FiMap, FiMessageSquare, FiUsers, FiAward, FiTrendingUp } from 'react-icons/fi';
const paths = [{
  title: 'Build your foundation',
  description: 'Work through data structures and algorithms with a focused problem set.',
  label: 'Explore problems',
  path: '/practice',
  icon: FiCode,
  color: 'text-orange-400'
}, {
  title: 'Put your skills to the test',
  description: 'Join timed contests, solve new challenges, and see where you stand.',
  label: 'View contests',
  path: '/contests',
  icon: FiAward,
  color: 'text-amber-300'
}, {
  title: 'Follow a clear path',
  description: 'Turn a big learning goal into manageable steps with structured roadmaps.',
  label: 'Find your roadmap',
  path: '/roadmaps',
  icon: FiMap,
  color: 'text-emerald-300'
}, {
  title: 'Prepare together',
  description: 'Practice explaining your approach in a collaborative mock interview.',
  label: 'Practice interviews',
  path: '/interview',
  icon: FiUsers,
  color: 'text-sky-300'
}, {
  title: 'Learn from the community',
  description: 'Discuss approaches, ask questions, and share what you’ve learned.',
  label: 'Join the discussion',
  path: '/community',
  icon: FiMessageSquare,
  color: 'text-violet-300'
}, {
  title: 'Make room for more',
  description: 'Explore premium tools for deeper practice and interview preparation.',
  label: 'Explore Premium',
  path: '/premium',
  icon: FiTrendingUp,
  color: 'text-orange-300'
}];
export default function LearningPaths() {
  return <section className="border-t border-zinc-800 py-14 sm:py-16">
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><p className="mb-2 text-xs font-medium uppercase tracking-wider text-orange-400">Find your focus</p><h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Everything you need to move forward.</h2></div><p className="max-w-xs text-sm leading-6 text-zinc-400">Less switching between tools.<br />More time getting better.</p></div>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{paths.map(({
        title,
        description,
        label,
        path,
        icon: Icon,
        color
      }) => <Link key={path} to={path} className="group flex flex-col rounded-xl border border-zinc-800 bg-zinc-900 p-6 transition-colors hover:border-zinc-600">
      <span className={`mb-6 flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-950 ${color}`}><Icon size={20} /></span><h3 className="mb-2 text-base font-medium text-zinc-100">{title}</h3><p className="mb-6 text-sm leading-6 text-zinc-400">{description}</p><span className="mt-auto flex items-center gap-2 text-sm font-medium text-zinc-200 group-hover:text-orange-300">{label}<FiArrowUpRight /></span>
    </Link>)}</div>
  </section>;
}
