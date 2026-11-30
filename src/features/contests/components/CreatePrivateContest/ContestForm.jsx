import { FaSave } from "react-icons/fa";
export default function ContestForm({
  handleSubmit,
  ContestInput,
  formData,
  handleInputChange,
  ContestTextarea,
  ContestSelect,
  hours,
  minutes,
  loadingProblems,
  LoadingSpinner,
  ProblemSelector,
  allProblems,
  selectedProblems,
  handleAddProblem,
  handleRemoveProblem,
  loading,
  buttonStyle
}) {
  return <div className="min-h-screen bg-zinc-950 text-zinc-300 pt-28 pb-20 px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-semibold text-white 
                                            text-center">
            Create Private Contest
          </h1>
          <p className="text-center text-zinc-200 mb-8 text-sm">
            Host your own arena. Premium features enabled.
          </p>

          <form onSubmit={handleSubmit} className="bg-zinc-950 border border-orange-800/60 rounded-xl p-6 ">
            
            <ContestInput id="title" label="Contest Name" value={formData.title} onChange={handleInputChange} required placeholder="e.g. Saturday Night Code" />
            <ContestTextarea id="description" label="Rules / Description" value={formData.description} onChange={handleInputChange} required placeholder="Describe the rules..." />

            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <ContestInput type="date" id="startDate" label="Start Date" value={formData.startDate} onChange={handleInputChange} required />
                <div className="flex gap-2">
                  <ContestSelect id="startTimeHour" label="Hour" value={formData.startTimeHour} onChange={handleInputChange}>
                    {hours.map(h => <option key={h} value={h}>
                        {h}
                      </option>)}
                  </ContestSelect>
                  <ContestSelect id="startTimeMinute" label="Min" value={formData.startTimeMinute} onChange={handleInputChange}>
                    {minutes.map(m => <option key={m} value={m}>
                        {m}
                      </option>)}
                  </ContestSelect>
                </div>
              </div>
              <div>
                <ContestInput type="date" id="endDate" label="End Date" value={formData.endDate} onChange={handleInputChange} required />
                <div className="flex gap-2">
                  <ContestSelect id="endTimeHour" label="Hour" value={formData.endTimeHour} onChange={handleInputChange}>
                    {hours.map(h => <option key={h} value={h}>
                        {h}
                      </option>)}
                  </ContestSelect>
                  <ContestSelect id="endTimeMinute" label="Min" value={formData.endTimeMinute} onChange={handleInputChange}>
                    {minutes.map(m => <option key={m} value={m}>
                        {m}
                      </option>)}
                  </ContestSelect>
                </div>
              </div>
            </div>

            
            <div className="border-t border-orange-900/50 pt-6 mt-2">
              {loadingProblems ? <LoadingSpinner /> : <ProblemSelector allProblems={allProblems} selectedProblems={selectedProblems} onAdd={handleAddProblem} onRemove={handleRemoveProblem} />}
            </div>

            
            <div className="mt-8 pt-6 border-t border-orange-900/50">
              <button type="submit" disabled={loading || loadingProblems} className={buttonStyle}>
                {loading ? "Creating Arena..." : <>
                    <FaSave className="inline mr-2" /> Create & Get Code
                  </>}
              </button>
            </div>
          </form>
        </div>
      </div>;
}
