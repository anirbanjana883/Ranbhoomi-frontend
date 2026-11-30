import { FaArrowLeft, FaSave } from "react-icons/fa";
export default function MainContentArea({
  navigate,
  handleSubmit,
  FormInput,
  formData,
  handleInputChange,
  FormTextarea,
  FormSelect,
  hours,
  minutes,
  loadingProblems,
  ProblemSelector,
  allProblems,
  selectedProblems,
  handleAddProblem,
  handleRemoveProblem,
  saving
}) {
  return <main className="pt-24 px-4 sm:px-6 lg:px-8 pb-20 max-w-7xl mx-auto">
        
        
        <div className="mb-8">
          <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-zinc-500 hover:text-zinc-300 transition-colors mb-4 text-sm font-medium">
            <FaArrowLeft size={12} /> Back
          </button>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-100 mb-2">
            Edit Official Arena
          </h1>
          <p className="text-zinc-400 text-sm max-w-2xl">
            Modify the timeline or repository questions for this contest. Note: You cannot edit a contest once it goes live.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            
            
            <div className="lg:col-span-7 bg-zinc-900 border border-zinc-800 rounded-xl p-6 sm:p-8 ">
              <h2 className="text-lg font-bold text-zinc-100 mb-6 border-b border-zinc-800/60 pb-3">
                Arena Settings
              </h2>
              
              <FormInput id="title" name="title" label="Contest Title" value={formData.title} onChange={handleInputChange} required placeholder="e.g., Weekly Algorithms Tournament #1" />
              
              <FormTextarea id="description" name="description" label="Rules & Overview" value={formData.description} onChange={handleInputChange} required rows={5} placeholder="Enter details, rules, or prizes about the contest..." />

              <div className="mt-8 border-t border-zinc-800/60 pt-6">
                <h3 className="text-sm font-semibold text-zinc-200 mb-4">Timeline Configuration</h3>
                
                
                <div className="flex flex-col sm:flex-row gap-4 mb-5">
                  <div className="flex-1">
                    <FormInput id="startDate" name="startDate" label="Start Date" type="date" value={formData.startDate} onChange={handleInputChange} required />
                  </div>
                  <div className="flex-1 grid grid-cols-2 gap-3">
                    <FormSelect id="startTimeHour" name="startTimeHour" label="Start Hour" value={formData.startTimeHour} onChange={handleInputChange} required>
                      {hours.map(h => <option key={`sh-${h}`} value={h}>{h}</option>)}
                    </FormSelect>
                    <FormSelect id="startTimeMinute" name="startTimeMinute" label="Start Min" value={formData.startTimeMinute} onChange={handleInputChange} required>
                      {minutes.map(m => <option key={`sm-${m}`} value={m}>{m}</option>)}
                    </FormSelect>
                  </div>
                </div>
                
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    <FormInput id="endDate" name="endDate" label="End Date" type="date" value={formData.endDate} onChange={handleInputChange} required />
                  </div>
                  <div className="flex-1 grid grid-cols-2 gap-3">
                    <FormSelect id="endTimeHour" name="endTimeHour" label="End Hour" value={formData.endTimeHour} onChange={handleInputChange} required>
                      {hours.map(h => <option key={`eh-${h}`} value={h}>{h}</option>)}
                    </FormSelect>
                    <FormSelect id="endTimeMinute" name="endTimeMinute" label="End Min" value={formData.endTimeMinute} onChange={handleInputChange} required>
                      {minutes.map(m => <option key={`em-${m}`} value={m}>{m}</option>)}
                    </FormSelect>
                  </div>
                </div>
              </div>
            </div>

            
            <div className="lg:col-span-5 flex flex-col gap-6">
              
              
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 sm:p-8  flex-1 flex flex-col lg:h-[550px]">
                <h2 className="text-lg font-bold text-zinc-100 mb-6 border-b border-zinc-800/60 pb-3">
                  Problem Repository
                </h2>
                
                {loadingProblems ? <div className="flex-1 flex flex-col items-center justify-center text-zinc-500">
                    <div className="w-6 h-6 border-2 border-zinc-700 border-t-orange-500 rounded-full animate-spin mb-3"></div>
                    <span className="text-xs font-medium uppercase tracking-wide">Loading DB...</span>
                  </div> : <ProblemSelector allProblems={allProblems} selectedProblems={selectedProblems} onAdd={handleAddProblem} onRemove={handleRemoveProblem} />}
              </div>

              
              <button type="submit" disabled={saving || loadingProblems} className="w-full flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-500 text-zinc-950 font-semibold rounded-xl py-4 transition-colors  disabled:opacity-50 disabled:cursor-not-allowed text-base">
                {saving ? <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Saving Changes...
                  </> : <>
                    <FaSave /> Update Arena
                  </>}
              </button>
            </div>
            
          </div>
        </form>
      </main>;
}
