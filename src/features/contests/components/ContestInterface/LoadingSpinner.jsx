export const LoadingSpinner = () => <div className="flex flex-col items-center justify-center min-h-screen bg-zinc-950 space-y-4">
    <div className="w-12 h-12 border-4 border-zinc-800 border-t-orange-600 rounded-full animate-spin"></div>
    <p className="text-zinc-500 font-mono text-xs uppercase tracking-wide font-bold animate-pulse">
      Initializing Secure Arena...
    </p>
  </div>;
