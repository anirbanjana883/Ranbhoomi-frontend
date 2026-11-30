import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useState, useCallback, useEffect } from 'react';
import API from "../../../api/axios.js";
import { toast } from 'react-hot-toast';
export default function useCommunityState() {
  const {
    userData
  } = useSelector(s => s.user);
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState('hot');
  const [nextCursor, setNextCursor] = useState(null);
  const [nextPage, setNextPage] = useState(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [searchPage, setSearchPage] = useState(1);
  const [searchHasMore, setSearchHasMore] = useState(false);
  const [, setSearching] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  const isSearchMode = !!appliedSearch;
  const loadPosts = useCallback(async (append = false, cursor = null, page = null) => {
    if (append) setLoadingMore(true);else setLoading(true);
    try {
      const params = new URLSearchParams({
        sort,
        limit: 15
      });
      if (append) {
        if (sort === 'new' && cursor) params.set('cursor', cursor);
        if (sort === 'hot' && page) params.set('page', page);
      }
      const {
        data
      } = await API.get(`/community/posts?${params}`);
      const result = data.data || data;
      const incoming = result.posts || [];
      setPosts(prev => append ? [...prev, ...incoming] : incoming);
      setNextCursor(result.nextCursor || null);
      setNextPage(result.nextPage || null);
    } catch {
      toast.error('Failed to load posts');
    }
    setLoading(false);
    setLoadingMore(false);
  }, [sort]);
  useEffect(() => {
    if (!isSearchMode) {
      setNextCursor(null);
      setNextPage(null);
      loadPosts(false);
    }
  }, [sort, isSearchMode, loadPosts]);
  const doSearch = useCallback(async (page = 1) => {
    if (!appliedSearch) return;
    if (page === 1) setLoading(true);else setLoadingMore(true);
    setSearching(true);
    try {
      const {
        data
      } = await API.get(`/community/search?q=${encodeURIComponent(appliedSearch)}&page=${page}&limit=15`);
      const result = data.data || data;
      const incoming = result.posts || [];
      setPosts(prev => page === 1 ? incoming : [...prev, ...incoming]);
      setSearchHasMore(result.hasNextPage || false);
      setSearchPage(page);
    } catch {
      toast.error('Search failed');
    }
    setLoading(false);
    setLoadingMore(false);
    setSearching(false);
  }, [appliedSearch]);
  useEffect(() => {
    if (appliedSearch) doSearch(1);
  }, [appliedSearch, doSearch]);
  const handleSearch = e => {
    e.preventDefault();
    const q = searchInput.trim();
    if (!q) {
      clearSearch();
      return;
    }
    setAppliedSearch(q);
  };
  const clearSearch = () => {
    setSearchInput('');
    setAppliedSearch('');
    setSearchPage(1);
    setSearchHasMore(false);
    loadPosts(false);
  };
  const handleVote = async (entityId, entityType, voteType) => {
    if (!userData) {
      toast.error('Log in to vote!');
      return;
    }
    try {
      const {
        data
      } = await API.patch(`/community/vote`, {
        entityId,
        entityType,
        voteType
      });
      const updated = data.data || data;
      if (entityType === 'CommunityPost') {
        setPosts(prev => prev.map(p => p._id === entityId ? {
          ...p,
          upvotes: updated.upvotes,
          downvotes: updated.downvotes,
          userVote: voteType
        } : p));
        if (selectedPost?._id === entityId) {
          setSelectedPost(prev => ({
            ...prev,
            upvotes: updated.upvotes,
            downvotes: updated.downvotes
          }));
        }
      }
    } catch {
      toast.error('Vote failed');
    }
  };
  const handleDeletePost = async postId => {
    if (!window.confirm('Are you sure you want to permanently delete this post?')) return;
    try {
      await API.delete(`/community/posts/${postId}`);
      setPosts(prev => prev.filter(p => p._id !== postId));
      toast.success('Post deleted');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to delete');
    }
  };
  const canLoadMore = isSearchMode ? searchHasMore : sort === 'new' ? !!nextCursor : !!nextPage;
  const handleLoadMore = () => {
    if (isSearchMode) doSearch(searchPage + 1);else loadPosts(true, nextCursor, nextPage);
  };
  const openNewPost = () => {
    if (!userData) {
      toast.error('Log in to post');
      return;
    }
    setShowCreate(true);
  };
  return {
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
  };
}
