import useInterviewRoomState from "../hooks/useInterviewRoomState.js";
import Header from "../components/InterviewRoom/Header.jsx";
import { lazy } from 'react';
const Whiteboard = lazy(() => import('../components/Whiteboard.jsx'));
import ProblemSelectionModal from "../components/ProblemSelectionModal.jsx";
import FloatingVideoContainer from "../components/FloatingVideoContainer.jsx";
import InterviewFooter from "../components/InterviewFooter.jsx";
import InterviewCodingWorkspace from "../components/InterviewCodingWorkspace.jsx";
import { FaPlus } from "react-icons/fa";
function InterviewRoom() {
  const {
    loading,
    problem,
    activeTab,
    handleRunCode,
    isRunning,
    isSubmitting,
    role,
    handleSubmit,
    setIsModalOpen,
    selectedLanguage,
    code,
    handleLanguageChange,
    handleEditorChange,
    setCode,
    submissionResult,
    socket,
    roomID,
    localStream,
    activeRemoteStream,
    isMuted,
    isVideoOff,
    hideVideoTiles,
    setActiveTab,
    secondsElapsed,
    toggleMute,
    toggleVideo,
    setHideVideoTiles,
    handleLeave,
    isModalOpen
  } = useInterviewRoomState();
  if (loading) {
    return <div className="flex flex-col items-center justify-center min-h-screen bg-zinc-950 space-y-4 font-sans">
        <div className="w-12 h-12 border-4 border-zinc-800 border-t-orange-600 rounded-full animate-spin"></div>
        <p className="text-zinc-400 text-sm font-medium">
          Preparing Workspace...
        </p>
      </div>;
  }
  return <div className="flex flex-col w-full h-screen bg-zinc-950 text-zinc-300 overflow-hidden font-sans">
      
      <Header problem={problem} activeTab={activeTab} handleRunCode={handleRunCode} isRunning={isRunning} isSubmitting={isSubmitting} role={role} handleSubmit={handleSubmit} setIsModalOpen={setIsModalOpen} />

      
      <main className="flex-1 min-h-0 relative">
        
        
        {activeTab === "coding" && !problem && <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-950">
            <h1 className="text-2xl font-bold text-zinc-100 tracking-tight mb-2">
              Interview Lobby
            </h1>
            {role === "interviewer" ? <button onClick={() => setIsModalOpen(true)} className="mt-4 flex items-center gap-2 px-5 py-2.5 bg-orange-500 text-zinc-950 font-semibold rounded-md hover:bg-orange-500 transition-colors  text-sm">
                <FaPlus size={12} /> Select First Problem
              </button> : <p className="text-zinc-500 italic text-sm animate-pulse mt-4">
                Waiting for interviewer to select a problem...
              </p>}
          </div>}

        
        {activeTab === "coding" && problem && <InterviewCodingWorkspace problem={problem} selectedLanguage={selectedLanguage} code={code} handleLanguageChange={handleLanguageChange} handleEditorChange={handleEditorChange} setCode={setCode} submissionResult={submissionResult} isRunning={isRunning} isSubmitting={isSubmitting} />}

        
        {activeTab === "whiteboard" && socket.current && <Whiteboard socket={socket.current} roomID={roomID} />}

        
        <FloatingVideoContainer localStream={localStream} remoteStream={activeRemoteStream} isLocalMuted={isMuted} isLocalVideoOff={isVideoOff} hidden={hideVideoTiles} />
      </main>

      
      <InterviewFooter activeTab={activeTab} onTabChange={tab => {
      setActiveTab(tab);
      socket.current?.emit("tab-change", {
        roomID,
        tab
      });
    }} secondsElapsed={secondsElapsed} isMuted={isMuted} isVideoOff={isVideoOff} hideVideoTiles={hideVideoTiles} onToggleMute={toggleMute} onToggleVideo={toggleVideo} onToggleHideVideoTiles={() => setHideVideoTiles(!hideVideoTiles)} onLeave={handleLeave} />

      
      <ProblemSelectionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onProblemSelect={probObj => {
      socket.current?.emit("select-problem", {
        roomID,
        problemId: probObj._id || probObj
      });
    }} />
    </div>;
}
export default InterviewRoom;
