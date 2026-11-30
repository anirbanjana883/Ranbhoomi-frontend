import { FaEyeSlash, FaSave } from "react-icons/fa";
export default function ContestEditorForm({
  Field,
  formData,
  handleChange,
  inputCls,
  selectStyle,
  hours,
  minutes,
  selectedProblems,
  loadingProblems,
  ProblemSelector,
  allProblems,
  setSelectedProblems,
  handleSubmit,
  loading
}) {
  return <div className="flex-1 min-h-0 flex flex-col lg:flex-row gap-0">

        
        <div className="lg:w-[420px] xl:w-[460px] shrink-0 flex flex-col border-b lg:border-b-0 lg:border-r border-zinc-800 overflow-y-auto custom-scrollbar">
          <div className="p-4 sm:p-6 space-y-6">

            
            <div>
              <p className="text-xs uppercase tracking-wide font-bold text-zinc-100 mb-4 flex items-center gap-2">
                <span className="w-1 h-3 bg-orange-500 rounded-full inline-block" />
                Contest Details
              </p>
              <div className="space-y-3">
                <Field label="Contest Title">
                  <input type="text" name="title" value={formData.title} onChange={handleChange} required placeholder="e.g. Weekly Tournament #1" className={inputCls} />
                </Field>
                <Field label="Description & Rules">
                  <textarea name="description" value={formData.description} onChange={handleChange} required rows={4} placeholder="Enter rules, prizes, or contest details…" className={inputCls + " resize-none leading-relaxed"} />
                </Field>
              </div>
            </div>

            
            <div>
              <p className="text-xs uppercase tracking-wide font-bold text-white-500 mb-4 flex items-center gap-2">
                <span className="w-1 h-3 bg-amber-500 rounded-full inline-block" />
                Schedule
              </p>

              
              <div className="mb-4">
                <p className="text-xs font-semibold text-zinc-400 mb-2.5">Start Time</p>
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-1">
                    <Field label="Date">
                      <input type="date" name="startDate" value={formData.startDate} onChange={handleChange} required className={inputCls} />
                    </Field>
                  </div>
                  <Field label="Hour">
                    <select name="startTimeHour" value={formData.startTimeHour} onChange={handleChange} className={inputCls + " appearance-none cursor-pointer"} style={selectStyle}>
                      {hours.map(h => <option key={h} value={h}>{h}</option>)}
                    </select>
                  </Field>
                  <Field label="Min">
                    <select name="startTimeMinute" value={formData.startTimeMinute} onChange={handleChange} className={inputCls + " appearance-none cursor-pointer"} style={selectStyle}>
                      {minutes.map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                  </Field>
                </div>
              </div>

              
              <div>
                <p className="text-xs font-semibold text-zinc-400 mb-2.5">End Time</p>
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-1">
                    <Field label="Date">
                      <input type="date" name="endDate" value={formData.endDate} onChange={handleChange} required className={inputCls} />
                    </Field>
                  </div>
                  <Field label="Hour">
                    <select name="endTimeHour" value={formData.endTimeHour} onChange={handleChange} className={inputCls + " appearance-none cursor-pointer"} style={selectStyle}>
                      {hours.map(h => <option key={h} value={h}>{h}</option>)}
                    </select>
                  </Field>
                  <Field label="Min">
                    <select name="endTimeMinute" value={formData.endTimeMinute} onChange={handleChange} className={inputCls + " appearance-none cursor-pointer"} style={selectStyle}>
                      {minutes.map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                  </Field>
                </div>
              </div>
            </div>
          </div>
        </div>

        
        <div className="flex-1 min-h-0 flex flex-col p-4 sm:p-6">

          
          <div className="shrink-0 flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <p className="text-xs uppercase tracking-wide font-bold text-white-500 flex items-center gap-2">
                <span className="w-1 h-3 bg-emerald-500 rounded-full inline-block" />
                Contest Problems
              </p>
              <span className="font-mono text-xs text-zinc-600">
                ({selectedProblems.length} selected)
              </span>
            </div>
            <span className="flex items-center gap-1.5 text-xs font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-1 rounded-lg">
              <FaEyeSlash size={9} /> Unpublished Only
            </span>
          </div>

          
          <div className="flex-1 min-h-0">
            {loadingProblems ? <div className="h-full flex items-center justify-center gap-3 border border-zinc-800 rounded-xl bg-zinc-900/40">
                <div className="w-4 h-4 border-2 border-zinc-700 border-t-orange-500 rounded-full animate-spin" />
                <span className="text-sm text-zinc-500">Loading problem repository…</span>
              </div> : <ProblemSelector allProblems={allProblems} selectedProblems={selectedProblems} onAdd={p => setSelectedProblems(prev => [...prev, p])} onRemove={id => setSelectedProblems(prev => prev.filter(p => p._id !== id))} />}
          </div>

          
          <div className="shrink-0 mt-4 lg:hidden">
            <button onClick={handleSubmit} disabled={loading || loadingProblems} className="w-full flex items-center justify-center gap-2 py-3 bg-orange-500 hover:bg-orange-500 text-zinc-950 text-sm font-bold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              {loading ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Creating…</> : <><FaSave size={13} /> Create Official Contest</>}
            </button>
          </div>
        </div>
      </div>;
}
