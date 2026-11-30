import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";
const TabButton = ({
  label,
  isActive,
  onClick
}) => <button onClick={onClick} className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors duration-200
      ${isActive ? "text-orange-400 border-orange-500" : "text-zinc-500 border-transparent hover:text-zinc-300 hover:border-zinc-700"}`}>
    {label}
  </button>;
const ThemedTestCase = ({
  testCase,
  index
}) => <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-lg mb-3">
    <p className="font-semibold text-zinc-200 mb-3 text-sm">
      Case {index + 1}
    </p>
    <div className="text-zinc-400 text-xs space-y-3">
      <div>
        <p className="font-medium text-zinc-500 mb-1.5">Input</p>
        <pre className="whitespace-pre-wrap bg-zinc-950 p-2.5 rounded-md border border-zinc-800/80 text-zinc-300 font-mono text-xs leading-relaxed custom-scrollbar">
          {testCase.input?.replace(/\\n/g, "\n")}
        </pre>
      </div>
      <div>
        <p className="font-medium text-zinc-500 mb-1.5">Expected Output</p>
        <pre className="whitespace-pre-wrap bg-zinc-950 p-2.5 rounded-md border border-zinc-800/80 text-zinc-300 font-mono text-xs leading-relaxed custom-scrollbar">
          {testCase.expectedOutput?.replace(/\\n/g, "\n")}
        </pre>
      </div>
    </div>
  </div>;
const SubmissionStatus = ({
  result,
  isSubmitting
}) => {
  if (isSubmitting || result?.status === "Judging" || result?.status === "Pending") {
    return <div className="flex items-center gap-3 text-amber-500 font-semibold text-lg mb-4 mt-2">
        <div className="w-5 h-5 border-2 border-zinc-800 border-t-amber-500 rounded-full animate-spin"></div>
        <span>Evaluating Code...</span>
      </div>;
  }
  if (!result) {
    return <div className="flex items-center justify-center h-full min-h-[100px] text-zinc-500 text-sm font-medium">
        Run or Submit your code to see results...
      </div>;
  }
  if (result.status === "Accepted") {
    return <div className="flex items-center gap-2 text-emerald-500 font-bold text-2xl mb-4 mt-2">
        <FaCheckCircle /> <span>Accepted</span>
      </div>;
  }
  return <div className="flex items-center gap-2 text-orange-500 font-bold text-2xl mb-4 mt-2">
      <FaTimesCircle /> <span>{result.status}</span>
    </div>;
};
function ConsolePane({
  problemTestCases,
  submissionResult,
  isSubmitting,
  activeRightTab,
  setActiveRightTab
}) {
  return <div className="flex flex-col h-full bg-zinc-950 font-sans">
      
      <div className="flex-shrink-0 flex items-center border-b border-zinc-800 bg-zinc-950 px-2 pt-1">
        <TabButton label="Testcases" isActive={activeRightTab === "testcase"} onClick={() => setActiveRightTab("testcase")} />
        <TabButton label="Test Result" isActive={activeRightTab === "result"} onClick={() => setActiveRightTab("result")} />
      </div>

      
      <div className="flex-grow p-4 overflow-y-auto custom-scrollbar">
        
        
        {activeRightTab === "testcase" && <div className="animate-in fade-in duration-200">
            {problemTestCases && problemTestCases.length > 0 ? problemTestCases.map((tc, index) => <ThemedTestCase key={tc._id || index} testCase={tc} index={index} />) : <p className="text-zinc-500 italic text-sm">
                No sample test cases provided.
              </p>}
          </div>}

        
        {activeRightTab === "result" && <div className="animate-in fade-in duration-200">
            <SubmissionStatus result={submissionResult} isSubmitting={isSubmitting} />

            
            {!isSubmitting && submissionResult && submissionResult.results && <div className="space-y-3">
                {submissionResult.results.map((res, index) => <div key={index} className={`p-4 rounded-md border ${res.status === "Passed" ? "bg-emerald-500/10 border-emerald-500/20" : "bg-orange-500/10 border-orange-500/20"}`}>
                    <span className={`font-semibold text-sm ${res.status === "Passed" ? "text-emerald-400" : "text-orange-400"}`}>
                      Test Case {index + 1}: {res.status}
                    </span>
                    
                    {res.status !== "Passed" && <div className="mt-3 pt-3 border-t border-orange-500/20 space-y-3">
                        
                        {res.input && <div>
                            <p className="text-xs text-zinc-500 mb-1 font-medium">Input:</p>
                            <pre className="text-xs text-zinc-300 font-mono bg-zinc-950 p-2 rounded-md border border-zinc-800 whitespace-pre-wrap">
                              {res.input}
                            </pre>
                          </div>}
                        
                        
                        {res.expectedOutput && <div>
                            <p className="text-xs text-zinc-500 mb-1 font-medium">Expected Output:</p>
                            <pre className="text-xs text-emerald-400/80 font-mono bg-zinc-950 p-2 rounded-md border border-zinc-800 whitespace-pre-wrap">
                              {res.expectedOutput}
                            </pre>
                          </div>}

                        
                        {(res.output || res.actualOutput) && <div>
                            <p className="text-xs text-orange-400/80 mb-1 font-medium">Actual Output / Error:</p>
                            <pre className="text-xs text-orange-300 font-mono bg-orange-950/30 p-2 rounded-md border border-orange-900/30 whitespace-pre-wrap overflow-x-auto custom-scrollbar">
                              {res.actualOutput || res.output}
                            </pre>
                          </div>}
                      </div>}
                  </div>)}
              </div>}
          </div>}
      </div>
    </div>;
}
export default ConsolePane;
