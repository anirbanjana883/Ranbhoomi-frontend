import { useState } from "react";
import { FaEyeSlash, FaSearch, FaCube, FaTrashAlt } from "react-icons/fa";
export const ProblemSelector = ({
  allProblems,
  selectedProblems,
  onAdd,
  onRemove
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const filteredProblems = allProblems.filter(p => !selectedProblems.some(sp => sp._id === p._id) && p.title.toLowerCase().includes(searchTerm.toLowerCase()) && p.isPublished === false);
  return <div className="w-full flex flex-col h-full">
      <label htmlFor="problem-search" className="block text-xs uppercase tracking-wide font-bold text-zinc-500 mb-2 flex justify-between">
        <span>Repository Search</span>
        <span className="text-amber-500 flex items-center gap-1">
          <FaEyeSlash size={10} /> Unpublished Only
        </span>
      </label>

      <div className="relative shrink-0 mb-4">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <FaSearch className="text-zinc-500" size={12} />
        </div>
        <input type="text" id="problem-search" placeholder="Search to add problems..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} onFocus={() => setShowDropdown(true)} onBlur={() => setTimeout(() => setShowDropdown(false), 200)} className="w-full pl-9 p-3 bg-zinc-950 text-zinc-200 border border-zinc-800 rounded-md text-sm
                     focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 
                     transition-colors placeholder:text-zinc-600" />

        
        {showDropdown && <div className="absolute z-50 w-full mt-2 bg-zinc-900 border border-zinc-700 rounded-md  max-h-60 overflow-y-auto custom-scrollbar p-1">
            {filteredProblems.length > 0 ? filteredProblems.map(prob => <button type="button" key={prob._id} onClick={() => {
          onAdd(prob);
          setSearchTerm("");
          setShowDropdown(false);
        }} className="w-full text-left px-3 py-2.5 text-sm text-zinc-300 hover:bg-zinc-800 hover:text-zinc-100 rounded-md flex justify-between items-center transition-colors">
                  <span className="font-medium truncate pr-4">{prob.title}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className={`text-xs uppercase tracking-wide font-bold px-1.5 py-0.5 rounded border 
                      ${prob.difficulty === "Easy" ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" : prob.difficulty === "Medium" ? "text-amber-400 bg-amber-500/10 border-amber-500/20" : "text-orange-400 bg-orange-500/10 border-orange-500/20"}`}>
                      {prob.difficulty}
                    </span>
                  </div>
                </button>) : <div className="px-4 py-4 text-xs text-zinc-500 font-medium text-center">
                No matching unpublished problems found.
              </div>}
          </div>}
      </div>

      
      <div className="flex-1 bg-zinc-950 border border-zinc-800/80 rounded-md p-2 overflow-y-auto custom-scrollbar max-h-[300px] lg:max-h-full min-h-[200px] relative">
        {selectedProblems.length === 0 ? <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center opacity-70">
            <FaCube size={24} className="text-zinc-600 mb-3" />
            <p className="text-xs text-zinc-500 font-medium">
              Arena is empty. Search above to lock in problems.
            </p>
          </div> : <div className="space-y-2">
            {selectedProblems.map((prob, index) => <div key={prob._id} className="flex items-center justify-between p-3 bg-zinc-900 border border-zinc-800 rounded-md group hover:border-zinc-700 transition-colors">
                <div className="flex items-center gap-3 overflow-hidden">
                  <span className="flex items-center justify-center w-6 h-6 rounded bg-zinc-950 text-zinc-500 border border-zinc-800 text-xs font-semibold shrink-0">
                    {index + 1}
                  </span>
                  <span className="text-sm font-medium text-zinc-200 truncate">
                    {prob.title}
                  </span>
                </div>
                <button type="button" onClick={() => onRemove(prob._id)} className="text-zinc-500 hover:text-orange-500 p-2 rounded-md hover:bg-zinc-800 transition-colors shrink-0 ml-2" title="Remove Problem">
                  <FaTrashAlt size={12} />
                </button>
              </div>)}
          </div>}
      </div>
    </div>;
};
