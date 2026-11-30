import MainContent from "../components/AdminContestPage/MainContent.jsx";
import { useState, useEffect, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FaArrowLeft, FaPlus, FaPlay, FaCalendarAlt, FaHistory, FaCircle } from "react-icons/fa";
import API from "../../../api/axios.js";
const LoadingSpinner = () => <div className="flex flex-col items-center justify-center min-h-screen bg-zinc-950 gap-4">
    <div className="relative w-12 h-12">
      <div className="absolute inset-0 border border-zinc-800 rounded-full" />
      <div className="absolute inset-0 border-t-2 border-orange-600 rounded-full animate-spin" />
    </div>
    <p className="text-xs text-zinc-600 tracking-wide uppercase font-mono">Loading arenas…</p>
  </div>;
const SECTIONS = [{
  key: "live",
  label: "Live Arenas",
  rankable: true,
  emptyText: "No contests are live right now.",
  badge: <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md">
        <FaCircle size={6} className="animate-pulse" /> Live
      </span>,
  icon: <FaPlay size={12} className="text-emerald-400" />
}, {
  key: "upcoming",
  label: "Upcoming Battles",
  rankable: false,
  emptyText: "No upcoming contests scheduled.",
  badge: <span className="text-xs font-bold uppercase tracking-wide text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-md">
        Upcoming
      </span>,
  icon: <FaCalendarAlt size={12} className="text-amber-400" />
}, {
  key: "past",
  label: "Past Archives",
  rankable: true,
  emptyText: "No past contests found.",
  badge: <span className="text-xs font-bold uppercase tracking-wide text-zinc-500 bg-zinc-800 border border-zinc-700 px-2 py-0.5 rounded-md">
        Archived
      </span>,
  icon: <FaHistory size={12} className="text-zinc-500" />
}];
const fmtDate = d => new Date(d).toLocaleString(undefined, {
  month: "short",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit"
});
export default function AdminContestPage() {
  const [contests, setContests] = useState({
    upcoming: [],
    live: [],
    past: []
  });
  const [loading, setLoading] = useState(true);
  const [calculatingSlug, setCalculatingSlug] = useState(null);
  const navigate = useNavigate();
  const fetchContests = useCallback(async () => {
    setLoading(true);
    try {
      const {
        data
      } = await API.get("/contests");
      setContests(data.data || data);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to fetch contests.");
      setContests({
        upcoming: [],
        live: [],
        past: []
      });
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    fetchContests();
  }, [fetchContests]);
  const handleDelete = async (slug, title) => {
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;
    try {
      await API.delete(`/contests/${slug}`);
      toast.success(`"${title}" deleted.`);
      fetchContests();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete.");
    }
  };
  const handleCalculate = async (slug, title) => {
    if (!window.confirm(`Recalculate rankings for "${title}"?`)) return;
    setCalculatingSlug(slug);
    try {
      await API.post(`/contests/${slug}/calculate`, {});
      toast.success(`Rankings calculated for "${title}"!`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Calculation failed.");
    } finally {
      setCalculatingSlug(null);
    }
  };
  const totalCount = contests.live.length + contests.upcoming.length + contests.past.length;
  if (loading && totalCount === 0) return <LoadingSpinner />;
  return <div className="min-h-screen bg-zinc-950 text-zinc-300 font-sans">

      
      <header className="sticky top-0 z-30 h-14 bg-zinc-950/95 border-b border-zinc-800  flex items-center justify-between px-4 sm:px-6">

        
        <div className="flex items-center gap-3 min-w-0">
          <button onClick={() => navigate(-1)} className="w-8 h-8 flex items-center justify-center rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-700 transition-colors shrink-0">
            <FaArrowLeft size={12} />
          </button>
          <div className="hidden sm:block w-px h-5 bg-zinc-800 shrink-0" />
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-1 h-4 bg-orange-500 rounded-full shrink-0" />
            <h1 className="text-sm font-bold text-zinc-100 tracking-tight truncate">
              Contest Management
            </h1>
          </div>
        </div>

        
        <div className="flex items-center gap-2 shrink-0">
          
          {contests.live.length > 0 && <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20">
              <FaCircle size={6} className="text-emerald-400 animate-pulse" />
              <span className="text-xs font-bold text-emerald-400 font-mono">
                {contests.live.length} LIVE
              </span>
            </div>}
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800">
            <span className="text-xs font-bold text-zinc-500 font-mono">
              {totalCount} TOTAL
            </span>
          </div>
          <Link to="/admin/contests/create" className="flex items-center gap-2 px-3 py-2 bg-orange-500 hover:bg-orange-500 text-zinc-950 text-sm font-semibold rounded-lg transition-colors">
            <FaPlus size={11} />
            <span className="hidden sm:inline">Create Contest</span>
          </Link>
        </div>
      </header>

      
      <MainContent SECTIONS={SECTIONS} contests={contests} fmtDate={fmtDate} handleCalculate={handleCalculate} calculatingSlug={calculatingSlug} handleDelete={handleDelete} />
    </div>;
}
