import IdentityCard from "../components/ProfilePage/IdentityCard.jsx";
import SolvedProblemStats from "../components/ProfilePage/SolvedProblemStats.jsx";
import ProfileSummary from "../components/ProfilePage/ProfileSummary.jsx";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaCog } from "react-icons/fa";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import "react-calendar-heatmap/dist/styles.css";
import API from "../../../api/axios.js";
const LoadingSpinner = () => <div className="flex flex-col items-center justify-center h-screen bg-zinc-950 space-y-4">
    <div className="w-12 h-12 border-4 border-zinc-800 border-t-orange-600 rounded-full animate-spin"></div>
    <p className="text-zinc-500 font-mono text-xs uppercase tracking-wide font-bold animate-pulse">
      Loading Profile...
    </p>
  </div>;
const heatmapCSS = `
  .react-calendar-heatmap text { font-size: 12px; fill: #b8b8b8; font-family: monospace; font-weight: 500; }
  .react-calendar-heatmap .color-empty { fill: #333333; rx: 3px; ry: 3px; }
  .react-calendar-heatmap .color-scale-1 { fill: #573a15; rx: 3px; ry: 3px; }
  .react-calendar-heatmap .color-scale-2 { fill: #8a581c; rx: 3px; ry: 3px; }
  .react-calendar-heatmap .color-scale-3 { fill: #c47a0d; rx: 3px; ry: 3px; }
  .react-calendar-heatmap .color-scale-4 { fill: #ffa116; rx: 3px; ry: 3px; }
  .react-calendar-heatmap rect:hover { stroke: #e4e4e7; stroke-width: 1px; transition: all 0.2s; }
`;
export default function ProfilePage() {
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isRequesting, setIsRequesting] = useState(false);
  const {
    username
  } = useParams();
  const navigate = useNavigate();
  const {
    userData: loggedInUser
  } = useSelector(state => state.user);
  const isOwnProfile = !username || loggedInUser && loggedInUser.username === username;
  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        setLoading(true);
        const url = username ? `/user/profile/${username}` : `/user/profile`;
        const {
          data
        } = await API.get(url);
        setProfileData(data?.data || data);
        setError(null);
      } catch (err) {
        console.error("Error fetching profile:", err);
        setError(err.response?.data?.message || "User not found");
      } finally {
        setLoading(false);
      }
    };
    fetchUserProfile();
  }, [username]);
  const handleBack = () => navigate(-1);
  const handleRequestAdmin = async () => {
    const reason = "I would like to help contribute to Ranbhoomi.";
    setIsRequesting(true);
    try {
      const {
        data
      } = await API.post(`/admin/request`, {
        reason
      });
      toast.success(data?.message || "Request sent successfully");
      setProfileData(prev => ({
        ...prev,
        user: {
          ...prev.user,
          adminRequestStatus: "pending"
        }
      }));
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not send request.");
    } finally {
      setIsRequesting(false);
    }
  };
  const handleShareProfile = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    toast.success("Profile link copied to clipboard!");
  };
  if (loading) return <LoadingSpinner />;
  if (error || !profileData) {
    return <div className="h-screen flex flex-col items-center justify-center bg-zinc-950 text-center p-4 selection:bg-orange-500/30">
        <h1 className="text-5xl font-semibold text-zinc-800 mb-4 tracking-tighter">404</h1>
        <p className="text-sm text-zinc-500 uppercase tracking-wide font-bold mb-8">
          {error || "Profile unavailable"}
        </p>
        <button onClick={handleBack} className="px-6 py-2.5 bg-zinc-900 border border-zinc-800 text-zinc-300 font-semibold rounded-md hover:bg-zinc-800 hover:text-white transition-colors flex items-center gap-2">
          <FaArrowLeft size={12} /> Go Back
        </button>
      </div>;
  }
  const {
    user,
    stats
  } = profileData;
  const graphData = stats.heatmap ? [...stats.heatmap].sort((a, b) => new Date(a.date) - new Date(b.date)) : [];
  const totalSolved = stats.totalSolved || 0;
  const calcTotal = totalSolved === 0 ? 1 : totalSolved;
  const radius = 42;
  const circ = 2 * Math.PI * radius;
  const easyLen = (stats.easy || 0) / calcTotal * circ;
  const medLen = (stats.medium || 0) / calcTotal * circ;
  const hardLen = (stats.hard || 0) / calcTotal * circ;
  const superLen = (stats.superHard || 0) / calcTotal * circ;
  const cardStyle = `bg-zinc-900 border border-zinc-800 rounded-xl p-6  flex flex-col relative overflow-hidden`;
  const headingStyle = `text-sm font-bold text-zinc-100 uppercase tracking-wide mb-6 flex items-center gap-2 shrink-0 border-b border-zinc-800 pb-3`;
  const badgeStyle = "flex items-center gap-1.5 px-3 py-1 rounded border font-bold text-xs uppercase tracking-wide";
  const getProfileRingStyle = plan => {
    switch (plan) {
      case "Gladiator":
        return "border-amber-500/50 ";
      case "Warrior":
        return "border-orange-500/50 ";
      default:
        return "border-zinc-700";
    }
  };
  return <div className="h-screen flex flex-col bg-zinc-950 text-zinc-300 font-sans selection:bg-orange-500/30 overflow-hidden">
      <style>{heatmapCSS}</style>

      
      <header className="shrink-0 h-16 px-4 sm:px-6 lg:px-8 bg-zinc-950 border-b border-zinc-800 z-20 flex items-center justify-between ">
        <div className="flex items-center gap-4 min-w-0">
          <button onClick={handleBack} className="group flex items-center gap-2 text-zinc-400 font-semibold text-xs tracking-wider bg-zinc-900 border border-zinc-800 rounded-md py-2 px-3 transition-colors hover:border-zinc-700 hover:text-zinc-200 shrink-0">
            <FaArrowLeft size={10} className="group-hover:-translate-x-0.5 transition-transform" />
            <span className="uppercase hidden sm:inline">Back</span>
          </button>
          
          <div className="w-px h-5 bg-zinc-800 shrink-0 hidden sm:block" />
          
          <div className="min-w-0 flex flex-col justify-center">
            <h1 className="text-sm sm:text-base font-bold text-zinc-100 tracking-tight leading-none truncate">
              {isOwnProfile ? "My Profile" : `${user.username}'s Profile`}
            </h1>
          </div>
        </div>
      </header>

      
      <main className="flex-1 min-h-0 overflow-y-auto custom-scrollbar p-4 sm:p-6 lg:p-8">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          
          
          
          <div className="lg:col-span-1 space-y-6 flex flex-col">
            
            
            <IdentityCard cardStyle={cardStyle} user={user} getProfileRingStyle={getProfileRingStyle} badgeStyle={badgeStyle} isOwnProfile={isOwnProfile} navigate={navigate} handleShareProfile={handleShareProfile} />

            
            {user.description && <div className={cardStyle}>
                <h2 className="text-xs font-bold text-zinc-500 uppercase tracking-wide mb-3">About Me</h2>
                <p className="text-sm text-zinc-300 leading-relaxed italic border-l-2 border-orange-500 pl-3">
                  "{user.description}"
                </p>
              </div>}

            
            <SolvedProblemStats cardStyle={cardStyle} headingStyle={headingStyle} stats={stats} easyLen={easyLen} circ={circ} medLen={medLen} hardLen={hardLen} superLen={superLen} totalSolved={totalSolved} calcTotal={calcTotal} />

            
            {isOwnProfile && loggedInUser && <div className={cardStyle}>
                <h2 className={headingStyle}>
                  <FaCog size={14} className="text-zinc-500" /> Account Controls
                </h2>
                <div className="flex flex-col gap-3">
                  {(loggedInUser.role === "admin" || loggedInUser.role === "master") && <>
                      <button onClick={() => navigate("/admin/problems")} className="w-full bg-zinc-800 border border-zinc-700 text-zinc-300 font-semibold rounded-md py-2.5 px-4 text-xs transition-colors hover:bg-zinc-700 hover:text-white">
                        Manage Problems
                      </button>
                      <button onClick={() => navigate("/admin/contests")} className="w-full bg-zinc-800 border border-zinc-700 text-zinc-300 font-semibold rounded-md py-2.5 px-4 text-xs transition-colors hover:bg-zinc-700 hover:text-white">
                        Manage Arenas
                      </button>
                      <button onClick={() => navigate("/admin/roadmap")} className="w-full bg-zinc-800 border border-zinc-700 text-zinc-300 font-semibold rounded-md py-2.5 px-4 text-xs transition-colors hover:bg-zinc-700 hover:text-white">
                        Manage Roadmaps
                      </button>
                    </>}

                  {loggedInUser.role === "master" && <button onClick={() => navigate("/admin/dashboard")} className="w-full bg-orange-500 text-zinc-950 font-bold rounded-md py-2.5 px-4 text-xs transition-colors hover:bg-orange-500 ">
                      Master Dashboard
                    </button>}

                  {loggedInUser.role === "user" && <div className="pt-2 border-t border-zinc-800/60 mt-1">
                      <p className="text-xs font-bold text-zinc-500 mb-3 uppercase tracking-wide text-center">
                        Want to contribute?
                      </p>
                      <button onClick={handleRequestAdmin} disabled={isRequesting || user.adminRequestStatus === "pending"} className="w-full bg-zinc-800 border border-zinc-700 text-zinc-300 font-semibold rounded-md py-2.5 px-4 text-xs transition-colors hover:bg-green-700 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed">
                        {isRequesting ? "Sending..." : user.status === "pending" ? "Request Pending" : "Request Admin Access"}
                      </button>
                    </div>}
                </div>
              </div>}
          </div>

          
          
          
          <ProfileSummary cardStyle={cardStyle} headingStyle={headingStyle} stats={stats} graphData={graphData} />

        </div>
      </main>
    </div>;
}
