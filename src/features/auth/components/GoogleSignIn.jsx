import { FaGoogle } from 'react-icons/fa';
export default function GoogleSignIn({
  onClick,
  busy
}) {
  return <><div className="my-5 flex items-center gap-3 text-xs text-zinc-500"><span className="h-px flex-1 bg-zinc-700" />or<span className="h-px flex-1 bg-zinc-700" /></div><button type="button" disabled={busy} onClick={onClick} className="flex w-full items-center justify-center gap-3 rounded-md border border-zinc-700 bg-zinc-800 px-4 py-2.5 text-sm font-medium text-zinc-200 hover:bg-zinc-700 disabled:opacity-60"><FaGoogle />Continue with Google</button></>;
}
