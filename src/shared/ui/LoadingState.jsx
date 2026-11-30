export default function LoadingState({
  label = 'Loading…',
  fullPage = false
}) {
  return <div role="status" aria-live="polite" className={`flex flex-col items-center justify-center gap-3 ${fullPage ? 'min-h-[60vh]' : 'py-16'}`}>
      <span className="h-6 w-6 animate-spin rounded-full border-2 border-zinc-700 border-t-orange-500" aria-hidden="true" />
      <p className="text-sm text-zinc-400">{label}</p>
    </div>;
}
