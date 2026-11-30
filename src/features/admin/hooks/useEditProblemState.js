import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import API from "../../../api/axios.js";
import toast from "react-hot-toast";
export default function useEditProblemState() {
  const {
    slug
  } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    difficulty: "Easy",
    timeLimit: 2.0,
    memoryLimit: 256000,
    isPremium: false,
    isPublished: true,
    originContest: "",
    solution: "",
    signature: {
      functionName: "solution",
      returnType: "void",
      parameters: []
    }
  });
  const [selectedTags, setSelectedTags] = useState([]);
  const [selectedCompanyTags, setSelectedCompanyTags] = useState([]);
  const [testCases, setTestCases] = useState([]);
  const [newTestCase, setNewTestCase] = useState({
    input: "",
    expectedOutput: "",
    isSample: false
  });
  const [, setAvailableTags] = useState([]);
  const [, setAvailableCompanies] = useState([]);
  const [upcomingContests, setUpcomingContests] = useState([]);
  const [loadingDropdowns, setLoadingDropdowns] = useState(true);
  useEffect(() => {
    const fetchAllData = async () => {
      if (!slug) return;
      setLoading(true);
      setLoadingDropdowns(true);
      try {
        const [problemRes, testCasesRes, tagsResult, companiesResult, contestsResult] = await Promise.allSettled([API.get(`/problems/admin/${slug}`), API.get(`/problems/${slug}/testcases`), API.get(`/tags/problems`), API.get(`/tags/companies`), API.get(`/contests`)]);
        if (problemRes.status === "fulfilled") {
          const fetchedProblem = problemRes.value.data?.data || problemRes.value.data;
          setFormData({
            title: fetchedProblem.title || "",
            description: fetchedProblem.description || "",
            difficulty: fetchedProblem.difficulty || "Easy",
            timeLimit: fetchedProblem.timeLimit || 2.0,
            memoryLimit: fetchedProblem.memoryLimit || 256000,
            isPremium: fetchedProblem.isPremium || false,
            isPublished: fetchedProblem.isPublished,
            originContest: fetchedProblem.originContest || "",
            solution: fetchedProblem.solution || "",
            signature: fetchedProblem.signature || {
              functionName: "solution",
              returnType: "void",
              parameters: []
            }
          });
          setSelectedTags(fetchedProblem.tags || []);
          setSelectedCompanyTags(fetchedProblem.companyTags || []);
        } else {
          throw new Error("Failed to load problem data.");
        }
        if (testCasesRes.status === "fulfilled") {
          setTestCases(testCasesRes.value.data?.data || testCasesRes.value.data || []);
        } else {
          toast.error("Failed to load test cases.");
        }
        if (tagsResult.status === "fulfilled") setAvailableTags(tagsResult.value.data?.data || tagsResult.value.data || []);
        if (companiesResult.status === "fulfilled") setAvailableCompanies(companiesResult.value.data?.data || companiesResult.value.data || []);
        if (contestsResult.status === "fulfilled") setUpcomingContests(contestsResult.value.data?.data?.upcoming || contestsResult.value.data?.upcoming || []);
      } catch (err) {
        console.error("Error fetching data:", err);
        toast.error(err.message || "Failed to load data.");
        navigate("/admin/problems");
      } finally {
        setLoading(false);
        setLoadingDropdowns(false);
      }
    };
    fetchAllData();
  }, [slug, navigate]);
  const handleInputChange = e => {
    const {
      name,
      value,
      type,
      checked
    } = e.target;
    if (name === "originContest") {
      setFormData(prev => ({
        ...prev,
        originContest: value,
        isPublished: value ? false : prev.isPublished
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value
      }));
    }
  };
  const handleSignatureChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      signature: {
        ...prev.signature,
        [field]: value
      }
    }));
  };
  const handleParamChange = (index, field, value) => {
    const newParams = [...formData.signature.parameters];
    newParams[index][field] = value;
    setFormData(prev => ({
      ...prev,
      signature: {
        ...prev.signature,
        parameters: newParams
      }
    }));
  };
  const addParameter = () => {
    setFormData(prev => ({
      ...prev,
      signature: {
        ...prev.signature,
        parameters: [...prev.signature.parameters, {
          name: `param${prev.signature.parameters.length + 1}`,
          type: "int"
        }]
      }
    }));
  };
  const removeParameter = index => {
    const newParams = formData.signature.parameters.filter((_, i) => i !== index);
    setFormData(prev => ({
      ...prev,
      signature: {
        ...prev.signature,
        parameters: newParams
      }
    }));
  };
  const handleNewTestCaseChange = e => {
    const {
      name,
      value,
      type,
      checked
    } = e.target;
    setNewTestCase(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };
  const handleAddTestCase = async e => {
    e.preventDefault();
    if (!newTestCase.input.trim() || newTestCase.expectedOutput === undefined) {
      toast.error("Input and Output required.");
      return;
    }
    setSaving(true);
    try {
      const {
        data
      } = await API.post(`/problems/${slug}/testcases`, newTestCase);
      const addedTestCase = data?.data || data;
      setTestCases(prev => [...prev, addedTestCase]);
      setNewTestCase({
        input: "",
        expectedOutput: "",
        isSample: false
      });
      toast.success("Test case added!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add.");
    } finally {
      setSaving(false);
    }
  };
  const handleDeleteTestCase = async testCaseId => {
    if (!window.confirm("Delete this test case?")) return;
    setSaving(true);
    try {
      await API.delete(`/problems/testcases/${testCaseId}`);
      setTestCases(prev => prev.filter(tc => tc._id !== testCaseId));
      toast.success("Test case deleted.");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete.");
    } finally {
      setSaving(false);
    }
  };
  const validateBeforeSubmit = data => {
    if (!data.title?.trim()) return "Title is required.";
    if (!data.description?.trim()) return "Description is required.";
    if (!data.signature.functionName?.trim()) return "Function Name is required.";
    if (!data.signature.returnType) return "Return Type is required.";
    if (data.signature.parameters.length === 0) return "At least one parameter is required in the signature.";
    for (let i = 0; i < data.signature.parameters.length; i++) {
      if (!data.signature.parameters[i].name?.trim()) return `Parameter #${i + 1} name is missing.`;
    }
    return null;
  };
  const submitToServer = async (isDraft = false) => {
    const payload = {
      ...formData,
      description: formData.description.replace(/\r\n/g, "\n").trim(),
      solution: formData.solution.replace(/\r\n/g, "\n").trim(),
      isPublished: !isDraft && formData.isPublished,
      tags: selectedTags,
      companyTags: selectedCompanyTags
    };
    const validationError = validateBeforeSubmit(payload);
    if (validationError) return toast.error(validationError);
    setSaving(true);
    try {
      const {
        data
      } = await API.patch(`/problems/${slug}`, payload);
      const updatedProblem = data?.data || data;
      toast.success(isDraft ? `Draft saved: ${updatedProblem.title}` : `Problem "${updatedProblem.title}" updated!`);
      if (updatedProblem.slug !== slug) {
        navigate(`/admin/problems/edit/${updatedProblem.slug}`, {
          replace: true
        });
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update problem.");
    } finally {
      setSaving(false);
    }
  };
  const handleSubmit = async e => {
    e.preventDefault();
    await submitToServer(false);
  };
  const handleSaveDraft = async () => {
    await submitToServer(true);
  };
  const cardStyle = `bg-zinc-900 border border-zinc-800 rounded-xl p-6  mb-6`;
  const headingStyle = `text-sm font-bold text-zinc-100 uppercase tracking-wide flex items-center gap-2 mb-6 border-b border-zinc-800/80 pb-3`;
  const buttonSecondaryStyle = `bg-zinc-900 border border-zinc-800 text-zinc-300 font-bold tracking-wider uppercase rounded-md py-2 px-4 text-xs transition-colors hover:bg-zinc-800 hover:text-white disabled:opacity-50`;
  const buttonDangerStyle = `text-zinc-500 hover:text-orange-400 transition-colors p-1 rounded hover:bg-zinc-800`;
  const getDifficultyColor = diff => {
    if (diff === "Easy") return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
    if (diff === "Medium") return "text-amber-400 bg-amber-500/10 border-amber-500/20";
    if (diff === "Hard") return "text-orange-400 bg-orange-500/10 border-orange-500/20";
    if (diff === "Super Hard") return "text-purple-400 bg-purple-500/10 border-purple-500/20";
    return "text-zinc-400 bg-zinc-800 border-zinc-700";
  };
  return {
    loading,
    navigate,
    slug,
    handleSaveDraft,
    saving,
    loadingDropdowns,
    buttonSecondaryStyle,
    handleSubmit,
    cardStyle,
    headingStyle,
    formData,
    handleInputChange,
    upcomingContests,
    selectedTags,
    setSelectedTags,
    selectedCompanyTags,
    setSelectedCompanyTags,
    handleSignatureChange,
    handleParamChange,
    removeParameter,
    buttonDangerStyle,
    addParameter,
    testCases,
    handleDeleteTestCase,
    newTestCase,
    handleNewTestCaseChange,
    handleAddTestCase,
    getDifficultyColor
  };
}
