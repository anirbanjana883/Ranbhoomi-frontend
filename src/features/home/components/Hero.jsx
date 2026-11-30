import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheck, FiCode, FiTerminal } from 'react-icons/fi';
import WorkspacePreview from './WorkspacePreview';
export default function Hero() {
  return <section className="grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
    <div>
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-300"><FiTerminal className="text-orange-400" /> Your next chapter in code</div>
      <h1 className="text-4xl font-semibold leading-[1.15] tracking-tight text-zinc-100 sm:text-5xl lg:text-[56px]">A little practice.<br />A lot of <span className="text-orange-400">progress.</span></h1>
      <p className="mt-6 max-w-md text-base leading-7 text-zinc-400">Build your problem-solving skills, compete in contests, and prepare for your next interview. One problem at a time.</p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link to="/practice" className="inline-flex items-center gap-2 rounded-md bg-orange-500 px-5 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-orange-400">Start practicing <FiArrowRight /></Link>
        <Link to="/roadmaps" className="inline-flex items-center gap-2 rounded-md border border-zinc-700 bg-zinc-900 px-5 py-3 text-sm font-medium text-zinc-200 transition-colors hover:bg-zinc-800"><FiCode /> Explore roadmaps</Link>
      </div>
      <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs text-zinc-400">
        {['Practice at your pace', 'Learn by solving', 'Track your progress'].map(text => <span key={text} className="flex items-center gap-1.5"><FiCheck className="text-emerald-400" />{text}</span>)}
      </div>
    </div>
    <WorkspacePreview />
  </section>;
}
