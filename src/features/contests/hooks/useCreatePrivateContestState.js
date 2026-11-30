import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import { serverUrl } from "../../../api/axios.js";
import { toast } from "react-toastify";
import { unwrapList } from '../../problems/services/problemContracts';
export default function useCreatePrivateContestState() {
  const navigate = useNavigate();
  const getLocalDate = () => new Date().toISOString().split("T")[0];
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    startDate: getLocalDate(),
    startTimeHour: "12",
    startTimeMinute: "00",
    endDate: getLocalDate(),
    endTimeHour: "14",
    endTimeMinute: "00"
  });
  const [allProblems, setAllProblems] = useState([]);
  const [selectedProblems, setSelectedProblems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingProblems, setLoadingProblems] = useState(true);
  const [successData, setSuccessData] = useState(null);
  useEffect(() => {
    const fetchProblems = async () => {
      try {
        setLoadingProblems(true);
        const {
          data
        } = await axios.get(`${serverUrl}/api/problems`, {
          withCredentials: true
        });
        setAllProblems(unwrapList({ data }));
      } catch (err) {
        console.error(err);
        toast.error("Could not load problems.");
      } finally {
        setLoadingProblems(false);
      }
    };
    fetchProblems();
  }, []);
  const handleInputChange = e => setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
  const handleAddProblem = p => setSelectedProblems(prev => [...prev, p]);
  const handleRemoveProblem = id => setSelectedProblems(prev => prev.filter(p => p._id !== id));
  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    if (selectedProblems.length === 0) {
      toast.error("Select at least one problem.");
      setLoading(false);
      return;
    }
    const start = `${formData.startDate}T${formData.startTimeHour}:${formData.startTimeMinute}:00`;
    const end = `${formData.endDate}T${formData.endTimeHour}:${formData.endTimeMinute}:00`;
    if (new Date(end) <= new Date(start)) {
      toast.error("End time must be after start time.");
      setLoading(false);
      return;
    }
    try {
      const payload = {
        title: formData.title,
        description: formData.description,
        startTime: start,
        endTime: end,
        problemIds: selectedProblems.map(p => p._id)
      };
      const {
        data
      } = await axios.post(`${serverUrl}/api/contests/private`, payload, {
        withCredentials: true
      });
      const created = data.data ?? data;
      if (!created.inviteCode || !created.slug) throw new Error('The contest was created, but its invitation details could not be loaded. Check your contests before creating another.');
      setSuccessData({ inviteCode: created.inviteCode, slug: created.slug });
    } catch (err) {
      const msg = err.response?.data?.message || err.message || "Creation failed.";
      if (err.response?.status === 403) {
        toast.error("Upgrade required: " + msg);
      } else {
        toast.error(msg);
      }
    } finally {
      setLoading(false);
    }
  };
  const hours = Array.from({
    length: 24
  }, (_, i) => i.toString().padStart(2, "0"));
  const minutes = Array.from({
    length: 60
  }, (_, i) => i.toString().padStart(2, "0"));
  const buttonStyle = `w-full bg-orange-500 text-zinc-950 font-bold rounded-lg py-3  hover:bg-orange-700 transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed`;
  return {
    navigate,
    handleSubmit,
    formData,
    handleInputChange,
    hours,
    minutes,
    loadingProblems,
    allProblems,
    selectedProblems,
    handleAddProblem,
    handleRemoveProblem,
    loading,
    buttonStyle,
    successData
  };
}
