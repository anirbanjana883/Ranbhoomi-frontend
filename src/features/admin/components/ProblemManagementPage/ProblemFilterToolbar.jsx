import { FaSearch, FaChevronDown, FaBuilding } from "react-icons/fa";
import { BsTagsFill } from "react-icons/bs";
export default function ProblemFilterToolbar({
  searchQuery,
  handleSearchChange,
  tagDropdownRef,
  setShowTagDropdown,
  loadingTags,
  availableTags,
  basePillStyle,
  selectedTags,
  showTagDropdown,
  dropdownStyle,
  handleTagSelect,
  companyDropdownRef,
  setShowCompanyDropdown,
  loadingCompanies,
  availableCompanies,
  selectedCompany,
  showCompanyDropdown,
  handleCompanySelect
}) {
  return <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
            
            
            <div className="relative flex-1 sm:flex-none sm:w-72">
              <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" size={12} />
              <input type="text" placeholder="Search title or slug..." value={searchQuery} onChange={handleSearchChange} className="w-full pl-10 pr-4 py-2 bg-zinc-950 text-sm text-zinc-100 rounded-md border border-zinc-800 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/50 placeholder:text-zinc-600 transition-all " />
            </div>

            
            <div className="relative" ref={tagDropdownRef}>
              <button onClick={() => setShowTagDropdown(v => !v)} disabled={loadingTags || availableTags.length === 0} className={`${basePillStyle} h-full justify-center w-full sm:w-auto ${selectedTags.length ? "bg-zinc-800 border-zinc-700 text-zinc-100" : "bg-zinc-900 border-zinc-800 text-zinc-400"}`}>
                <BsTagsFill size={12} /> Tags
                {selectedTags.length > 0 && <span className="ml-1 inline-flex items-center justify-center w-4 h-4 rounded-full bg-orange-500 text-zinc-950 text-xs font-bold">
                    {selectedTags.length}
                  </span>}
                <FaChevronDown size={10} className={`ml-1 transition-transform duration-200 ${showTagDropdown ? "rotate-180" : ""}`} />
              </button>

              {showTagDropdown && !loadingTags && availableTags.length > 0 && <div className={`${dropdownStyle} md:absolute md:left-0`}>
                  {availableTags.map(tag => <label key={tag} className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-zinc-800 cursor-pointer transition-colors group">
                      <input type="checkbox" checked={selectedTags.includes(tag)} onChange={() => handleTagSelect(tag)} className="w-3.5 h-3.5 rounded bg-zinc-950 border-zinc-700 accent-orange-500" />
                      <span className="text-xs font-medium text-zinc-400 group-hover:text-zinc-200 capitalize">{tag.replace(/-/g, " ")}</span>
                    </label>)}
                </div>}
            </div>

            
            <div className="relative" ref={companyDropdownRef}>
              <button onClick={() => setShowCompanyDropdown(v => !v)} disabled={loadingCompanies || availableCompanies.length <= 1} className={`${basePillStyle} h-full justify-center w-full sm:w-auto ${selectedCompany !== "All" ? "bg-zinc-800 border-zinc-700 text-zinc-100" : "bg-zinc-900 border-zinc-800 text-zinc-400"}`}>
                <FaBuilding size={11} /> 
                {selectedCompany === "All" ? "Company" : <span className="capitalize">{selectedCompany}</span>}
                <FaChevronDown size={10} className={`ml-1 transition-transform duration-200 ${showCompanyDropdown ? "rotate-180" : ""}`} />
              </button>

              {showCompanyDropdown && !loadingCompanies && availableCompanies.length > 1 && <div className={`${dropdownStyle} md:absolute md:left-0 w-56`}>
                  {availableCompanies.map(c => <button key={c} onClick={() => handleCompanySelect(c)} className={`w-full text-left px-3 py-2 rounded-md text-xs font-medium capitalize transition-colors ${selectedCompany === c ? "bg-orange-500/10 text-orange-400" : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"}`}>
                      {c.replace(/-/g, " ")}
                    </button>)}
                </div>}
            </div>
          </div>;
}
