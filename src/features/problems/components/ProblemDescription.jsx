import ScrollableContentArea from "./ProblemDescription/ScrollableContentArea.jsx";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { FaCheckCircle, FaTimesCircle, FaStickyNote } from "react-icons/fa";
import API from "../../../api/axios.js";
const TabButton = ({
  label,
  isActive,
  onClick
}) => <button onClick={onClick} className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors duration-200
      ${isActive ? "text-orange-400 border-orange-500" : "text-zinc-500 border-transparent hover:text-zinc-300 hover:border-zinc-700"}`}>
    {label}
  </button>;
const SubmissionRow = ({
  submission
}) => {
  const isAccepted = submission.status === "Accepted";
  const statusColor = isAccepted ? "text-emerald-400" : "text-orange-400";
  const statusIcon = isAccepted ? <FaCheckCircle /> : <FaTimesCircle />;
  return <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3.5 
                 bg-zinc-900 border border-zinc-800 rounded-lg mb-2.5 
                 transition-colors hover:bg-zinc-800/80 hover:border-zinc-700">
      <div className={`flex items-center gap-2 text-sm font-semibold ${statusColor}`}>
        {statusIcon}
        <span>{submission.status}</span>
      </div>
      <div className="flex sm:flex-col sm:items-end text-right gap-x-3 sm:gap-x-0 mt-2 sm:mt-0 ml-auto sm:ml-0">
        <span className="text-zinc-300 text-xs font-medium bg-zinc-800 px-2 py-0.5 rounded-md border border-zinc-700 mb-1">
          {submission.language}
        </span>
        <span className="text-zinc-500 text-xs">
          {new Date(submission.createdAt).toLocaleString()}
        </span>
      </div>
    </div>;
};
function ProblemDescription({
  problem,
  slug,
  activeLeftTab,
  setActiveLeftTab,
  submissions,
  setSubmissions,
  loadingSubmissions,
  setLoadingSubmissions,
  isContestMode = false
}) {
  const {
    userData
  } = useSelector(state => state.user);
  const [solution, setSolution] = useState(null);
  const [loadingSolution, setLoadingSolution] = useState(false);
  const [solutionError, setSolutionError] = useState(null);
  const [comments, setComments] = useState([]);
  const [loadingComments, setLoadingComments] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [isPosting, setIsPosting] = useState(false);
  useEffect(() => {
    const fetchSubmissions = async () => {
      if (setLoadingSubmissions) setLoadingSubmissions(true);
      try {
        const endpoint = isContestMode ? `/contest-submissions/problem/${slug}` : `/submissions/problem/${slug}`;
        const {
          data
        } = await API.get(endpoint);
        const unwrappedData = data?.data || data || [];
        if (setSubmissions) setSubmissions(unwrappedData);
      } catch (err) {
        toast.error(err.response?.data?.message || "Failed to load submissions.");
      } finally {
        if (setLoadingSubmissions) setLoadingSubmissions(false);
      }
    };
    const fetchSolution = async () => {
      setLoadingSolution(true);
      setSolutionError(null);
      try {
        const {
          data
        } = await API.get(`/problems/${slug}/solution`);
        const unwrappedData = data?.data || data;
        setSolution(unwrappedData.solution);
      } catch (err) {
        setSolution(null);
        setSolutionError(err.response?.data?.message || "Could not load solution.");
      } finally {
        setLoadingSolution(false);
      }
    };
    const fetchComments = async () => {
      setLoadingComments(true);
      try {
        const {
          data
        } = await API.get(`/comments/${slug}`);
        const unwrappedData = data?.data || data || [];
        setComments(unwrappedData);
      } catch (err) {
        console.error("Comments fetch error:", err);
        toast.error("Failed to load discussions");
      } finally {
        setLoadingComments(false);
      }
    };
    if (activeLeftTab === "submissions") {
      fetchSubmissions();
    } else if (activeLeftTab === "solution" && !solution && !solutionError) {
      fetchSolution();
    } else if (activeLeftTab === "discuss") {
      fetchComments();
    }
  }, [activeLeftTab, slug, solution, solutionError, setSubmissions, setLoadingSubmissions, isContestMode]);
  const handlePostComment = async e => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setIsPosting(true);
    try {
      const {
        data
      } = await API.post(`/comments/${slug}`, {
        text: newComment
      });
      const unwrappedData = data?.data || data;
      setComments([unwrappedData, ...comments]);
      setNewComment("");
      toast.success("Comment posted!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to post comment.");
    } finally {
      setIsPosting(false);
    }
  };
  const handleDeleteComment = async commentId => {
    if (!window.confirm("Delete this comment?")) return;
    try {
      await API.delete(`/comments/${commentId}`);
      setComments(comments.filter(c => c._id !== commentId));
      toast.success("Comment deleted");
    } catch {
      toast.error("Failed to delete comment");
    }
  };
  const paneHeaderStyle = `px-2 border-b border-zinc-800 bg-zinc-950 flex justify-start items-center shrink-0 overflow-x-auto custom-scrollbar`;
  return <>
      
      <div className={paneHeaderStyle}>
        <TabButton label="Description" isActive={activeLeftTab === "description"} onClick={() => setActiveLeftTab("description")} />
        {!isContestMode && <TabButton label="Solution" isActive={activeLeftTab === "solution"} onClick={() => setActiveLeftTab("solution")} />}
        {!isContestMode && <TabButton label="Discuss" isActive={activeLeftTab === "discuss"} onClick={() => setActiveLeftTab("discuss")} />}
        <TabButton label="Submissions" isActive={activeLeftTab === "submissions"} onClick={() => setActiveLeftTab("submissions")} />
          <TabButton label="Notes" icon={FaStickyNote} isActive={activeLeftTab === "notes"} onClick={() => setActiveLeftTab("notes")} />
      </div>

      
      <ScrollableContentArea activeLeftTab={activeLeftTab} problem={problem} slug={slug} loadingSolution={loadingSolution} solution={solution} solutionError={solutionError} loadingSubmissions={loadingSubmissions} submissions={submissions} SubmissionRow={SubmissionRow} handlePostComment={handlePostComment} newComment={newComment} setNewComment={setNewComment} isPosting={isPosting} loadingComments={loadingComments} comments={comments} userData={userData} handleDeleteComment={handleDeleteComment} />
    </>;
}
export default ProblemDescription;
