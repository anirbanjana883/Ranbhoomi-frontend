import { FaUserShield, FaUserEdit } from "react-icons/fa";
export default function DashboardHeader({
  users,
  onRoleChange
}) {
  return <div className="overflow-x-auto">
        <table className="w-full text-left min-w-[700px]">
          <thead className="border-b border-orange-600/30 bg-zinc-950/20">
            {" "}
            
            <tr>
              
              <th className="p-3 text-base text-orange-400 ">
                User
              </th>
              <th className="p-3 text-base text-orange-400 ">
                Email
              </th>
              <th className="p-3 text-base text-orange-400  text-center">
                Current Role
              </th>
              <th className="p-3 text-base text-orange-400  text-center">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => <tr key={user._id} className="border-t border-orange-600/20 hover:bg-orange-900/10 transition-colors">
                <td className="p-3 flex items-center gap-2.5">
                  {" "}
                  
                  <img src={user.photoUrl || `https://api.dicebear.com/8.x/lorelei/svg?seed=${user.username}`} alt="" className="w-9 h-9 rounded-full object-cover border border-orange-700/50" />{" "}
                  
                  <div>
                    <p className="text-white font-medium text-sm">
                      {user.name}
                    </p>{" "}
                    
                    <p className="text-xs text-zinc-400">
                      @{user.username}
                    </p>{" "}
                    
                  </div>
                </td>
                <td className="p-3 text-zinc-400 text-sm">{user.email}</td>{" "}
                
                <td className="p-3 text-center">
                  
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${user.role === "admin" ? "bg-green-500/20 text-green-300 " : "bg-zinc-700/50 text-zinc-400"}`}>
                    {user.role === "admin" ? <FaUserShield /> : <FaUserEdit />}
                    {user.role === "admin" ? "Admin" : "User"}
                  </span>
                </td>
                <td className="p-3 text-center space-x-2">
                  
                  {user.role === "user" ? <button onClick={() => onRoleChange(user._id, "admin")} className="px-2.5 py-1 bg-green-600/20 text-green-400 rounded text-xs border border-green-600/50  hover:bg-green-600/40 hover:text-white  transition-all transform hover:scale-105" title="Promote to Admin">
                      Make Admin
                    </button> : <button onClick={() => onRoleChange(user._id, "user")} className="px-2.5 py-1 bg-orange-600/20 text-orange-400 rounded text-xs border border-orange-600/50  hover:bg-orange-600/40 hover:text-white  transition-all transform hover:scale-105" title="Demote to User">
                      Remove Admin
                    </button>}
                </td>
              </tr>)}
          </tbody>
        </table>
      </div>;
}
