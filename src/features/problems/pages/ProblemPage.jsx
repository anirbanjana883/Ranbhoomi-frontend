import useProblemState from "../hooks/useProblemState.js";
import RightPaneEditorTop from "../components/ProblemPage/RightPaneEditorTop.jsx";
import TopNavbar from "../components/ProblemPage/TopNavbar.jsx";
import ProblemDescription from "../components/ProblemDescription.jsx";
import AIChatPanel from "../components/AIChatPanel.jsx";
import { LoadingSpinner } from "../components/ProblemPage/LoadingSpinner.jsx";
function ProblemPage() {
  const {
    loading,
    error,
    problem,
    containerRef,
    navigate,
    handleRun,
    isRunning,
    isSubmitting,
    runStatusText,
    handleSubmit,
    setShowAI,
    showAI,
    leftPaneWidth,
    activeProblemTab,
    setActiveProblemTab,
    submissions,
    loadingSubmissions,
    setSubmissions,
    setLoadingSubmissions,
    handleMouseDownHorizontal,
    rightPaneRef,
    editorPaneHeight,
    selectedLanguage,
    code,
    handleLanguageChange,
    handleEditorChange,
    resetCode,
    handleMouseDownVertical,
    toggleConsole,
    submissionResult,
    activeConsoleTab,
    setActiveConsoleTab
  } = useProblemState();
  if (loading) return <LoadingSpinner />;
  if (error || !problem) return <div className="text-zinc-400 text-center p-10 font-medium tracking-wide bg-zinc-950 min-h-screen">
        Problem not found
      </div>;
  const actionBtnStyle = "flex items-center gap-2 px-4 py-1.5 rounded-md font-semibold text-xs transition-colors duration-200 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed";
  const runBtnStyle = `${actionBtnStyle} bg-zinc-800 text-zinc-300 border border-zinc-700 hover:bg-zinc-700 hover:text-white`;
  const submitBtnStyle = `${actionBtnStyle} bg-orange-500 text-zinc-950 border border-transparent hover:bg-orange-500 `;
  return <div ref={containerRef} className="coding-workspace flex flex-col h-screen bg-zinc-950 text-zinc-300 overflow-hidden font-sans">
      
      <TopNavbar navigate={navigate} problem={problem} handleRun={handleRun} isRunning={isRunning} isSubmitting={isSubmitting} runBtnStyle={runBtnStyle} runStatusText={runStatusText} handleSubmit={handleSubmit} submitBtnStyle={submitBtnStyle} setShowAI={setShowAI} showAI={showAI} />

      
      <div className="workspace-panes flex flex-1 min-h-0 overflow-hidden bg-zinc-950 p-1 gap-1">
        
        <div className="workspace-description flex flex-col h-full bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden " style={{
        width: `${leftPaneWidth}%`
      }}>
          <ProblemDescription problem={problem} slug={problem.slug} activeLeftTab={activeProblemTab} setActiveLeftTab={setActiveProblemTab} submissions={submissions} loadingSubmissions={loadingSubmissions} setSubmissions={setSubmissions} setLoadingSubmissions={setLoadingSubmissions} isContestMode={false} />
        </div>

        
        <div onMouseDown={handleMouseDownHorizontal} className="workspace-divider w-2 h-full cursor-col-resize flex flex-col justify-center items-center group z-10 hover:bg-zinc-800/50 rounded transition-colors" title="Drag to resize panels">
          <div className="h-8 w-[3px] bg-zinc-700 rounded-full group-hover:bg-orange-500 transition-colors"></div>
        </div>

        
        <RightPaneEditorTop rightPaneRef={rightPaneRef} leftPaneWidth={leftPaneWidth} editorPaneHeight={editorPaneHeight} problem={problem} selectedLanguage={selectedLanguage} code={code} handleLanguageChange={handleLanguageChange} handleEditorChange={handleEditorChange} resetCode={resetCode} handleMouseDownVertical={handleMouseDownVertical} toggleConsole={toggleConsole} submissionResult={submissionResult} isSubmitting={isSubmitting} isRunning={isRunning} handleSubmit={handleSubmit} handleRun={handleRun} activeConsoleTab={activeConsoleTab} setActiveConsoleTab={setActiveConsoleTab} />
      </div>

      
      {showAI && <div className="absolute top-16 right-6 bottom-6 w-[min(400px,calc(100vw-32px))]  z-50 rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 flex flex-col">
          <AIChatPanel onClose={() => setShowAI(false)} problem={problem} userCode={code} />
        </div>}
    </div>;
}
export default ProblemPage;
