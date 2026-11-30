import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import { serverUrl } from "../../../api/axios.js";
import { formatDate } from "../data/EditContestPage/formatDate.js";
import { formatTime } from "../data/EditContestPage/formatTime.js";
import toast from "react-hot-toast";
export default function useEditContestState() {
  const {
    slug
  } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    startDate: "",
    startTimeHour: "12",
    startTimeMinute: "00",
    endDate: "",
    endTimeHour: "14",
    endTimeMinute: "00"
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [allProblems, setAllProblems] = useState([]);
  const [selectedProblems, setSelectedProblems] = useState([]);
  const [loadingProblems, setLoadingProblems] = useState(true);
  useEffect(() => {
    const fetchAllData = async () => {
      setLoading(true);
      setLoadingProblems(true);
      try {
        const [contestRes, problemsRes] = await Promise.all([axios.get(`${serverUrl}/api/contests/${slug}`, {
          withCredentials: true
        }), axios.get(`${serverUrl}/api/problems/admin/all`, {
          withCredentials: true
        })]);
        const contest = contestRes.data.data || contestRes.data;
        const allProbs = problemsRes.data.data || problemsRes.data;
        setFormData({
          title: contest.title,
          description: contest.description,
          startDate: formatDate(contest.startTime),
          startTimeHour: formatTime(contest.startTime).split(":")[0],
          startTimeMinute: formatTime(contest.startTime).split(":")[1],
          endDate: formatDate(contest.endTime),
          endTimeHour: formatTime(contest.endTime).split(":")[0],
          endTimeMinute: formatTime(contest.endTime).split(":")[1]
        });
        setAllProblems(allProbs);
        setSelectedProblems(contest.problems.map(p => p.problem));
      } catch (err) {
        toast.error(err.response?.data?.message || "Failed to load contest data.");
        navigate("/admin/contests");
      } finally {
        setLoading(false);
        setLoadingProblems(false);
      }
    };
    fetchAllData();
  }, [slug, navigate]);
  const handleInputChange = e => {
    const {
      name,
      value
    } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const handleAddProblem = problem => {
    setSelectedProblems(prev => [...prev, problem]);
  };
  const handleRemoveProblem = problemId => {
    setSelectedProblems(prev => prev.filter(p => p._id !== problemId));
  };
  const handleSubmit = async e => {
    e.preventDefault();
    setSaving(true);
    const problemIdsArray = selectedProblems.map(p => p._id);
    if (problemIdsArray.length === 0) {
      toast.error("Contest must have at least one problem.");
      setSaving(false);
      return;
    }
    const combinedStartTime = `${formData.startDate}T${formData.startTimeHour}:${formData.startTimeMinute}:00`;
    const combinedEndTime = `${formData.endDate}T${formData.endTimeHour}:${formData.endTimeMinute}:00`;
    if (new Date(combinedEndTime) <= new Date(combinedStartTime)) {
      toast.error("End time must be after start time.");
      setSaving(false);
      return;
    }
    const submissionData = {
      title: formData.title,
      description: formData.description,
      startTime: combinedStartTime,
      endTime: combinedEndTime,
      problemIds: problemIdsArray
    };
    try {
      const {
        data
      } = await axios.put(`${serverUrl}/api/contests/${slug}`, submissionData, {
        withCredentials: true
      });
      const updatedContest = data.data || data;
      toast.success(`Contest "${updatedContest.title}" updated successfully!`);
      navigate(`/admin/contests`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update contest.");
    } finally {
      setSaving(false);
    }
  };
  return {
    loading,
    navigate,
    handleSubmit,
    formData,
    handleInputChange,
    loadingProblems,
    allProblems,
    selectedProblems,
    handleAddProblem,
    handleRemoveProblem,
    saving
  };
}
