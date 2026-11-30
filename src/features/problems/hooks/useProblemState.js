import useSubmissionPolling from '../../../shared/hooks/useSubmissionPolling';
import useResizableWorkspace from "../../../shared/hooks/useResizableWorkspace";
import { useParams, useNavigate } from "react-router-dom";
import { useState, useRef, useEffect, useCallback } from "react";
import API, { serverUrl as SOCKET_URL } from "../../../api/axios.js";
import { toast } from "react-hot-toast";
import { io } from "socket.io-client";
export default function useProblemState() {
  const {
    startPolling
  } = useSubmissionPolling();
  const {
    leftPaneWidth,
    editorPaneHeight,
    containerRef,
    rightPaneRef,
    handleMouseDownHorizontal,
    handleMouseDownVertical,
    toggleConsole,
    autoExpandConsole
  } = useResizableWorkspace();
  const {
    slug
  } = useParams();
  const navigate = useNavigate();
  const [problem, setProblem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeProblemTab, setActiveProblemTab] = useState("description");
  const [activeConsoleTab, setActiveConsoleTab] = useState("testcase");
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [code, setCode] = useState("");
  const [submissions, setSubmissions] = useState([]);
  const [loadingSubmissions, setLoadingSubmissions] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [runStatusText, setRunStatusText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);
  const [showAI, setShowAI] = useState(false);
  const activeSubIdRef = useRef(null);
  const socketRef = useRef(null);
  useEffect(() => {
    const fetchProblem = async () => {
      setLoading(true);
      try {
        const {
          data
        } = await API.get(`/problems/${slug}`);
        const problemData = data?.data || data;
        setProblem(problemData);
        if (problemData?.starterCode?.length > 0) {
          setSelectedLanguage(problemData.starterCode[0].language);
          setCode(problemData.starterCode[0].code);
        } else {
          setCode("// No starter code found.");
        }
      } catch (err) {
        console.error("Problem Fetch Error:", err);
        setError("Failed to load problem.");
        toast.error(err.response?.data?.message || "Failed to load problem.");
      } finally {
        setLoading(false);
      }
    };
    if (slug && slug !== "undefined") {
      fetchProblem();
    } else {
      setLoading(false);
      setError("Invalid problem URL.");
    }
  }, [slug]);
  const fetchSubs = useCallback(async () => {
    if (problem) {
      setLoadingSubmissions(true);
      try {
        const {
          data
        } = await API.get(`/submissions/problem/${problem.slug}`);
        const fetchedSubs = data?.data || data;
        setSubmissions(Array.isArray(fetchedSubs) ? fetchedSubs : []);
      } catch {
        toast.error("Failed to load submissions.");
      } finally {
        setLoadingSubmissions(false);
      }
    }
  }, [problem]);
  useEffect(() => {
    if (activeProblemTab === "submissions" && problem) {
      fetchSubs();
    }
  }, [activeProblemTab, problem, fetchSubs]);
  useEffect(() => {
    socketRef.current = io(SOCKET_URL, {
      withCredentials: true
    });
    socketRef.current.on("run_status", data => {
      setRunStatusText(data.status);
    });
    socketRef.current.on("run_result", data => {
      setIsRunning(false);
      setRunStatusText("");
      setSubmissionResult(data);
      setActiveConsoleTab("result");
      if (data.status === "Accepted") toast.success("Sample Cases Passed!");else toast.error("Some Sample Cases Failed.");
    });
    socketRef.current.on("run_error", data => {
      setIsRunning(false);
      setRunStatusText("");
      toast.error(data.message || "Failed to run code.");
    });
    socketRef.current.on("submission-events", async data => {
      if (activeSubIdRef.current === data.submissionId) {
        activeSubIdRef.current = null;
        setIsSubmitting(false);
        setActiveConsoleTab("result");
        try {
          const statusRes = await API.get(`/submissions/status/${data.submissionId}`);
          const result = statusRes.data?.data || statusRes.data;
          setSubmissionResult(result);
          if (result.status === "Accepted") toast.success("Solution Accepted! 🎉");else toast.error(`Submission: ${result.status}`);
          fetchSubs();
          setActiveProblemTab("submissions");
        } catch {
          toast.error("Failed to fetch final submission details.");
        }
      }
    });
    return () => {
      activeSubIdRef.current = null;
      socketRef.current?.disconnect();
    };
  }, [slug, fetchSubs]);
  const handleEditorChange = val => setCode(val || "");
  const handleLanguageChange = e => {
    const lang = e.target.value;
    setSelectedLanguage(lang);
    const starter = problem?.starterCode?.find(s => s.language === lang);
    setCode(starter ? starter.code : `// No starter code for ${lang}`);
  };
  const resetCode = () => {
    const starter = problem?.starterCode?.find(s => s.language === selectedLanguage);
    if (starter && window.confirm("Reset your code to initial state?")) setCode(starter.code);
  };
  const handleRun = () => {
    if (isRunning || isSubmitting) return;
    if (!socketRef.current?.connected) return toast.error('The execution connection is unavailable. Please wait or reload the page.');
    if (!code.trim()) return toast.error("Code cannot be empty.");
    setIsRunning(true);
    setRunStatusText("Initializing...");
    setSubmissionResult(null);
    setActiveConsoleTab("result");
    autoExpandConsole();
    socketRef.current.emit("run_code", {
      slug: problem.slug,
      language: selectedLanguage,
      code
    });
  };
  const handleSubmit = async () => {
    if (isRunning || isSubmitting) return;
    if (!code.trim()) return toast.error("Code cannot be empty.");
    setIsSubmitting(true);
    setSubmissionResult(null);
    setActiveConsoleTab("result");
    autoExpandConsole();
    try {
      const {
        data
      } = await API.post(`/submissions`, {
        slug: problem.slug,
        language: selectedLanguage,
        code
      });
      const submissionId = data?.submissionId || data?.data?.submissionId;
      if (submissionId) {
        activeSubIdRef.current = submissionId;
        toast.success("Submission Queued! Evaluating...");
        startPolling({
          url: `/submissions/status/${submissionId}`,
          isActive: () => activeSubIdRef.current === submissionId,
          onResult: result => {
            activeSubIdRef.current = null;
            setIsSubmitting(false);
            setSubmissionResult(result);
            if (result.status === 'Accepted') toast.success('Solution accepted!');else toast.error('Verdict: ' + result.status);
            fetchSubs();
            setActiveProblemTab('submissions');
          },
          onTimeout: () => {
            activeSubIdRef.current = null;
            setIsSubmitting(false);
            toast.error('Evaluation is taking longer than expected. Check your submissions later.');
          }
        });
      } else {
        setIsSubmitting(false);
        toast.error("Failed to retrieve submission ID.");
      }
    } catch (err) {
      setIsSubmitting(false);
      if (err.response?.status === 429) toast.error("You are submitting too fast!");else toast.error(err.response?.data?.message || "Submission failed.");
    }
  };
  return {
    loading,
    error,
    problem,
    containerRef,
    navigate,
    handleRun,
    isRunning,
    isSubmitting,
    runStatusText,
    handleSubmit,
    setShowAI,
    showAI,
    leftPaneWidth,
    activeProblemTab,
    setActiveProblemTab,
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
  };
}
