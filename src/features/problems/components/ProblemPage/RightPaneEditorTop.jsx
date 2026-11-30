import CodeEditorPane from "../CodeEditorPane.jsx";
import { FaAngleDown, FaAngleUp, FaArrowsAltV } from "react-icons/fa";
import ConsolePane from "../ConsolePane.jsx";
export default function RightPaneEditorTop({
  rightPaneRef,
  leftPaneWidth,
  editorPaneHeight,
  problem,
  selectedLanguage,
  code,
  handleLanguageChange,
  handleEditorChange,
  resetCode,
  handleMouseDownVertical,
  toggleConsole,
  submissionResult,
  isSubmitting,
  isRunning,
  handleSubmit,
  handleRun,
  activeConsoleTab,
  setActiveConsoleTab
}) {
  return <div ref={rightPaneRef} className="workspace-editor flex flex-col h-full overflow-hidden gap-1" style={{
    width: `calc(${100 - leftPaneWidth}% - 8px)`
  }}>
          
          <div className="flex flex-col bg-[#1e1e1e] border border-zinc-800 rounded-lg  overflow-hidden transition-all duration-200" style={{
      height: editorPaneHeight === 100 ? "calc(100% - 40px)" : `${editorPaneHeight}%`,
      display: editorPaneHeight === 0 ? "none" : "flex"
    }}>
            <CodeEditorPane problem={problem} selectedLanguage={selectedLanguage} code={code} handleLanguageChange={handleLanguageChange} handleEditorChange={handleEditorChange} resetCode={resetCode} />
          </div>

          
          <div onMouseDown={handleMouseDownVertical} className="h-[36px] shrink-0 w-full bg-zinc-900 border border-zinc-800 rounded-lg flex justify-between items-center px-4 cursor-row-resize z-10 group  select-none" title="Drag to resize console">
            <div className="flex items-center gap-2 text-xs font-bold text-zinc-400 uppercase tracking-wide group-hover:text-zinc-300 transition-colors">
              <span className="w-8 h-[3px] bg-zinc-700 rounded-full group-hover:bg-orange-500 transition-colors mr-2"></span>
              Console
            </div>

            
            <div className="flex items-center gap-1 text-zinc-500">
              {editorPaneHeight < 100 && <button title="Minimize Console" onClick={e => {
          e.stopPropagation();
          toggleConsole("hide");
        }} className="p-1 hover:text-zinc-200 hover:bg-zinc-800 rounded transition-colors">
                  <FaAngleDown size={14} />
                </button>}
              {editorPaneHeight > 0 && editorPaneHeight < 100 && <button title="Maximize Console" onClick={e => {
          e.stopPropagation();
          toggleConsole("full");
        }} className="p-1 hover:text-zinc-200 hover:bg-zinc-800 rounded transition-colors">
                  <FaAngleUp size={14} />
                </button>}
              {(editorPaneHeight === 0 || editorPaneHeight === 100) && <button title="Restore Split" onClick={e => {
          e.stopPropagation();
          toggleConsole("restore");
        }} className="p-1 hover:text-zinc-200 hover:bg-zinc-800 rounded transition-colors">
                  <FaArrowsAltV size={12} />
                </button>}
            </div>
          </div>

          
          <div className="flex flex-col bg-zinc-900 border border-zinc-800 rounded-lg  overflow-hidden transition-all duration-200" style={{
      height: editorPaneHeight === 0 ? "calc(100% - 40px)" : `calc(${100 - editorPaneHeight}% - 40px)`,
      display: editorPaneHeight === 100 ? "none" : "flex"
    }}>
            <ConsolePane problemTestCases={problem.testCases} submissionResult={submissionResult} isSubmitting={isSubmitting || isRunning} handleSubmit={handleSubmit} handleRun={handleRun} activeRightTab={activeConsoleTab} setActiveRightTab={setActiveConsoleTab} />
          </div>
        </div>;
}
