import PageIntro from '../../../../shared/ui/PageIntro';
import { FaTimes } from "react-icons/fa";
import { PostCardSkeleton } from "../CommunityAtoms.jsx";
import PostCard from "../PostCard.jsx";
export default function CommunityFeed({
  isSearchMode,
  appliedSearch,
  clearSearch,
  loading,
  posts,
  EmptyState,
  openNewPost,
  userData,
  setSelectedPost,
  handleVote,
  handleDeletePost,
  canLoadMore,
  handleLoadMore,
  loadingMore,
  CommunitySidebar
}) {
  return <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar">
          <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="mb-7"><PageIntro eyebrow="SOLO PRACTICE. SHARED ENERGY." title="Find your people. Build your momentum." description="Share a breakthrough, swap approaches, or ask the question that helps you move forward." /></div><div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">

              
              <div className="min-w-0">
                {isSearchMode && <div className="mb-4 flex items-center justify-between bg-zinc-900 border border-zinc-800 rounded-md px-4 py-3">
                    <span className="font-mono text-xs text-zinc-400">
                      Results for <span className="text-zinc-100 font-bold">"{appliedSearch}"</span>
                    </span>
                    <button onClick={clearSearch} className="font-mono text-xs uppercase font-bold text-zinc-500 hover:text-brand-400 transition-colors flex items-center gap-1">
                      <FaTimes size={10} /> Clear
                    </button>
                  </div>}

                {!loading && posts.length > 0 && <div className="mb-4 flex items-center">
                    <span className="font-mono text-xs text-zinc-500 font-bold uppercase tracking-wide">
                      {posts.length} Documented Signal{posts.length !== 1 ? 's' : ''}
                    </span>
                  </div>}

                {loading ? <div className="space-y-4">
                    {[1, 2, 3, 4, 5].map(i => <PostCardSkeleton key={i} />)}
                  </div> : posts.length === 0 ? <EmptyState isSearch={isSearchMode} query={appliedSearch} onClear={clearSearch} onNew={openNewPost} isLoggedIn={!!userData} /> : <>
                    <div className="space-y-4">
                      {posts.map(p => <PostCard key={p._id} post={p} onOpen={setSelectedPost} onVote={handleVote} onDelete={handleDeletePost} currentUser={userData} />)}
                    </div>

                    {canLoadMore && <button onClick={handleLoadMore} disabled={loadingMore} className="mt-6 w-full py-3.5 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 hover:border-zinc-700 rounded-lg font-mono text-xs font-bold text-zinc-400 hover:text-zinc-200 transition-all disabled:opacity-50">
                        {loadingMore ? 'Retrieving records...' : 'Load Older Records ↓'}
                      </button>}
                  </>}
              </div>

              
              <div className="hidden lg:block">
                <div className="sticky top-6">
                  <CommunitySidebar onNewPost={openNewPost} isLoggedIn={!!userData} />
                </div>
              </div>

            </div>
          </div>
        </div>;
}
