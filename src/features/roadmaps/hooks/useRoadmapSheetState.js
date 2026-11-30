import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect, useMemo } from "react";
import API from "../../../api/axios.js";
import toast from "react-hot-toast";
import { SEARCH_TYPE } from "../components/constants.js";
export default function useRoadmapSheetState() {
  const {
    roadmapId
  } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [expandedTopics, setExpandedTopics] = useState({});
  const [expandedSubtopics, setExpandedSubtopics] = useState({});
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  useEffect(() => {
    (async () => {
      try {
        const res = await API.get(`/roadmap/${roadmapId}`);
        setData(res.data.data);
        const first = res.data.data.template?.sheet?.topicOrder?.[0];
        if (first) setExpandedTopics({
          [first]: true
        });
      } catch {
        toast.error("Failed to load roadmap data.");
        navigate("/roadmaps");
      } finally {
        setLoading(false);
      }
    })();
  }, [roadmapId, navigate]);
  const toggleTopic = id => setExpandedTopics(p => ({
    ...p,
    [id]: !p[id]
  }));
  const toggleSubtopic = id => setExpandedSubtopics(p => ({
    ...p,
    [id]: !p[id]
  }));
  const toggleSolve = async (qId, difficulty) => {
    const newSolved = {
      ...data.progress.solved
    };
    const wasSolved = !!newSolved[qId];
    if (wasSolved) delete newSolved[qId];else newSolved[qId] = true;
    const prevProgress = {
      ...data.progress
    };
    setData(p => ({
      ...p,
      progress: {
        ...p.progress,
        solved: newSolved
      }
    }));
    try {
      const res = await API.patch(`/roadmap/${roadmapId}/progress/status`, {
        questionId: qId,
        difficulty
      });
      setData(p => ({
        ...p,
        progress: {
          ...p.progress,
          stats: res.data.data.stats
        }
      }));
    } catch {
      toast.error("Failed to save progress.");
      setData(p => ({
        ...p,
        progress: prevProgress
      }));
    }
  };
  const togglePin = async qId => {
    const newBookmarked = {
      ...data.progress.bookmarked
    };
    if (newBookmarked[qId]) delete newBookmarked[qId];else newBookmarked[qId] = true;
    const prevProgress = {
      ...data.progress
    };
    setData(p => ({
      ...p,
      progress: {
        ...p.progress,
        bookmarked: newBookmarked
      }
    }));
    try {
      await API.patch(`/roadmap/${roadmapId}/progress/bookmark`, {
        questionId: qId
      });
    } catch {
      toast.error("Failed to save bookmark.");
      setData(p => ({
        ...p,
        progress: prevProgress
      }));
    }
  };
  const progressStats = useMemo(() => {
    if (!data) return null;
    let totalE = 0,
      totalM = 0,
      totalH = 0;
    Object.values(data.template.questions).forEach(q => {
      const d = q.difficulty || "Medium";
      if (d === "Easy" || d === "Basic") totalE++;else if (d === "Medium") totalM++;else totalH++;
    });
    const totalQuestions = Object.keys(data.template.questions).length;
    const totalSolved = data.progress.stats.totalSolved || 0;
    const percent = totalQuestions > 0 ? Math.round(totalSolved / totalQuestions * 100) : 0;
    return {
      totalE,
      totalM,
      totalH,
      totalQuestions,
      totalSolved,
      percent
    };
  }, [data]);
  const searchResults = useMemo(() => {
    if (!data || searchQuery.trim().length < 2) return [];
    const q = searchQuery.toLowerCase();
    const results = [];
    data.template.sheet.topicOrder?.forEach(topicId => {
      const topic = data.template.topics[topicId];
      if (!topic) return;
      if (topic.title.toLowerCase().includes(q)) results.push({
        type: SEARCH_TYPE.TOPIC,
        id: topicId,
        title: topic.title,
        topicId
      });
      topic.subTopicOrder?.forEach(subId => {
        const sub = data.template.subTopics[subId];
        if (!sub) return;
        if (sub.title.toLowerCase().includes(q)) results.push({
          type: SEARCH_TYPE.SUBTOPIC,
          id: subId,
          title: sub.title,
          subtitle: topic.title,
          topicId,
          subId
        });
        sub.questionOrder?.forEach(qId => {
          const question = data.template.questions[qId];
          if (!question) return;
          if (question.title.toLowerCase().includes(q)) results.push({
            type: SEARCH_TYPE.QUESTION,
            id: qId,
            title: question.title,
            subtitle: `${topic.title} › ${sub.title}`,
            difficulty: question.difficulty,
            topicId,
            subId,
            isSolved: !!data.progress.solved[qId]
          });
        });
      });
    });
    return results.slice(0, 14);
  }, [data, searchQuery]);
  const handleSearchSelect = result => {
    setSearchFocused(false);
    setSearchQuery("");
    if (result.type === SEARCH_TYPE.TOPIC) {
      setExpandedTopics(p => ({
        ...p,
        [result.topicId]: true
      }));
    } else if (result.type === SEARCH_TYPE.SUBTOPIC) {
      setExpandedTopics(p => ({
        ...p,
        [result.topicId]: true
      }));
      setExpandedSubtopics(p => ({
        ...p,
        [result.subId]: true
      }));
    } else {
      setExpandedTopics(p => ({
        ...p,
        [result.topicId]: true
      }));
      setExpandedSubtopics(p => ({
        ...p,
        [result.subId]: true
      }));
      setTimeout(() => {
        const el = document.getElementById(`q-${result.id}`);
        if (el) {
          el.scrollIntoView({
            behavior: "smooth",
            block: "center"
          });
          el.classList.add("highlight-row");
          setTimeout(() => el.classList.remove("highlight-row"), 2000);
        }
      }, 160);
    }
  };
  return {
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
  };
}
