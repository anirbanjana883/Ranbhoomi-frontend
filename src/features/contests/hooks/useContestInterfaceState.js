import useSubmissionPolling from '../../../shared/hooks/useSubmissionPolling';
import useResizableWorkspace from "../../../shared/hooks/useResizableWorkspace";
import { useParams, useNavigate } from "react-router-dom";
import { useState, useRef, useEffect, useCallback } from "react";
import API, { serverUrl as SOCKET_URL } from "../../../api/axios.js";
import { toast } from "react-hot-toast";
import { io } from "socket.io-client";
export default function useContestInterfaceState() {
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
    slug,
    problemSlug
  } = useParams();
  const navigate = useNavigate();
  const [contest, setContest] = useState(null);
  const [problem, setProblem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeLeftTab, setActiveLeftTab] = useState("description");
  const [activeConsoleTab, setActiveConsoleTab] = useState("testcase");
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [code, setCode] = useState("");
  const [submissions, setSubmissions] = useState([]);
  const [loadingSubmissions, setLoadingSubmissions] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [runStatusText, setRunStatusText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);
  const activeSubIdRef = useRef(null);
  const socketRef = useRef(null);
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [contestRes, problemRes] = await Promise.all([API.get(`/contests/${slug}`), API.get(`/problems/${problemSlug}`)]);
        const contestData = contestRes.data?.data || contestRes.data;
        const problemData = problemRes.data?.data || problemRes.data;
        if (new Date(contestData.endTime) <= new Date()) {
          toast.error("This contest has ended.");
          navigate(`/contest/${slug}`);
          return;
        }
        setContest(contestData);
        setProblem(problemData);
        if (problemData?.starterCode?.length > 0) {
          setSelectedLanguage(problemData.starterCode[0].language);
          setCode(problemData.starterCode[0].code);
        } else {
          setCode("// No starter code found.");
        }
      } catch (err) {
        setError("Failed to load secure arena.");
        toast.error(err.response?.data?.message || "Failed to load arena.");
        navigate('/contests');
      } finally {
        setLoading(false);
      }
    };
    if (slug && problemSlug) fetchData();
  }, [slug, problemSlug, navigate]);
  const fetchSubs = useCallback(async () => {
    if (problem) {
      setLoadingSubmissions(true);
      try {
        const {
          data
        } = await API.get(`/contest-submissions/problem/${problem.slug}`);
        const fetchedSubs = data?.data || data;
        setSubmissions(Array.isArray(fetchedSubs) ? fetchedSubs : []);
      } catch { toast.error('Couldn’t refresh contest submissions.'); } finally {
        setLoadingSubmissions(false);
      }
    }
  }, [problem]);
  useEffect(() => {
    if (activeLeftTab === "submissions" && problem) {
      fetchSubs();
    }
  }, [activeLeftTab, problem, fetchSubs]);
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
          const statusRes = await API.get(`/contest-submissions/${data.submissionId}`);
          const result = statusRes.data?.data || statusRes.data;
          setSubmissionResult(result);
          if (result.status === "Accepted") toast.success("Solution Accepted! 🎉");else toast.error(`Verdict: ${result.status}`);
          fetchSubs();
          setActiveLeftTab("submissions");
        } catch {
          toast.error("Failed to fetch final submission details.");
        }
      }
    });
    return () => {
      activeSubIdRef.current = null;
      socketRef.current?.disconnect();
    };
  }, [fetchSubs]);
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
      } = await API.post(`/contest-submissions`, {
        slug: contest.slug,
        problemSlug: problem.slug,
        language: selectedLanguage,
        code
      });
      const submissionId = data?.submissionId || data?.data?.submissionId || data?.data?._id;
      if (submissionId) {
        activeSubIdRef.current = submissionId;
        toast.success("Submission Queued! Evaluating...");
        startPolling({
          url: `/contest-submissions/${submissionId}`,
          isActive: () => activeSubIdRef.current === submissionId,
          onResult: result => {
            activeSubIdRef.current = null;
            setIsSubmitting(false);
            setSubmissionResult(result);
            if (result.status === 'Accepted') toast.success('Solution accepted!');else toast.error('Verdict: ' + result.status);
            fetchSubs();
            setActiveLeftTab('submissions');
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
    contest,
    containerRef,
    problemSlug,
    handleRun,
    handleSubmit,
    isRunning,
    isSubmitting,
    runStatusText,
    leftPaneWidth,
    activeLeftTab,
    setActiveLeftTab,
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
