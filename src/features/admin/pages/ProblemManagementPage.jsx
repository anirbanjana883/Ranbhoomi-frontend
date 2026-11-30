import ProblemFilterToolbar from "../components/ProblemManagementPage/ProblemFilterToolbar.jsx";
import TableSection from "../components/ProblemManagementPage/TableSection.jsx";
import { useState, useEffect, useCallback, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { FaArrowLeft, FaPlus, FaTimes, FaCogs } from "react-icons/fa";
import API from "../../../api/axios.js";
const LoadingSpinner = () => <div className="flex items-center justify-center h-screen w-screen bg-zinc-950">
    <div className="w-12 h-12 border-4 border-zinc-800 border-t-orange-600 rounded-full animate-spin"></div>
  </div>;
const DifficultyBadge = ({
  difficulty
}) => {
  const map = {
    Easy: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    Medium: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    Hard: "text-orange-400 bg-orange-500/10 border-orange-500/20",
    "Super Hard": "text-purple-400 bg-purple-500/10 border-purple-500/20"
  };
  return <span className={`inline-flex items-center px-2.5 py-0.5 rounded border text-xs uppercase tracking-wide font-bold ${map[difficulty] ?? "text-zinc-400 bg-zinc-800 border-zinc-700"}`}>
      {difficulty}
    </span>;
};
export default function ProblemManagementPage() {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [selectedTags, setSelectedTags] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [showTagDropdown, setShowTagDropdown] = useState(false);
  const tagDropdownRef = useRef(null);
  const [availableTags, setAvailableTags] = useState([]);
  const [loadingTags, setLoadingTags] = useState(true);
  const [selectedCompany, setSelectedCompany] = useState("All");
  const [showCompanyDropdown, setShowCompanyDropdown] = useState(false);
  const companyDropdownRef = useRef(null);
  const [availableCompanies, setAvailableCompanies] = useState([]);
  const [loadingCompanies, setLoadingCompanies] = useState(true);
  const fetchProblems = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (difficultyFilter !== "All") params.append("difficulty", difficultyFilter);
      if (selectedTags.length > 0) params.append("tags", selectedTags.join(","));
      if (searchQuery.trim()) params.append("search", searchQuery.trim());
      if (selectedCompany !== "All") params.append("company", selectedCompany);
      const {
        data
      } = await API.get(`/problems/admin/all?${params.toString()}`);
      setProblems(data?.data || data || []);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to fetch problems.");
      setProblems([]);
    } finally {
      setLoading(false);
    }
  }, [difficultyFilter, selectedTags, searchQuery, selectedCompany]);
  useEffect(() => {
    const fetchFilters = async () => {
      try {
        setLoadingTags(true);
        const {
          data
        } = await API.get("/tags/problems");
        setAvailableTags(data?.data || data || []);
      } catch {
        toast.error("Failed to load filter tags.");
        setAvailableTags([]);
      } finally {
        setLoadingTags(false);
      }
      try {
        setLoadingCompanies(true);
        const {
          data
        } = await API.get("/tags/companies");
        const companyArray = data?.data || data || [];
        setAvailableCompanies(["All", ...companyArray.sort()]);
      } catch {
        toast.error("Failed to load company tags.");
        setAvailableCompanies(["All"]);
      } finally {
        setLoadingCompanies(false);
      }
    };
    fetchFilters();
  }, []);
  useEffect(() => {
    const newTimeout = setTimeout(() => fetchProblems(), 300);
    return () => clearTimeout(newTimeout);
  }, [difficultyFilter, selectedTags, searchQuery, selectedCompany, fetchProblems]);
  useEffect(() => {
    function handleClickOutside(event) {
      if (tagDropdownRef.current && !tagDropdownRef.current.contains(event.target)) setShowTagDropdown(false);
      if (companyDropdownRef.current && !companyDropdownRef.current.contains(event.target)) setShowCompanyDropdown(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  const handleDelete = async (slug, title) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"? This cannot be undone.`)) return;
    try {
      await API.delete(`/problems/${slug}`);
      toast.success(`Problem deleted successfully.`);
      fetchProblems();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete problem.");
    }
  };
  const handleTagSelect = tag => setSelectedTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
  const handleCompanySelect = company => {
    setSelectedCompany(company);
    setShowCompanyDropdown(false);
  };
  const handleDifficultySelect = diff => setDifficultyFilter(diff);
  const handleSearchChange = e => setSearchQuery(e.target.value);
  const basePillStyle = "flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-semibold transition-all border cursor-pointer select-none";
  const diffPillActive = d => {
    if (difficultyFilter !== d) return `${basePillStyle} bg-zinc-900 border-zinc-800 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200`;
    return {
      All: `${basePillStyle} bg-zinc-200 border-zinc-300 text-zinc-900 `,
      Easy: `${basePillStyle} bg-emerald-500/10 border-emerald-500/30 text-emerald-400`,
      Medium: `${basePillStyle} bg-amber-500/10 border-amber-500/30 text-amber-400`,
      Hard: `${basePillStyle} bg-orange-500/10 border-orange-500/30 text-orange-400`,
      "Super Hard": `${basePillStyle} bg-purple-500/10 border-purple-500/30 text-purple-400`
    }[d] ?? "";
  };
  const dropdownStyle = `absolute top-full left-0 mt-2 z-30 w-64 max-h-64 overflow-y-auto custom-scrollbar bg-zinc-900 border border-zinc-700 rounded-lg  p-2 animate-in fade-in zoom-in-95 duration-200`;
  const tableHeaderStyle = `px-6 py-4 text-xs uppercase tracking-wide font-bold text-zinc-500`;
  const tableCellStyle = `px-6 py-4 text-sm align-middle`;
  const initialLoading = loading && problems.length === 0 && availableTags.length === 0;
  if (initialLoading) return <LoadingSpinner />;
  return <div className="h-screen flex flex-col bg-zinc-950 text-zinc-300 font-sans selection:bg-orange-500/30 overflow-hidden">
      
      
      <header className="shrink-0 h-16 px-4 sm:px-6 lg:px-8 bg-zinc-950 border-b border-zinc-800 z-20 flex items-center justify-between ">
        
        
        <div className="flex items-center gap-4 min-w-0">
          <button onClick={() => navigate("/")} className="group flex items-center gap-2 text-zinc-400 font-semibold text-xs tracking-wider bg-zinc-900 border border-zinc-800 rounded-md py-1.5 px-3 transition-colors hover:border-zinc-700 hover:text-zinc-200 shrink-0">
            <FaArrowLeft size={10} className="group-hover:-translate-x-0.5 transition-transform" />
            <span className="uppercase hidden sm:inline">Admin</span>
          </button>

          <div className="w-px h-5 bg-zinc-800 shrink-0 hidden sm:block" />

          <div className="min-w-0 flex flex-col justify-center">
            <h1 className="text-sm sm:text-base font-bold text-zinc-100 tracking-tight leading-none truncate flex items-center gap-2">
              <FaCogs className="text-zinc-500" size={14} /> Problem Management
            </h1>
            <p className="text-xs uppercase tracking-wide font-bold text-zinc-500 leading-none mt-1 hidden sm:block">
              Master Execution Library
            </p>
          </div>
        </div>

        
        <div className="flex items-center shrink-0">
          <Link to="/admin/problems/create" className="flex items-center gap-2 bg-orange-500 text-zinc-950 font-bold tracking-wider uppercase rounded-md py-2 px-4 text-xs sm:text-xs transition-colors duration-200 hover:bg-orange-500 ">
            <FaPlus size={12} />
            <span className="hidden sm:inline">Forge Problem</span>
          </Link>
        </div>

      </header>

      
      <div className="flex-1 flex flex-col min-h-0 px-4 sm:px-6 lg:px-8 py-5 max-w-[1600px] mx-auto w-full">
        
        
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex flex-col gap-4 mb-5 shrink-0 ">
          
          
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-wide shrink-0 mr-2 hidden sm:block">
                Difficulty
              </span>
              {["All", "Easy", "Medium", "Hard", "Super Hard"].map(d => <button key={d} onClick={() => handleDifficultySelect(d)} className={diffPillActive(d)}>
                  {d}
                </button>)}
            </div>
          </div>

          <div className="border-t border-zinc-800/60" />

          
          <ProblemFilterToolbar searchQuery={searchQuery} handleSearchChange={handleSearchChange} tagDropdownRef={tagDropdownRef} setShowTagDropdown={setShowTagDropdown} loadingTags={loadingTags} availableTags={availableTags} basePillStyle={basePillStyle} selectedTags={selectedTags} showTagDropdown={showTagDropdown} dropdownStyle={dropdownStyle} handleTagSelect={handleTagSelect} companyDropdownRef={companyDropdownRef} setShowCompanyDropdown={setShowCompanyDropdown} loadingCompanies={loadingCompanies} availableCompanies={availableCompanies} selectedCompany={selectedCompany} showCompanyDropdown={showCompanyDropdown} handleCompanySelect={handleCompanySelect} />

          
          {selectedTags.length > 0 && <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-zinc-800/40">
              {selectedTags.map(tag => <span key={tag} className="flex items-center gap-1.5 px-2.5 py-1 bg-zinc-950 border border-zinc-800 text-zinc-300 rounded text-xs uppercase font-bold tracking-wide">
                  {tag.replace(/-/g, " ")}
                  <button onClick={() => handleTagSelect(tag)} className="text-zinc-600 hover:text-orange-500 transition-colors"><FaTimes size={10} /></button>
                </span>)}
              <button onClick={() => setSelectedTags([])} className="text-xs uppercase font-bold tracking-wide text-zinc-500 hover:text-orange-400 ml-2 transition-colors">
                Clear All
              </button>
            </div>}
        </div>

        
        <TableSection loading={loading} problems={problems} tableHeaderStyle={tableHeaderStyle} setDifficultyFilter={setDifficultyFilter} setSelectedTags={setSelectedTags} setSearchQuery={setSearchQuery} setSelectedCompany={setSelectedCompany} tableCellStyle={tableCellStyle} DifficultyBadge={DifficultyBadge} handleDelete={handleDelete} />
      </div>
    </div>;
}
