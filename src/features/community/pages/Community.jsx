import useCommunityState from "../hooks/useCommunityState.js";
import CommunityFeed from "../components/Community/CommunityFeed.jsx";
import { FaArrowLeft, FaSearch, FaPlus, FaTimes, FaEdit } from 'react-icons/fa';
import { COMMUNITY_STYLES } from "../components/communityStyles.js";
import PostDetailModal from "../components/PostDetailModal.jsx";
import CreatePostModal from "../components/CreatePostModal.jsx";
import { SORTS } from "../components/Community/SORTS.jsx";
import { CommunitySidebar } from "../components/Community/CommunitySidebar.jsx";
import { EmptyState } from "../components/Community/EmptyState.jsx";
export default function Community() {
  const {
    navigate,
    handleSearch,
    searchInput,
    setSearchInput,
    appliedSearch,
    clearSearch,
    openNewPost,
    isSearchMode,
    setSort,
    sort,
    loading,
    posts,
    userData,
    setSelectedPost,
    handleVote,
    handleDeletePost,
    canLoadMore,
    handleLoadMore,
    loadingMore,
    selectedPost,
    setPosts,
    showCreate,
    setShowCreate
  } = useCommunityState();
  return <>
      <style>{COMMUNITY_STYLES}</style>

      
      <div className="h-screen flex flex-col bg-zinc-950 text-zinc-300 font-sans overflow-hidden selection:bg-orange-500/30">

        
        <header className="shrink-0 h-16 px-4 sm:px-6 lg:px-8 bg-zinc-950 border-b border-zinc-800 z-20 flex items-center justify-between">
          <div className="flex items-center gap-4 min-w-0">
            <button onClick={() => navigate('/')} className="group flex items-center gap-2 text-zinc-400 font-semibold text-xs tracking-wider bg-zinc-900 border border-zinc-800 rounded-md py-1.5 px-3 transition-colors hover:border-zinc-700 hover:text-zinc-200 shrink-0">
              <FaArrowLeft size={10} className="group-hover:-translate-x-0.5 transition-transform" />
              <span className="uppercase hidden sm:inline font-mono font-bold">Home</span>
            </button>
            <div className="w-px h-5 bg-zinc-800 shrink-0 hidden sm:block" />
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base font-bold text-zinc-100 tracking-tight leading-none truncate">
                Ranbhoomi War Room
              </h1>
              <p className="text-xs uppercase tracking-wide font-bold text-orange-500 leading-none mt-1.5 hidden sm:block font-mono">
                Community · Discussions · Strategies
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            
            <form onSubmit={handleSearch} className="relative hidden md:block group">
              <FaSearch size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-orange-500 transition-colors" />
              <input value={searchInput} onChange={e => setSearchInput(e.target.value)} placeholder="Search discussions..." className="bg-zinc-900 border border-zinc-800 text-zinc-200 text-xs rounded-md pl-8 pr-8 py-2 w-56 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all placeholder:text-zinc-600" />
              {appliedSearch && <button type="button" onClick={clearSearch} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-orange-400 transition-colors">
                  <FaTimes size={10} />
                </button>}
            </form>

            <button onClick={openNewPost} className="flex items-center gap-2 px-4 py-2 bg-orange-500 hover:bg-orange-500 text-zinc-950 font-mono text-xs font-bold rounded-md transition-colors">
              <FaEdit size={12} /> <span className="hidden sm:inline">New Post</span>
            </button>
          </div>
        </header>

        
        <div className="shrink-0 bg-zinc-950 border-b border-zinc-800 px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-md p-1 gap-1 shrink-0">
            {SORTS.map(s => <button key={s.value} onClick={() => {
            if (!isSearchMode) setSort(s.value);
          }} disabled={isSearchMode} className={`flex items-center gap-1.5 px-4 py-1.5 rounded font-mono text-xs font-bold uppercase tracking-wide transition-all ${!isSearchMode && sort === s.value ? 'bg-zinc-800 text-zinc-100 border border-zinc-700 ' : 'text-zinc-500 border border-transparent hover:text-zinc-300 hover:bg-zinc-800/50 disabled:opacity-30 disabled:hover:bg-transparent'}`}>
                {s.icon}{s.label}
              </button>)}
          </div>

          
          <form onSubmit={handleSearch} className="flex md:hidden relative w-full max-w-[200px] ml-4">
            <FaSearch size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input value={searchInput} onChange={e => setSearchInput(e.target.value)} placeholder="Search..." className="w-full bg-zinc-900 border border-zinc-800 text-zinc-200 text-xs rounded-md pl-8 pr-3 py-2 focus:outline-none focus:border-orange-500 transition-colors" />
          </form>
        </div>

        
        <CommunityFeed isSearchMode={isSearchMode} appliedSearch={appliedSearch} clearSearch={clearSearch} loading={loading} posts={posts} EmptyState={EmptyState} openNewPost={openNewPost} userData={userData} setSelectedPost={setSelectedPost} handleVote={handleVote} handleDeletePost={handleDeletePost} canLoadMore={canLoadMore} handleLoadMore={handleLoadMore} loadingMore={loadingMore} CommunitySidebar={CommunitySidebar} />

        
        <button onClick={openNewPost} className="sm:hidden fixed bottom-6 right-5 w-14 h-14 bg-orange-500 hover:bg-orange-500 rounded-full flex items-center justify-center text-zinc-950  transition-transform active:scale-95 z-30">
          <FaPlus size={20} />
        </button>
      </div>

      
      {selectedPost && <PostDetailModal post={selectedPost} onClose={() => setSelectedPost(null)} currentUser={userData} onVotePost={(postId, voteType) => handleVote(postId, 'CommunityPost', voteType)} onPostDeleted={id => {
      setPosts(prev => prev.filter(p => p._id !== id));
      setSelectedPost(null);
    }} />}

      {showCreate && userData && <CreatePostModal onClose={() => setShowCreate(false)} onCreate={newPost => {
      if (sort === 'new') setPosts(prev => [newPost, ...prev]);
      setShowCreate(false);
    }} />}
    </>;
}
