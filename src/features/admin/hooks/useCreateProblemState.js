import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import API from "../../../api/axios.js";
import toast from "react-hot-toast";
export default function useCreateProblemState() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    difficulty: "Easy",
    isPremium: false,
    solution: "",
    isPublished: true,
    originContest: "",
    timeLimit: 2.0,
    memoryLimit: 256000,
    signature: {
      functionName: "solution",
      returnType: "void",
      parameters: []
    },
    testCasesData: [{
      input: "",
      expectedOutput: "",
      isSample: true
    }]
  });
  const [selectedTags, setSelectedTags] = useState([]);
  const [selectedCompanyTags, setSelectedCompanyTags] = useState([]);
  const [loading, setLoading] = useState(false);
  const [upcomingContests, setUpcomingContests] = useState([]);
  const [loadingContests, setLoadingContests] = useState(true);
  useEffect(() => {
    const fetchContests = async () => {
      try {
        const {
          data
        } = await API.get(`/contests`);
        setUpcomingContests(data?.data?.upcoming || data?.upcoming || []);
      } catch {
        toast.error("Failed to load contests list.");
      } finally {
        setLoadingContests(false);
      }
    };
    fetchContests();
  }, []);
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
  const handleTestCaseChange = (index, field, value, type = "text") => {
    const tc = [...formData.testCasesData];
    tc[index][field] = type === "checkbox" ? !tc[index][field] : value;
    setFormData(prev => ({
      ...prev,
      testCasesData: tc
    }));
  };
  const addTestCase = () => setFormData(prev => ({
    ...prev,
    testCasesData: [...prev.testCasesData, {
      input: "",
      expectedOutput: "",
      isSample: false
    }]
  }));
  const removeTestCase = index => setFormData(prev => ({
    ...prev,
    testCasesData: prev.testCasesData.filter((_, i) => i !== index)
  }));
  const loadExampleProblem = () => {
    setFormData({
      title: "Two Sum (Example)",
      description: `## Two Sum\n\nGiven an array of integers \`nums\` and an integer \`target\`, return indices of the two numbers such that they add up to target.\n\n### Constraints\n- \`2 <= nums.length <= 10^4\`\n- \`-10^9 <= nums[i] <= 10^9\`\n- \`-10^9 <= target <= 10^9\``,
      difficulty: "Easy",
      timeLimit: 2.0,
      memoryLimit: 256000,
      isPremium: false,
      isPublished: true,
      originContest: "",
      solution: `### Approach\nUse a hash map to store seen values and indices. For each number, check if (target - num) exists.\n\nTime Complexity: $O(N)$`,
      signature: {
        functionName: "twoSum",
        returnType: "int[]",
        parameters: [{
          name: "nums",
          type: "int[]"
        }, {
          name: "target",
          type: "int"
        }]
      },
      testCasesData: [{
        input: "[2,7,11,15]\n9",
        expectedOutput: "[0,1]",
        isSample: true
      }, {
        input: "[3,2,4]\n6",
        expectedOutput: "[1,2]",
        isSample: true
      }]
    });
    setSelectedTags(["array", "hash-table"]);
    setSelectedCompanyTags(["google", "amazon"]);
    toast.success("Loaded example problem template.");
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
    if (!Array.isArray(data.testCasesData) || data.testCasesData.length === 0) return "At least one test case is required.";
    for (let i = 0; i < data.testCasesData.length; i++) {
      const tc = data.testCasesData[i];
      if (!tc.input?.trim()) return `Test case #${i + 1} input is empty.`;
      if (!tc.expectedOutput?.trim()) return `Test case #${i + 1} expected output is empty.`;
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
    setLoading(true);
    try {
      const {
        data
      } = await API.post(`/problems/`, payload);
      const newProblem = data?.data || data;
      toast.success(isDraft ? `Draft saved: ${newProblem.title}` : `Problem "${newProblem.title}" created!`);
      navigate("/admin/problems");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create problem.");
    } finally {
      setLoading(false);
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
    navigate,
    loadExampleProblem,
    buttonSecondaryStyle,
    handleSaveDraft,
    loading,
    handleSubmit,
    cardStyle,
    headingStyle,
    formData,
    handleInputChange,
    loadingContests,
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
    removeTestCase,
    handleTestCaseChange,
    addTestCase,
    getDifficultyColor
  };
}
