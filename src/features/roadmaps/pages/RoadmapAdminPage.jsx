import RoadmapHeader from "../components/RoadmapAdminPage/RoadmapHeader.jsx";
import MainContent from "../components/RoadmapAdminPage/MainContent.jsx";
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaPlus, FaMap, FaTimes } from 'react-icons/fa';
import API from "../../../api/axios.js";
const API_PUBLIC = '/roadmap';
const API_ADMIN = '/admin/roadmap';
const DIFF_STYLES = {
  Basic: 'text-cyan-400 border-cyan-500/20 bg-cyan-500/10',
  Easy: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/10',
  Medium: 'text-amber-400 border-amber-500/20 bg-amber-500/10',
  Hard: 'text-orange-400 border-orange-500/20 bg-orange-500/10'
};
function IconBtn({
  onClick,
  children,
  danger,
  blue,
  className = ''
}) {
  const color = danger ? 'text-zinc-500 hover:text-orange-400 hover:bg-orange-500/10' : blue ? 'text-zinc-500 hover:text-blue-400 hover:bg-blue-500/10' : 'text-zinc-500 hover:text-zinc-200 hover:bg-zinc-800';
  return <button onClick={onClick} className={`w-7 h-7 flex items-center justify-center rounded-md transition-colors ${color} ${className}`}>
      {children}
    </button>;
}
function Field({
  label,
  children
}) {
  return <div className="flex flex-col gap-1.5">
      <label className="text-xs uppercase tracking-wide font-bold text-zinc-500">{label}</label>
      {children}
    </div>;
}
const inputCls = 'w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2.5 text-sm text-zinc-200 ' + 'focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/30 ' + 'placeholder:text-zinc-600 transition-colors';
export default function RoadmapAdminPage() {
  const navigate = useNavigate();
  const [roadmaps, setRoadmaps] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [roadmapData, setRoadmapData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [expandedTopics, setExpandedTopics] = useState({});
  const [expandedSubs, setExpandedSubs] = useState({});
  const [modal, setModal] = useState({
    isOpen: false,
    mode: 'add',
    type: '',
    parentId: null,
    data: {}
  });
  useEffect(() => {
    loadRoadmaps();
  }, []);
  const loadRoadmaps = async () => {
    try {
      setLoading(true);
      const res = await API.get(API_PUBLIC);
      setRoadmaps(res.data.data || []);
    } catch {
      toast.error('Failed to fetch roadmaps.');
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (!selectedId) return;
    (async () => {
      try {
        const res = await API.get(`${API_PUBLIC}/${selectedId}`);
        setRoadmapData(res.data.data.template);
      } catch {
        toast.error('Failed to fetch roadmap details.');
      }
    })();
  }, [selectedId]);
  const refreshDetail = async () => {
    if (!selectedId) return;
    const res = await API.get(`${API_PUBLIC}/${selectedId}`);
    setRoadmapData(res.data.data.template);
  };
  const openModal = (mode, type, parentId = null, data = {}) => setModal({
    isOpen: true,
    mode,
    type,
    parentId,
    data
  });
  const closeModal = () => setModal({
    isOpen: false,
    mode: 'add',
    type: '',
    parentId: null,
    data: {}
  });
  const handleSubmit = async e => {
    e.preventDefault();
    const {
      mode,
      type,
      parentId,
      data
    } = modal;
    try {
      if (type === 'roadmap') {
        await API.post(API_ADMIN, {
          roadmapId: data.roadmapId,
          title: data.title
        });
        toast.success('Roadmap created!');
        loadRoadmaps();
      } else if (mode === 'add') {
        await API.post(`${API_ADMIN}/${selectedId}/items`, {
          type,
          parentId,
          title: data.title,
          link: data.link,
          difficulty: data.difficulty
        });
        toast.success(`${type} added!`);
        await refreshDetail();
      } else {
        await API.patch(`${API_ADMIN}/${selectedId}/items/${data.id}`, {
          type,
          title: data.title,
          link: data.link,
          difficulty: data.difficulty
        });
        toast.success(`${type} updated!`);
        await refreshDetail();
      }
      closeModal();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed.');
    }
  };
  const handleDelete = async (type, itemId, parentId) => {
    if (!window.confirm(`Delete this ${type}? This cannot be undone.`)) return;
    try {
      await API.delete(`${API_ADMIN}/${selectedId}/items/${itemId}`, {
        data: {
          type,
          parentId
        }
      });
      toast.success('Deleted.');
      await refreshDetail();
    } catch {
      toast.error('Delete failed.');
    }
  };
  const selectRoadmap = id => {
    setSelectedId(id);
    setSidebarOpen(false);
  };
  return <>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar{width:5px;height:5px}
        .custom-scrollbar::-webkit-scrollbar-track{background:transparent}
        .custom-scrollbar::-webkit-scrollbar-thumb{background:#27272a;border-radius:99px}
        .custom-scrollbar::-webkit-scrollbar-thumb:hover{background:#3f3f46}
        .slide-in{animation:slideIn .2s ease-out}
        @keyframes slideIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:translateY(0)}}
        .fade-in{animation:fadeIn .15s ease-out}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
      `}</style>

      <div className="flex h-screen bg-zinc-950 text-zinc-300 font-sans overflow-hidden">

        
        {sidebarOpen && <div className="fixed inset-0 z-30 bg-zinc-950/80  lg:hidden fade-in" onClick={() => setSidebarOpen(false)} />}

        
        <aside className={`
          fixed lg:relative inset-y-0 left-0 z-40 w-72 flex flex-col
          bg-zinc-950 border-r border-zinc-800
          transform transition-transform duration-200 ease-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          
          <div className="shrink-0 h-14 px-4 border-b border-zinc-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-1 h-5 bg-orange-500 rounded-full" />
              <h2 className="text-sm font-bold text-zinc-100 tracking-tight">Roadmap CMS</h2>
            </div>
            <div className="flex items-center gap-1.5">
              <button onClick={() => openModal('add', 'roadmap')} className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold text-orange-400 bg-orange-600/10 border border-orange-500/20 rounded-lg hover:bg-orange-500 hover:text-zinc-950 transition-colors">
                <FaPlus size={9} /> New
              </button>
              <button className="lg:hidden w-7 h-7 flex items-center justify-center rounded-md text-zinc-500 hover:text-zinc-200 hover:bg-zinc-800 transition-colors" onClick={() => setSidebarOpen(false)}>
                <FaTimes size={12} />
              </button>
            </div>
          </div>

          
          <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-1">
            {loading ? <div className="flex flex-col gap-2 mt-3">
                {[1, 2, 3].map(i => <div key={i} className="h-14 bg-zinc-900 rounded-lg animate-pulse" />)}
              </div> : roadmaps.length === 0 ? <div className="text-center pt-10">
                <FaMap size={24} className="mx-auto mb-2 text-zinc-800" />
                <p className="text-xs text-zinc-600">No roadmaps yet.</p>
                <p className="text-xs text-zinc-700">Click New to create one.</p>
              </div> : roadmaps.map(rm => {
            const isActive = selectedId === rm.roadmapId;
            return <div key={rm.roadmapId} onClick={() => selectRoadmap(rm.roadmapId)} className={`group flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-colors ${isActive ? 'bg-zinc-800 border border-zinc-700' : 'hover:bg-zinc-900 border border-transparent'}`}>
                  <div className={`w-7 h-7 rounded-md flex items-center justify-center shrink-0 transition-colors ${isActive ? 'bg-orange-600/20 text-orange-400' : 'bg-zinc-800 text-zinc-600 group-hover:text-zinc-400'}`}>
                    <FaMap size={11} />
                  </div>
                  <div className="min-w-0">
                    <p className={`text-sm font-semibold truncate leading-tight ${isActive ? 'text-zinc-100' : 'text-zinc-400'}`}>
                      {rm.title}
                    </p>
                    <p className="text-xs text-zinc-600 font-mono truncate">{rm.roadmapId}</p>
                  </div>
                </div>;
          })}
          </div>

          
          <div className="shrink-0 px-4 py-3 border-t border-zinc-800">
            <p className="text-xs text-zinc-700 font-mono">{roadmaps.length} roadmap{roadmaps.length !== 1 ? 's' : ''}</p>
          </div>
        </aside>

        
        <MainContent setSidebarOpen={setSidebarOpen} navigate={navigate} roadmapData={roadmapData} openModal={openModal} selectedId={selectedId} expandedTopics={expandedTopics} setExpandedTopics={setExpandedTopics} IconBtn={IconBtn} handleDelete={handleDelete} expandedSubs={expandedSubs} setExpandedSubs={setExpandedSubs} DIFF_STYLES={DIFF_STYLES} />
      </div>

      
      {modal.isOpen && <RoadmapHeader closeModal={closeModal} modal={modal} handleSubmit={handleSubmit} Field={Field} inputCls={inputCls} setModal={setModal} DIFF_STYLES={DIFF_STYLES} />}
    </>;
}
