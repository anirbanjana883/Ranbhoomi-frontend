import { toast } from "react-toastify";
import { FaCheckCircle, FaCopy } from "react-icons/fa";
export const SuccessModal = ({
  inviteCode,
  slug,
  onClose
}) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(inviteCode);
    toast.success("Invite Code Copied!");
  };
  const handleGoToContest = () => {
    window.location.href = `/contest/${slug}`;
  };
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80  p-4">
      <div className="bg-zinc-950 border border-orange-500 rounded-xl p-8 max-w-md w-full  text-center relative">
        <FaCheckCircle className="text-orange-500 text-5xl mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-white mb-2">Contest Created!</h2>
        <p className="text-zinc-400 mb-6 text-sm">
          Your private arena is ready. Share this code with your friends to let
          them join.
        </p>

        
        <div className="flex items-center justify-between bg-zinc-900 border border-orange-900/50 rounded-lg p-3 mb-6">
          <span className="text-xl font-mono font-bold text-orange-400 tracking-wide">
            {inviteCode}
          </span>
          <button onClick={handleCopy} className="text-zinc-400 hover:text-white transition-colors">
            <FaCopy size={20} />
          </button>
        </div>

        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 px-4 py-2 bg-transparent border border-zinc-600 text-zinc-300 rounded hover:border-zinc-400">
            Close
          </button>
          <button onClick={handleGoToContest} className="flex-1 px-4 py-2 bg-orange-500 text-zinc-950 font-bold rounded hover:bg-orange-700 ">
            Go to Lobby
          </button>
        </div>
      </div>
    </div>;
};
