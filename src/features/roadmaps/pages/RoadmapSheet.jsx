import useRoadmapSheetState from "../hooks/useRoadmapSheetState.js";
import { FaSearch } from "react-icons/fa";
import SheetHeader from "../components/SheetHeader.jsx";
import FilterBar from "../components/FilterBar.jsx";
import TopicCard from "../components/TopicCard.jsx";
import { GLOBAL_STYLES } from "../data/RoadmapSheet/GLOBAL_STYLES.js";
export default function RoadmapSheet() {
  const {
    loading,
    data,
    activeTab,
    searchQuery,
    difficultyFilter,
    statusFilter,
    progressStats,
    setActiveTab,
    setSearchQuery,
    searchResults,
    searchFocused,
    setSearchFocused,
    handleSearchSelect,
    setDifficultyFilter,
    setStatusFilter,
    expandedTopics,
    toggleTopic,
    expandedSubtopics,
    toggleSubtopic,
    toggleSolve,
    togglePin,
    roadmapId
  } = useRoadmapSheetState();
  if (loading || !data) {
    return <div className="flex flex-col items-center justify-center h-screen bg-zinc-950 gap-4">
        <div className="relative w-12 h-12">
          <div className="w-12 h-12 border-2 border-zinc-800 rounded-full absolute" />
          <div className="w-12 h-12 border-2 border-t-orange-600 rounded-full animate-spin absolute" />
        </div>
        <p className="text-zinc-600 text-xs tracking-wide uppercase font-mono animate-pulse">
          Loading matrix…
        </p>
      </div>;
  }
  const {
    template,
    progress
  } = data;
  const isFiltering = activeTab !== "all" || searchQuery || difficultyFilter !== "All" || statusFilter !== "All";
  const buildSubTopics = topic => topic.subTopicOrder.map(subId => {
    const subTopic = template.subTopics[subId];
    if (!subTopic) return null;
    const visibleQuestions = subTopic.questionOrder.filter(qId => {
      const q = template.questions[qId];
      if (!q) return false;
      if (activeTab === "revision" && !progress.bookmarked[qId]) return false;
      if (difficultyFilter !== "All" && q.difficulty !== difficultyFilter) return false;
      if (statusFilter === "Solved" && !progress.solved[qId]) return false;
      if (statusFilter === "Unsolved" && progress.solved[qId]) return false;
      if (searchQuery && !q.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    });
    return {
      subId,
      subTopic,
      visibleQuestions
    };
  }).filter(Boolean);
  return <>
      <style>{GLOBAL_STYLES}</style>

      <div className="h-screen flex flex-col bg-zinc-950 text-zinc-300 font-sans overflow-hidden">
        <SheetHeader title={template.sheet.title} totalSolved={progressStats.totalSolved} totalQuestions={progressStats.totalQuestions} />

        <FilterBar activeTab={activeTab} setActiveTab={setActiveTab} searchQuery={searchQuery} setSearchQuery={setSearchQuery} searchResults={searchResults} searchFocused={searchFocused} setSearchFocused={setSearchFocused} onSearchSelect={handleSearchSelect} difficultyFilter={difficultyFilter} setDifficultyFilter={setDifficultyFilter} statusFilter={statusFilter} setStatusFilter={setStatusFilter} progressStats={progressStats} stats={progress.stats} />

        
        <div className="flex-1 overflow-y-auto custom-scrollbar px-4 sm:px-6 py-4">
          <div className="max-w-[1400px] mx-auto space-y-2.5 pb-24">
            {template.sheet.topicOrder?.map((topicId, idx) => {
            const topic = template.topics[topicId];
            if (!topic) return null;
            const subTopicsToRender = buildSubTopics(topic);
            const hasVisible = subTopicsToRender.some(s => s.visibleQuestions.length > 0);
            if (!hasVisible && isFiltering) return null;
            return <TopicCard key={topicId} topicId={topicId} topicIndex={idx} topic={topic} isExpanded={!!expandedTopics[topicId]} onToggle={() => toggleTopic(topicId)} expandedSubtopics={expandedSubtopics} onToggleSubtopic={toggleSubtopic} subTopicsToRender={subTopicsToRender} template={template} progress={progress} onToggleSolve={toggleSolve} onTogglePin={togglePin} roadmapId={roadmapId} />;
          })}

            
            {isFiltering && template.sheet.topicOrder?.every(topicId => {
            const topic = template.topics[topicId];
            if (!topic) return true;
            return !buildSubTopics(topic).some(s => s.visibleQuestions.length > 0);
          }) && <div className="text-center py-20">
                  <FaSearch size={28} className="mx-auto mb-4 text-zinc-800" />
                  <p className="text-base font-semibold text-zinc-600">
                    No problems match your filters
                  </p>
                  <p className="text-sm text-zinc-700 mt-1.5">
                    Try adjusting your search or clearing filters
                  </p>
                </div>}
          </div>
        </div>
      </div>
    </>;
}
