import { FaSave } from "react-icons/fa";
export default function ContestForm({
  handleSubmit,
  cardStyle,
  ContestInput,
  formData,
  handleInputChange,
  ContestTextarea,
  ContestSelect,
  hours,
  minutes,
  loadingProblems,
  ProblemSelector,
  allProblems,
  selectedProblems,
  handleAddProblem,
  handleRemoveProblem,
  saving,
  buttonStyle
}) {
  return <div className="min-h-screen bg-zinc-950 text-zinc-300 pt-28 px-4 pb-20">
                <div className="max-w-3xl mx-auto">
                    <h1 className="text-3xl sm:text-4xl font-semibold text-white mb-2 text-center ">
                        Edit Private Contest
                    </h1>
                    <p className="text-center text-zinc-500 mb-8 text-sm">Update your arena settings.</p>

                    <form onSubmit={handleSubmit} className={cardStyle}>
                        <ContestInput id="title" name="title" label="Contest Title" value={formData.title} onChange={handleInputChange} required />
                        <ContestTextarea id="description" name="description" label="Description" value={formData.description} onChange={handleInputChange} rows={5} required />

                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <ContestInput type="date" id="startDate" name="startDate" label="Start Date" value={formData.startDate} onChange={handleInputChange} required />
                                <div className="flex gap-2">
                                    <ContestSelect id="startTimeHour" name="startTimeHour" label="Hour" value={formData.startTimeHour} onChange={handleInputChange}>
                                        {hours.map(h => <option key={h} value={h}>{h}</option>)}
                                    </ContestSelect>
                                    <ContestSelect id="startTimeMinute" name="startTimeMinute" label="Min" value={formData.startTimeMinute} onChange={handleInputChange}>
                                        {minutes.map(m => <option key={m} value={m}>{m}</option>)}
                                    </ContestSelect>
                                </div>
                            </div>
                            <div>
                                <ContestInput type="date" id="endDate" name="endDate" label="End Date" value={formData.endDate} onChange={handleInputChange} required />
                                <div className="flex gap-2">
                                    <ContestSelect id="endTimeHour" name="endTimeHour" label="Hour" value={formData.endTimeHour} onChange={handleInputChange}>
                                        {hours.map(h => <option key={h} value={h}>{h}</option>)}
                                    </ContestSelect>
                                    <ContestSelect id="endTimeMinute" name="endTimeMinute" label="Min" value={formData.endTimeMinute} onChange={handleInputChange}>
                                        {minutes.map(m => <option key={m} value={m}>{m}</option>)}
                                    </ContestSelect>
                                </div>
                            </div>
                        </div>

                        
                        <div className="pt-4 border-t border-orange-800/30 mt-4">
                            {loadingProblems ? <div className="text-zinc-500 animate-pulse">Loading available problems...</div> : <ProblemSelector allProblems={allProblems} selectedProblems={selectedProblems} onAdd={handleAddProblem} onRemove={handleRemoveProblem} />}
                        </div>

                        
                        <div className="mt-8 pt-6 border-t border-orange-800/50">
                            <button type="submit" disabled={saving || loadingProblems} className={buttonStyle}>
                                {saving ? 'Saving Changes...' : <><FaSave className='inline mr-2' /> Update Contest</>}
                            </button>
                        </div>
                    </form>
                </div>
            </div>;
}
