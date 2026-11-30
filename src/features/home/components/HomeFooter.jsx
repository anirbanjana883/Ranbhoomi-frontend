import { Link } from 'react-router-dom';
import { Brand } from '../../../shared/layout/Navigation';
export default function HomeFooter() {
  return <footer className="border-t border-zinc-800 bg-zinc-900">
    <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-5 px-5 py-8 sm:flex-row sm:items-center sm:px-8"><div><Brand /><p className="mt-3 text-xs text-zinc-400">A place to practice. A way to progress.</p></div><nav aria-label="Footer navigation" className="flex flex-wrap gap-5 text-sm text-zinc-400"><Link className="hover:text-zinc-100" to="/practice">Problems</Link><Link className="hover:text-zinc-100" to="/contests">Contests</Link><Link className="hover:text-zinc-100" to="/community">Community</Link><Link className="hover:text-orange-300" to="/premium">Premium</Link></nav></div>
    <div className="mx-auto max-w-[1200px] border-t border-zinc-800 px-5 py-4 text-xs text-zinc-500 sm:px-8">© {new Date().getFullYear()} Ranbhoomi. Keep building.</div>
  </footer>;
}
