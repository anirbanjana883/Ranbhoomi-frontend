import { BsTagsFill } from "react-icons/bs";
import { FaBuilding } from "react-icons/fa6";
export default function ProblemOverview({
  cardStyle,
  headingStyle,
  TextInput,
  formData,
  handleInputChange,
  SelectInput,
  loadingContests,
  upcomingContests,
  MultiSelect,
  ALLOWED_PROBLEM_TAGS,
  selectedTags,
  setSelectedTags,
  ALLOWED_COMPANY_TAGS,
  selectedCompanyTags,
  setSelectedCompanyTags
}) {
  return <div className={cardStyle}>
              <h2 className={headingStyle}>Core Metadata</h2>
              <TextInput id="title" name="title" label="Problem Title" value={formData.title} onChange={handleInputChange} required placeholder="e.g., Merge K Sorted Lists" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-0">
                <SelectInput id="difficulty" name="difficulty" label="Difficulty" value={formData.difficulty} onChange={handleInputChange} required>
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                  <option value="Super Hard">Super Hard</option>
                </SelectInput>
                <SelectInput id="originContest" name="originContest" label="Linked Contest (Optional)" value={formData.originContest} onChange={handleInputChange} disabled={loadingContests}>
                  <option value="">None (Public Library)</option>
                  {upcomingContests.map(contest => <option key={contest._id} value={contest._id}>{contest.title}</option>)}
                </SelectInput>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-0">
                <TextInput type="number" id="timeLimit" name="timeLimit" label="Time Limit (Seconds)" value={formData.timeLimit} onChange={handleInputChange} min="0.1" step="0.1" required />
                <TextInput type="number" id="memoryLimit" name="memoryLimit" label="Memory Limit (KB)" value={formData.memoryLimit} onChange={handleInputChange} min="32000" step="1000" required />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-2 pt-6 border-t border-zinc-800/50">
                <MultiSelect label="Problem Tags" icon={BsTagsFill} options={ALLOWED_PROBLEM_TAGS} selected={selectedTags} onChange={setSelectedTags} placeholder="Search algorithms..." />
                <MultiSelect label="Company Tags" icon={FaBuilding} options={ALLOWED_COMPANY_TAGS} selected={selectedCompanyTags} onChange={setSelectedCompanyTags} placeholder="Search companies..." />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-2 pt-6 border-t border-zinc-800/50">
                <label className="flex items-center gap-3 bg-zinc-950 p-3 rounded-md border border-zinc-800 cursor-pointer group">
                  <input type="checkbox" name="isPremium" checked={formData.isPremium} onChange={handleInputChange} className="w-4 h-4 rounded bg-zinc-900 border-zinc-700 text-amber-500 focus:ring-amber-500 focus:ring-offset-zinc-950" />
                  <span className="text-xs font-bold uppercase tracking-wide text-zinc-400 group-hover:text-amber-500 transition-colors">Premium Content</span>
                </label>
                {!formData.originContest && <label className="flex items-center gap-3 bg-zinc-950 p-3 rounded-md border border-zinc-800 cursor-pointer group">
                    <input type="checkbox" name="isPublished" checked={formData.isPublished} onChange={handleInputChange} className="w-4 h-4 rounded bg-zinc-900 border-zinc-700 text-emerald-500 focus:ring-emerald-500 focus:ring-offset-zinc-950" />
                    <span className="text-xs font-bold uppercase tracking-wide text-zinc-400 group-hover:text-emerald-400 transition-colors">Publish Immediately</span>
                  </label>}
              </div>
            </div>;
}
