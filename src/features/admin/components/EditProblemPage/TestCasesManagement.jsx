import { FaTrashAlt, FaPlus } from "react-icons/fa";
export default function TestCasesManagement({
  cardStyle,
  testCases,
  handleDeleteTestCase,
  saving,
  buttonDangerStyle,
  TextArea,
  newTestCase,
  handleNewTestCaseChange,
  handleAddTestCase,
  buttonSecondaryStyle
}) {
  return <div className={cardStyle}>
              <div className="flex items-center justify-between mb-6 border-b border-zinc-800/80 pb-3">
                <h2 className="text-sm font-bold text-zinc-100 uppercase tracking-wide">Live Test Cases ({testCases.length})</h2>
              </div>
              
              
              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 mb-8 custom-scrollbar">
                {testCases.map((tc, index) => <div key={tc._id} className="p-4 bg-zinc-950 border border-zinc-800 rounded-lg flex justify-between items-start gap-4 ">
                    <div className="flex-grow space-y-3 overflow-hidden">
                      <p className="text-xs font-bold text-zinc-400 uppercase tracking-wide">
                        Case #{index + 1} {tc.isSample && <span className="text-emerald-500 ml-2">(Sample)</span>}
                      </p>
                      <div>
                        <p className="text-xs font-bold text-zinc-600 uppercase tracking-wide mb-1">Input</p>
                        <pre className="whitespace-pre-wrap bg-zinc-900 p-2 rounded border border-zinc-800/50 text-zinc-300 text-xs font-mono">{tc.input}</pre>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-zinc-600 uppercase tracking-wide mb-1">Output</p>
                        <pre className="whitespace-pre-wrap bg-zinc-900 p-2 rounded border border-zinc-800/50 text-zinc-300 text-xs font-mono">{tc.expectedOutput}</pre>
                      </div>
                    </div>
                    <button type="button" onClick={() => handleDeleteTestCase(tc._id)} disabled={saving} className={buttonDangerStyle} title="Delete Test Case">
                      <FaTrashAlt size={14} />
                    </button>
                  </div>)}
                {testCases.length === 0 && <div className="p-8 border border-dashed border-zinc-800 rounded-lg text-center">
                    <p className="text-zinc-500 text-sm">No test cases added yet.</p>
                  </div>}
              </div>

              
              <div className="bg-zinc-950/50 p-5 rounded-lg border border-zinc-800">
                <h3 className="text-xs font-bold text-zinc-100 mb-4 uppercase tracking-wide flex items-center gap-2">
                  <FaPlus className="text-emerald-500" /> Add New Test Case
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <TextArea id="new-input" name="input" label="Raw Input (One Param per Line)" value={newTestCase.input} onChange={handleNewTestCaseChange} rows={3} placeholder={`[2,7,11,15]\n9`} />
                  <TextArea id="new-output" name="expectedOutput" label="Expected Output" value={newTestCase.expectedOutput} onChange={handleNewTestCaseChange} rows={3} placeholder="[0,1]" />
                </div>
                
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" name="isSample" checked={newTestCase.isSample} onChange={handleNewTestCaseChange} className="w-3.5 h-3.5 rounded bg-zinc-900 border-zinc-700 text-emerald-500 focus:ring-emerald-500 focus:ring-offset-zinc-950" />
                    <span className="text-xs font-bold uppercase tracking-wide text-zinc-500 group-hover:text-emerald-400 transition-colors">Mark as Sample</span>
                  </label>
                  <button type="button" onClick={handleAddTestCase} disabled={saving} className={buttonSecondaryStyle}>
                    {saving ? "Adding..." : "Add to Library"}
                  </button>
                </div>
              </div>
            </div>;
}
