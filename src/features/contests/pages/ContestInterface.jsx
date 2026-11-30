import useContestInterfaceState from "../hooks/useContestInterfaceState.js";
import RightPaneEditorTop from "../components/ContestInterface/RightPaneEditorTop.jsx";
import ContestHeader from "../components/ContestHeader.jsx";
import ProblemDescription from "../../problems/components/ProblemDescription.jsx";
import { LoadingSpinner } from "../components/ContestInterface/LoadingSpinner.jsx";
export default function ContestInterface() {
  const {
    loading,
    error,
    problem,
    contest,
    containerRef,
    problemSlug,
    handleRun,
    handleSubmit,
    isRunning,
    isSubmitting,
    runStatusText,
    leftPaneWidth,
    activeLeftTab,
    setActiveLeftTab,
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
  } = useContestInterfaceState();
  if (loading) return <LoadingSpinner />;
  if (error || !problem || !contest) return <div className="text-zinc-500 text-center p-10 font-medium bg-zinc-950 min-h-screen">Problem not found or Contest unavailable.</div>;
  return <div ref={containerRef} className="coding-workspace flex flex-col h-screen bg-zinc-950 text-zinc-300 overflow-hidden font-sans selection:bg-orange-500/30">
      
      
      <ContestHeader contest={contest} currentProblemSlug={problemSlug} totalProblems={contest.problems?.length || 0} handleRun={handleRun} handleSubmit={handleSubmit} isRunning={isRunning} isSubmitting={isSubmitting} runStatusText={runStatusText} />

      
      <div className="workspace-panes flex flex-1 min-h-0 overflow-hidden bg-zinc-950 p-1 gap-1">
        
        
        <div className="workspace-description flex flex-col h-full bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden  relative z-10" style={{
        width: `${leftPaneWidth}%`
      }}>
          
          <ProblemDescription problem={problem} slug={problem.slug} activeLeftTab={activeLeftTab} setActiveLeftTab={setActiveLeftTab} submissions={submissions} loadingSubmissions={loadingSubmissions} setSubmissions={setSubmissions} setLoadingSubmissions={setLoadingSubmissions} isContestMode={true} />
        </div>

        
        <div onMouseDown={handleMouseDownHorizontal} className="workspace-divider w-1.5 h-full bg-zinc-950 border-x border-zinc-900 hover:bg-zinc-800 cursor-col-resize transition-colors z-20 flex items-center justify-center shrink-0 group">
          <div className="h-8 w-0.5 bg-zinc-700 group-hover:bg-orange-500 transition-colors rounded-full"></div>
        </div>

        
        <RightPaneEditorTop rightPaneRef={rightPaneRef} leftPaneWidth={leftPaneWidth} editorPaneHeight={editorPaneHeight} problem={problem} selectedLanguage={selectedLanguage} code={code} handleLanguageChange={handleLanguageChange} handleEditorChange={handleEditorChange} resetCode={resetCode} handleMouseDownVertical={handleMouseDownVertical} toggleConsole={toggleConsole} submissionResult={submissionResult} isSubmitting={isSubmitting} isRunning={isRunning} activeConsoleTab={activeConsoleTab} setActiveConsoleTab={setActiveConsoleTab} />
      </div>

    </div>;
}
