import { FiCode, FiCheck } from 'react-icons/fi';
export default function AuthLayout({
  title,
  description,
  children
}) {
  return <div className="mx-auto grid min-h-[calc(100dvh-57px)] max-w-[1100px] items-center gap-12 px-5 py-12 lg:grid-cols-2 lg:gap-24">
    <aside className="hidden lg:block"><span className="mb-7 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-orange-400"><FiCode size={24} /></span><h2 className="text-4xl font-semibold leading-tight tracking-tight">Great skills are built<br /><span className="text-orange-400">one solution at a time.</span></h2><p className="mt-5 max-w-sm text-base leading-7 text-zinc-400">Your space to practice, learn with others, and prepare for what comes next.</p><ul className="mt-8 space-y-4 text-sm text-zinc-300">{['A focused coding workspace', 'Contests and mock interviews', 'Roadmaps that guide your progress'].map(text => <li key={text} className="flex items-center gap-3"><FiCheck className="text-emerald-400" />{text}</li>)}</ul></aside>
    <section className="mx-auto w-full max-w-md rounded-xl border border-zinc-700 bg-zinc-900 p-6 sm:p-8"><h1 className="text-2xl font-semibold tracking-tight">{title}</h1><p className="mb-7 mt-2 text-sm leading-6 text-zinc-400">{description}</p>{children}</section>
  </div>;
}
