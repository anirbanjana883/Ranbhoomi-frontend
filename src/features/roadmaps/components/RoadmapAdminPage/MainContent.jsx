import { FaBars, FaArrowLeft, FaPlus, FaLayerGroup, FaFolderOpen, FaChevronDown, FaChevronRight, FaEdit, FaTrash, FaFileAlt, FaCode, FaExternalLinkAlt } from "react-icons/fa";
export default function MainContent({
  setSidebarOpen,
  navigate,
  roadmapData,
  openModal,
  selectedId,
  expandedTopics,
  setExpandedTopics,
  IconBtn,
  handleDelete,
  expandedSubs,
  setExpandedSubs,
  DIFF_STYLES
}) {
  return <div className="flex-1 flex flex-col min-w-0">

          
          <div className="shrink-0 h-14 px-4 sm:px-6 border-b border-zinc-800 bg-zinc-950/95  flex items-center justify-between gap-4 z-20">
            <div className="flex items-center gap-3 min-w-0">
              
              <button className="lg:hidden w-8 h-8 flex items-center justify-center rounded-md text-zinc-500 hover:text-zinc-200 hover:bg-zinc-800 transition-colors" onClick={() => setSidebarOpen(true)}>
                <FaBars size={14} />
              </button>

              
              <button onClick={() => navigate(-1)} className="w-8 h-8 flex items-center justify-center rounded-md text-zinc-500 hover:text-zinc-200 hover:bg-zinc-800 transition-colors shrink-0" title="Go back">
                <FaArrowLeft size={13} />
              </button>

              <div className="w-px h-5 bg-zinc-800 shrink-0" />

              {roadmapData ? <div className="min-w-0">
                  <h1 className="text-sm font-bold text-zinc-100 truncate">{roadmapData.sheet.title}</h1>
                  <p className="text-xs text-zinc-600 font-mono hidden sm:block">{roadmapData.sheet.id}</p>
                </div> : <h1 className="text-sm font-bold text-zinc-500">Select a roadmap</h1>}
            </div>

            {roadmapData && <button onClick={() => openModal('add', 'topic')} className="shrink-0 flex items-center gap-2 px-3 py-2 bg-zinc-800 border border-zinc-700 text-xs font-bold text-white rounded-lg hover:bg-zinc-700 transition-colors">
                <FaPlus size={9} />
                <span className="hidden sm:inline">Add Topic</span>
                <span className="sm:hidden">Topic</span>
              </button>}
          </div>

          
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {!selectedId || !roadmapData ? <div className="flex flex-col items-center justify-center h-full gap-4 text-zinc-700 px-4">
                <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                  <FaLayerGroup size={24} className="text-zinc-700" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-zinc-500">No roadmap selected</p>
                  <p className="text-xs text-zinc-700 mt-1">
                    <span className="lg:hidden">Tap ☰ to open the menu and </span>
                    <span className="hidden lg:inline">Use the sidebar to </span>
                    select or create a roadmap
                  </p>
                </div>
              </div> : <div className="p-4 sm:p-6 max-w-4xl mx-auto space-y-3 pb-20">

                {roadmapData.sheet.topicOrder?.length === 0 && <div className="text-center py-16 border border-dashed border-zinc-800 rounded-xl">
                    <FaFolderOpen size={28} className="mx-auto mb-3 text-zinc-800" />
                    <p className="text-sm text-zinc-600">No topics yet</p>
                    <button onClick={() => openModal('add', 'topic')} className="mt-3 text-xs text-orange-400 hover:text-orange-300 transition-colors font-medium">
                      + Add your first topic
                    </button>
                  </div>}

                {roadmapData.sheet.topicOrder?.map(topicId => {
          const topic = roadmapData.topics[topicId];
          if (!topic) return null;
          const isTopicOpen = expandedTopics[topicId];
          return <div key={topicId} className="border border-zinc-800 rounded-xl overflow-hidden hover:border-zinc-700 transition-colors">

                      
                      <div className="flex items-center justify-between px-3 sm:px-4 py-3 bg-zinc-900/60">
                        <button onClick={() => setExpandedTopics(p => ({
                ...p,
                [topicId]: !p[topicId]
              }))} className="flex items-center gap-2.5 min-w-0 flex-1 text-left">
                          <div className="w-6 h-6 flex items-center justify-center shrink-0 text-zinc-500">
                            {isTopicOpen ? <FaChevronDown size={11} /> : <FaChevronRight size={11} />}
                          </div>
                          <div className="w-6 h-6 rounded-md bg-zinc-800 flex items-center justify-center shrink-0">
                            <FaFolderOpen size={11} className="text-zinc-400" />
                          </div>
                          <span className="text-sm font-bold text-zinc-200 truncate">{topic.title}</span>
                          <span className="shrink-0 text-xs font-mono text-zinc-600 hidden sm:inline">
                            {topic.subTopicOrder?.length || 0} subs
                          </span>
                        </button>

                        <div className="flex items-center gap-1 shrink-0 ml-2">
                          <button onClick={() => openModal('add', 'subTopic', topicId)} className="flex items-center gap-1 px-2 py-1 text-xs font-bold uppercase tracking-wide text-emerald-500 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-md transition-colors">
                            <FaPlus size={8} />
                            <span className="hidden sm:inline">Subtopic</span>
                          </button>
                          <div className="w-px h-4 bg-zinc-800 mx-0.5" />
                          <IconBtn blue onClick={() => openModal('edit', 'topic', null, topic)}>
                            <FaEdit size={11} />
                          </IconBtn>
                          <IconBtn danger onClick={() => handleDelete('topic', topicId, null)}>
                            <FaTrash size={11} />
                          </IconBtn>
                        </div>
                      </div>

                      
                      {isTopicOpen && <div className="p-2 sm:p-3 space-y-2 border-t border-zinc-800/60 slide-in">

                          {topic.subTopicOrder?.length === 0 && <p className="text-xs text-zinc-700 italic px-2 py-1">No subtopics yet.</p>}

                          {topic.subTopicOrder?.map(subId => {
                const sub = roadmapData.subTopics[subId];
                if (!sub) return null;
                const isSubOpen = expandedSubs[subId];
                return <div key={subId} className="ml-3 sm:ml-6 border border-zinc-800/50 rounded-lg overflow-hidden bg-zinc-950/60">

                                
                                <div className="flex items-center justify-between px-3 py-2.5 bg-zinc-900/30">
                                  <button onClick={() => setExpandedSubs(p => ({
                      ...p,
                      [subId]: !p[subId]
                    }))} className="flex items-center gap-2 min-w-0 flex-1 text-left">
                                    <span className="text-zinc-600 shrink-0">
                                      {isSubOpen ? <FaChevronDown size={9} /> : <FaChevronRight size={9} />}
                                    </span>
                                    <FaFileAlt size={10} className="text-zinc-600 shrink-0" />
                                    <span className="text-sm font-semibold text-zinc-300 truncate">{sub.title}</span>
                                    <span className="shrink-0 text-xs font-mono text-zinc-700 hidden sm:inline">
                                      {sub.questionOrder?.length || 0}q
                                    </span>
                                  </button>

                                  <div className="flex items-center gap-1 shrink-0 ml-2">
                                    <button onClick={() => openModal('add', 'question', subId)} className="flex items-center gap-1 px-2 py-1 text-xs font-bold uppercase tracking-wide text-orange-500 hover:text-orange-400 hover:bg-orange-500/10 rounded-md transition-colors">
                                      <FaPlus size={8} />
                                      <span className="hidden sm:inline">Question</span>
                                    </button>
                                    <div className="w-px h-3 bg-zinc-800 mx-0.5" />
                                    <IconBtn blue onClick={() => openModal('edit', 'subTopic', topicId, sub)}>
                                      <FaEdit size={10} />
                                    </IconBtn>
                                    <IconBtn danger onClick={() => handleDelete('subTopic', subId, topicId)}>
                                      <FaTrash size={10} />
                                    </IconBtn>
                                  </div>
                                </div>

                                
                                {isSubOpen && <div className="border-t border-zinc-800/40 divide-y divide-zinc-800/30 slide-in">
                                    {sub.questionOrder?.length === 0 && <p className="text-xs text-zinc-700 italic px-4 py-3">No questions yet.</p>}
                                    {sub.questionOrder?.map(qId => {
                      const q = roadmapData.questions[qId];
                      if (!q) return null;
                      return <div key={qId} className="flex items-center justify-between px-3 sm:px-4 py-2.5 hover:bg-zinc-900/40 transition-colors group">
                                          
                                          <div className="flex items-center gap-2.5 min-w-0">
                                            <FaCode size={11} className="text-zinc-700 shrink-0" />
                                            <span className="text-sm text-zinc-400 truncate group-hover:text-zinc-200 transition-colors">
                                              {q.title}
                                            </span>
                                            <span className={`shrink-0 text-xs px-1.5 py-0.5 rounded border uppercase tracking-wide font-bold hidden sm:inline ${DIFF_STYLES[q.difficulty] || DIFF_STYLES.Medium}`}>
                                              {q.difficulty || 'Medium'}
                                            </span>
                                          </div>

                                          
                                          <div className="flex items-center gap-1 shrink-0 ml-2 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                                            {q.link && <a href={q.link} target="_blank" rel="noreferrer" className="w-7 h-7 flex items-center justify-center rounded-md text-zinc-600 hover:text-blue-400 hover:bg-blue-500/10 transition-colors">
                                                <FaExternalLinkAlt size={10} />
                                              </a>}
                                            <IconBtn blue onClick={() => openModal('edit', 'question', subId, q)}>
                                              <FaEdit size={10} />
                                            </IconBtn>
                                            <IconBtn danger onClick={() => handleDelete('question', qId, subId)}>
                                              <FaTrash size={10} />
                                            </IconBtn>
                                          </div>
                                        </div>;
                    })}
                                  </div>}
                              </div>;
              })}
                        </div>}
                    </div>;
        })}
              </div>}
          </div>
        </div>;
}
