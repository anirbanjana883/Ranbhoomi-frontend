import DashboardHeader from "../components/AdminDashboard/DashboardHeader.jsx";
import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { serverUrl } from "../../../api/axios.js";
import { FaCheck, FaTimes, FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
const LoadingSpinner = () => <div className="flex items-center justify-center min-h-screen bg-zinc-950">
    <div className="w-20 h-20 border-8 border-t-transparent border-orange-600 rounded-full animate-spin
                    "></div>
  </div>;
const Tab = ({
  label,
  isActive,
  onClick
}) => <button onClick={onClick} className={`px-5 py-2.5 text-base font-bold transition-all duration-300 border-b-2
                   ${isActive ? "border-orange-500 text-orange-400 " : "border-transparent text-zinc-500 hover:text-zinc-300 hover:border-zinc-700/50"}`}>
    {label}
  </button>;
function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("requests");
  const [requests, setRequests] = useState([]);
  const [users, setUsers] = useState([]);
  const [loadingRequests, setLoadingRequests] = useState(true);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const navigate = useNavigate();
  const fetchRequests = async () => {
    try {
      setLoadingRequests(true);
      const {
        data
      } = await axios.get(`${serverUrl}/api/admin/requests/pending`, {
        withCredentials: true
      });
      setRequests(data);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to fetch requests.");
    } finally {
      setLoadingRequests(false);
    }
  };
  const fetchUsers = async () => {
    try {
      setLoadingUsers(true);
      const {
        data
      } = await axios.get(`${serverUrl}/api/admin/users`, {
        withCredentials: true
      });
      setUsers(data);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to fetch users.");
    } finally {
      setLoadingUsers(false);
    }
  };
  useEffect(() => {
    if (activeTab === "requests") {
      fetchRequests();
    } else if (activeTab === "users") {
      fetchUsers();
    }
  }, [activeTab]);
  const handleReviewRequest = async (requestId, action) => {
    try {
      await axios.patch(`${serverUrl}/api/admin/requests/${action}/${requestId}`, {}, {
        withCredentials: true
      });
      toast.success(`Request ${action}d successfully.`);
      setRequests(prev => prev.filter(req => req._id !== requestId));
    } catch (err) {
      toast.error(err.response?.data?.message || "Review failed.");
    }
  };
  const handleRoleChange = async (userId, newRole) => {
    try {
      const {
        data
      } = await axios.patch(`${serverUrl}/api/admin/users/role/${userId}`, {
        role: newRole
      }, {
        withCredentials: true
      });
      toast.success(data.message);
      setUsers(prev => prev.map(u => u._id === userId ? {
        ...u,
        role: newRole
      } : u));
    } catch (err) {
      toast.error(err.response?.data?.message || "Role update failed.");
    }
  };
  const isLoading = activeTab === "requests" && loadingRequests || activeTab === "users" && loadingUsers;
  return <>
      <button onClick={() => navigate(-1)} className="fixed top-[5.5rem] left-4 sm:left-6 z-40 flex items-center gap-2 bg-zinc-950/80 
                           border border-orange-600/30 
                           text-orange-500 font-bold rounded-full py-1.5 px-3 sm:py-2 sm:px-4 text-xs sm:text-sm
                           transition-all duration-300 transform
                           hover:border-orange-600/70 
                           hover:text-orange-400 hover:scale-105">
        <FaArrowLeft />
        <span className="hidden sm:inline">Back</span>{" "}
        
      </button>
      <div className="min-h-screen bg-zinc-950 text-zinc-300 pt-28 px-4 pb-20">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-6 // Reduced size
                               ">
            {" "}
            
            Master Dashboard
          </h1>

          
          <div className="mb-6 border-b border-zinc-800">
            {" "}
            
            <Tab label="Admin Requests" isActive={activeTab === "requests"} onClick={() => setActiveTab("requests")} />
            <Tab label="Manage Users" isActive={activeTab === "users"} onClick={() => setActiveTab("users")} />
          </div>

          
          {isLoading ? <LoadingSpinner /> : <div className="bg-zinc-950 border border-orange-600/30
                                    
                                    hover:border-orange-600/50  // Subtler hover glow
                                    rounded-xl overflow-hidden transition-all duration-300">
              {" "}
              
              {activeTab === "requests" && <AdminRequestsTable requests={requests} onReview={handleReviewRequest} />}
              {activeTab === "users" && <UsersTable users={users} onRoleChange={handleRoleChange} />}
            </div>}
        </div>
      </div>
    </>;
}
const AdminRequestsTable = ({
  requests,
  onReview
}) => {
  if (requests.length === 0) {
    return <p className="p-6 text-xl text-zinc-500 text-center">
        There are no pending requests.
      </p>;
  }
  return <>
      <div className="overflow-x-auto">
        <table className="w-full text-left min-w-[600px]">
          <thead className="border-b border-orange-600/30 bg-zinc-950/20">
            {" "}
            
            <tr>
              
              <th className="p-3 text-base text-orange-400 ">
                User
              </th>
              <th className="p-3 text-base text-orange-400 ">
                Reason
              </th>
              <th className="p-3 text-base text-orange-400  text-center">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {requests.map(req => <tr key={req._id} className="border-t border-orange-600/20 hover:bg-orange-900/10 transition-colors">
                <td className="p-3 flex items-center gap-2.5">
                  {" "}
                  
                  <img src={req.userId?.photoUrl || `https://api.dicebear.com/8.x/lorelei/svg?seed=${req.userId?.username || "default"}`} alt="" className="w-9 h-9 rounded-full object-cover border border-orange-700/50" />{" "}
                  
                  <div>
                    <p className="text-white font-medium text-sm">
                      {req.userId?.name || "User Deleted"}
                    </p>{" "}
                    
                    <p className="text-xs text-zinc-400">{req.email}</p>{" "}
                    
                  </div>
                </td>
                <td className="p-3 max-w-md truncate text-zinc-400 text-sm" title={req.reason}>
                  {" "}
                  
                  {req.reason}
                </td>
                <td className="p-3 flex justify-center gap-2">
                  {" "}
                  
                  
                  <button onClick={() => onReview(req._id, "approve")} className="p-1.5 bg-green-600/20 text-green-400 rounded-md border border-green-600/50  hover:bg-green-600/40 hover:text-white  transition-all transform hover:scale-110" title="Approve">
                    <FaCheck size={16} />
                  </button>
                  <button onClick={() => onReview(req._id, "reject")} className="p-1.5 bg-orange-600/20 text-orange-400 rounded-md border border-orange-600/50  hover:bg-orange-600/40 hover:text-white  transition-all transform hover:scale-110" title="Reject">
                    <FaTimes size={16} />
                  </button>
                </td>
              </tr>)}
          </tbody>
        </table>
      </div>
    </>;
};
const UsersTable = ({
  users,
  onRoleChange
}) => {
  if (users.length === 0) {
    return <p className="p-6 text-xl text-zinc-500 text-center">No users found.</p>;
  }
  return <>
      <DashboardHeader users={users} onRoleChange={onRoleChange} />
    </>;
};
export default AdminDashboard;
