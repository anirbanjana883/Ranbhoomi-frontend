import ScrollableContentArea from "../components/ContestDetailsPage/ScrollableContentArea.jsx";
import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { serverUrl } from "../../../api/axios.js";
import { FaArrowLeft, FaLock, FaTimes } from 'react-icons/fa';
const LoadingSpinner = () => <div className="flex items-center justify-center h-screen bg-zinc-950">
    <div className="w-12 h-12 border-4 border-zinc-800 border-t-orange-600 rounded-full animate-spin"></div>
  </div>;
const DifficultyBadge = ({
  difficulty
}) => {
  const map = {
    Easy: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    Medium: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    Hard: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
    'Super Hard': 'text-orange-400 bg-orange-500/10 border-orange-500/20'
  };
  return <span className={`inline-block px-2.5 py-0.5 rounded border text-xs uppercase tracking-wide font-bold ${map[difficulty] ?? 'text-zinc-400 bg-zinc-800 border-zinc-700'}`}>
      {difficulty}
    </span>;
};
const StatusBadge = ({
  status
}) => {
  if (status === 'live') return <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wide font-bold px-2.5 py-1 rounded border text-emerald-400 bg-emerald-500/10 border-emerald-500/20">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Live
    </span>;
  if (status === 'upcoming') return <span className="text-xs uppercase tracking-wide font-bold px-2.5 py-1 rounded border text-amber-400 bg-amber-500/10 border-amber-500/20">
      Upcoming
    </span>;
  return <span className="text-xs uppercase tracking-wide font-bold px-2.5 py-1 rounded border text-zinc-400 bg-zinc-800 border-zinc-700">
      Past
    </span>;
};
const JoinPrivateModal = ({
  isOpen,
  onClose,
  onJoin
}) => {
  const [code, setCode] = useState('');
  if (!isOpen) return null;
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80  p-4">
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 w-full max-w-md  animate-in fade-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center mb-5">
          <h3 className="text-base font-bold text-zinc-100 tracking-tight flex items-center gap-2">
            <FaLock className="text-amber-500" size={13} /> Private Arena
          </h3>
          <button onClick={onClose} className="text-zinc-500 hover:text-zinc-300 transition-colors p-1">
            <FaTimes size={14} />
          </button>
        </div>
        <p className="text-zinc-400 text-sm mb-5 leading-relaxed">
          This arena is locked. Enter the secure invite code provided by the host to gain entry.
        </p>
        <div className="mb-6">
          <label className="block text-xs uppercase tracking-wide font-bold text-zinc-500 mb-2">Invite Code</label>
          <input type="text" placeholder="ENTER-CODE" className="w-full bg-zinc-950 text-zinc-100 border border-zinc-800 rounded-md p-3 text-sm font-mono tracking-wide focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 placeholder:text-zinc-700 uppercase text-center transition-colors" value={code} onChange={e => setCode(e.target.value.toUpperCase())} />
        </div>
        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-md border border-zinc-700 bg-zinc-800 text-zinc-300 hover:bg-zinc-700 hover:text-white font-medium transition-colors text-sm">Cancel</button>
          <button onClick={() => onJoin(code)} disabled={!code.trim()} className="flex-1 py-2.5 rounded-md bg-orange-500 text-zinc-950 font-semibold hover:bg-orange-500 transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed ">Unlock & Join</button>
        </div>
      </div>
    </div>;
};
const InfoTile = ({
  icon,
  label,
  value
}) => <div className="flex items-center gap-3 p-4 bg-zinc-950 border border-zinc-800 rounded-lg">
    <div className="shrink-0 w-8 h-8 rounded-md bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400">
      {icon}
    </div>
    <div>
      <p className="text-xs uppercase tracking-wide font-bold text-zinc-500 mb-0.5">{label}</p>
      <p className="text-sm font-medium text-zinc-200">{value}</p>
    </div>
  </div>;
export default function ContestDetailsPage() {
  const [contest, setContest] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isRegistering, setIsRegistering] = useState(false);
  const [showJoinModal, setShowJoinModal] = useState(false);
  const {
    slug
  } = useParams();
  const navigate = useNavigate();
  const fetchAllData = useCallback(async () => {
    setLoading(true);
    try {
      const contestRes = await axios.get(`${serverUrl}/api/contests/${slug}`, {
        withCredentials: true
      });
      setContest(contestRes.data.data || contestRes.data);
      try {
        const userRes = await axios.get(`${serverUrl}/api/user/getcurrentuser`, {
          withCredentials: true
        });
        setCurrentUser(userRes.data.data || userRes.data);
      } catch { setCurrentUser(null); }
    } catch {
      toast.error('Failed to fetch contest details.');
      navigate('/contests');
    } finally {
      setLoading(false);
    }
  }, [slug, navigate]);
  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);
  const onRegisterClick = () => {
    const isPrivate = contest.visibility === 'PRIVATE' || contest.visibility === 'Private';
    if (isPrivate) setShowJoinModal(true);else handleRegistrationRequest({});
  };
  const handleRegistrationRequest = async payload => {
    setIsRegistering(true);
    try {
      const {
        data
      } = await axios.post(`${serverUrl}/api/contests/${slug}/register`, payload, {
        withCredentials: true
      });
      toast.success(data.message || 'Successfully registered!');
      setShowJoinModal(false);
      fetchAllData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed.');
    } finally {
      setIsRegistering(false);
    }
  };
  if (loading || !contest) return <LoadingSpinner />;
  const now = new Date();
  const startTime = new Date(contest.startTime);
  const endTime = new Date(contest.endTime);
  let contestStatus = 'upcoming';
  if (startTime <= now && endTime > now) contestStatus = 'live';else if (endTime <= now) contestStatus = 'past';
  const hostId = contest.createdBy?._id?.toString() || contest.createdBy?.toString();
  const userId = currentUser?._id?.toString();
  const isHost = userId && hostId && hostId === userId;
  const isPrivateContest = contest.visibility === 'PRIVATE' || contest.visibility === 'Private';
  const fmtDate = d => new Date(d).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short'
  });
  const needsBlurOverlay = !contest.isRegistered && contestStatus !== 'past';
  const hideDetailsForHype = contest.isRegistered && contestStatus === 'upcoming';
  return <div className="h-screen flex flex-col bg-zinc-950 text-zinc-300 font-sans selection:bg-orange-500/30 overflow-hidden">
      
      <JoinPrivateModal isOpen={showJoinModal} onClose={() => setShowJoinModal(false)} onJoin={code => handleRegistrationRequest({
      inviteCode: code
    })} />

      
      <header className="shrink-0 flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8 bg-zinc-950 border-b border-zinc-800 z-20 ">
        <div className="flex items-center gap-4 min-w-0">
          <button onClick={() => navigate('/contests')} className="group flex items-center gap-2 text-zinc-400 font-semibold text-xs tracking-wider bg-zinc-900 border border-zinc-800 rounded-md py-1.5 px-3 transition-colors hover:border-zinc-700 hover:text-zinc-200 shrink-0">
            <FaArrowLeft size={10} className="group-hover:-translate-x-0.5 transition-transform" />
            <span className="uppercase hidden sm:inline">Back</span>
          </button>
          <div className="w-px h-5 bg-zinc-800 shrink-0 hidden sm:block" />
          <div className="min-w-0 flex flex-col justify-center">
            <p className="text-xs uppercase tracking-wide font-bold text-zinc-500 leading-none mb-1">Contest Arena</p>
            <h1 className="text-sm sm:text-base font-bold text-zinc-100 tracking-tight leading-none truncate">{contest.title}</h1>
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          {isPrivateContest && <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wide font-bold px-2 py-1 rounded border text-amber-400 bg-amber-500/10 border-amber-500/20">
              <FaLock size={9} /> Private
            </span>}
          <StatusBadge status={contestStatus} />
        </div>
      </header>

      
      <ScrollableContentArea contest={contest} InfoTile={InfoTile} fmtDate={fmtDate} startTime={startTime} endTime={endTime} isHost={isHost} isPrivateContest={isPrivateContest} contestStatus={contestStatus} navigate={navigate} onRegisterClick={onRegisterClick} isRegistering={isRegistering} needsBlurOverlay={needsBlurOverlay} hideDetailsForHype={hideDetailsForHype} DifficultyBadge={DifficultyBadge} />
    </div>;
}
