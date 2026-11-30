import { useState } from "react";
import { FaSearch, FaTrashAlt } from "react-icons/fa";
export const ProblemSelector = ({
  allProblems,
  selectedProblems,
  onAdd,
  onRemove
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const filteredProblems = allProblems.filter(p => !selectedProblems.some(sp => sp._id === p._id) && p.title.toLowerCase().includes(searchTerm.toLowerCase()));
  return <div className="w-full mb-5">
      <label htmlFor="problem-search" className="block text-sm font-medium text-zinc-300 mb-1.5">
        Select Problems
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <FaSearch className="text-zinc-500" size={12} />
        </div>
        <input type="text" id="problem-search" placeholder="Search for problems..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} onFocus={() => setShowDropdown(true)} onBlur={() => setTimeout(() => setShowDropdown(false), 200)} className="w-full p-2.5 pl-9 bg-zinc-950 text-white rounded-md border border-orange-700/60 focus:outline-none focus:border-orange-600/80 transition-all duration-300 text-sm" />
        {showDropdown && <div className="absolute z-10 w-full mt-1 bg-zinc-950 border border-orange-700/60 rounded-lg  max-h-60 overflow-y-auto z-50">
            {filteredProblems.length > 0 ? filteredProblems.map(prob => <button type="button" key={prob._id} onClick={() => {
          onAdd(prob);
          setSearchTerm("");
          setShowDropdown(false);
        }} className="w-full text-left px-4 py-2 text-sm text-zinc-300 hover:bg-orange-900/50 hover:text-orange-300 flex justify-between">
                  <span>{prob.title}</span>
                  <span className={`text-xs ${prob.difficulty === "Easy" ? "text-green-400" : prob.difficulty === "Medium" ? "text-yellow-400" : "text-orange-400"}`}>
                    {prob.difficulty}
                  </span>
                </button>) : <div className="px-4 py-2 text-sm text-zinc-500 italic">
                No matching problems found.
              </div>}
          </div>}
      </div>

      <div className="mt-3 space-y-2">
        {selectedProblems.map((prob, index) => <div key={prob._id} className="flex items-center justify-between p-2 bg-zinc-900/50 border border-zinc-700/50 rounded-md">
            <span className="text-sm text-white">
              {index + 1}. {prob.title}
            </span>
            <button type="button" onClick={() => onRemove(prob._id)} className="text-orange-500 hover:text-orange-400">
              <FaTrashAlt />
            </button>
          </div>)}
      </div>
    </div>;
};
