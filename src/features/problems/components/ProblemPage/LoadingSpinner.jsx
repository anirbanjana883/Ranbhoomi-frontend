export const LoadingSpinner = () => <div className="flex flex-col items-center justify-center min-h-screen bg-zinc-950 space-y-4">
    <div className="w-12 h-12 border-4 border-zinc-800 border-t-orange-500 rounded-full animate-spin"></div>
    <p className="text-zinc-400 text-sm font-medium">Loading Workspace...</p>
  </div>;
