import { FaCrown, FaEdit, FaShareSquare, FaGithub, FaLinkedin } from "react-icons/fa";
import toast from "react-hot-toast";
export default function IdentityCard({
  cardStyle,
  user,
  getProfileRingStyle,
  badgeStyle,
  isOwnProfile,
  navigate,
  handleShareProfile
}) {
  return <div className={`${cardStyle} text-center`}>
              <div className="relative inline-block mb-4">
                <img src={user.photoUrl || `https://api.dicebear.com/8.x/lorelei/svg?seed=${user.username}`} alt={user.name} className={`w-32 h-32 rounded-full border-4 object-cover mx-auto bg-zinc-950 p-1 ${getProfileRingStyle(user.subscriptionPlan)}`} />
              </div>
              
              <h1 className="text-2xl font-semibold text-zinc-100 tracking-tight">
                {user.name}
              </h1>
              <p className="text-sm text-zinc-500 font-medium font-mono mt-1">@{user.username}</p>

              
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {user.role === "admin" && <span className={`${badgeStyle} bg-emerald-500/10 text-emerald-400 border-emerald-500/20`}><FaCrown size={10} /> Admin</span>}
                {user.role === "master" && <span className={`${badgeStyle} bg-blue-500/10 text-blue-400 border-blue-500/20`}><FaCrown size={10} /> Master</span>}
                {user.subscriptionPlan && user.subscriptionPlan !== "Free" && <div className={`${badgeStyle} ${user.subscriptionPlan === "Gladiator" ? "bg-amber-500/10 text-amber-500 border-amber-500/20" : "bg-orange-500/10 text-orange-500 border-orange-500/20"}`}>
                    <FaCrown size={10} /> {user.subscriptionPlan}
                  </div>}
                {user.role === "user" && user.subscriptionPlan === "Free" && <span className={`${badgeStyle} bg-zinc-800 text-zinc-400 border-zinc-700`}>Scout</span>}
              </div>

              
              <div className="grid grid-cols-2 gap-3 mt-6">
                {isOwnProfile ? <button onClick={() => navigate("/editprofile")} className="flex justify-center items-center gap-2 w-full bg-zinc-800 border border-zinc-700 hover:bg-zinc-700 text-zinc-200 font-semibold rounded-md py-2 px-4 text-xs transition-colors">
                    <FaEdit size={12} /> Edit
                  </button> : <button onClick={() => toast.success("Followed successfully!")} className="flex justify-center items-center gap-2 w-full bg-orange-500 hover:bg-orange-500 text-zinc-950 font-semibold rounded-md py-2 px-4 text-xs transition-colors ">
                    Follow
                  </button>}
                <button onClick={handleShareProfile} className="flex justify-center items-center gap-2 w-full bg-zinc-900 border border-zinc-700 hover:bg-zinc-800 text-zinc-300 font-semibold rounded-md py-2 px-4 text-xs transition-colors">
                  <FaShareSquare size={12} /> Share
                </button>
              </div>

              
              {(user.github || user.linkedin) && <div className="flex justify-center gap-3 mt-6 border-t border-zinc-800/60 pt-5">
                  {user.github && <a href={user.github} target="_blank" rel="noreferrer" className="p-2 bg-zinc-800 border border-zinc-700 rounded-md text-zinc-400 hover:text-zinc-100 hover:bg-zinc-700 transition-colors">
                      <FaGithub size={16} />
                    </a>}
                  {user.linkedin && <a href={user.linkedin} target="_blank" rel="noreferrer" className="p-2 bg-zinc-800 border border-zinc-700 rounded-md text-zinc-400 hover:text-zinc-100 hover:bg-zinc-700 transition-colors">
                      <FaLinkedin size={16} />
                    </a>}
                </div>}
            </div>;
}
