import ContestForm from "../components/EditPrivateContest/ContestForm.jsx";
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { serverUrl } from "../../../api/axios.js";
import { unwrapList } from '../../problems/services/problemContracts';
import { FaArrowLeft, FaTrashAlt, FaSearch } from 'react-icons/fa';
const LoadingSpinner = () => <div className="flex items-center justify-center min-h-screen bg-zinc-950">
        <div className="w-20 h-20 border-8 border-t-transparent border-orange-600 rounded-full animate-spin "></div>
    </div>;
const ContestInput = ({
  id,
  name,
  label,
  value,
  onChange,
  type = "text",
  required = false,
  placeholder = ""
}) => <div className="w-full mb-5">
        <label htmlFor={id} className="block text-sm font-medium text-zinc-300 mb-1.5"> {label} </label>
        <input type={type} id={id} name={name || id} value={value} onChange={onChange} required={required} placeholder={placeholder} className={`w-full p-2.5 bg-zinc-950/60 text-white rounded-md border border-orange-600/30 focus:outline-none focus:border-orange-500/80  transition-all duration-300 text-sm ${type === 'date' ? "text-zinc-300" : ''}`} />
    </div>;
const ContestTextarea = ({
  id,
  name,
  label,
  value,
  onChange,
  rows = 4,
  required = false,
  placeholder = ""
}) => <div className="w-full mb-5">
        <label htmlFor={id} className="block text-sm font-medium text-zinc-300 mb-1.5"> {label} </label>
        <textarea id={id} name={name || id} value={value} onChange={onChange} required={required} placeholder={placeholder} rows={rows} className="w-full p-2.5 bg-zinc-950/60 text-white rounded-md border border-orange-600/30 focus:outline-none focus:border-orange-500/80  transition-all duration-300 text-sm resize-y font-mono" />
     </div>;
const ContestSelect = ({
  id,
  name,
  label,
  value,
  onChange,
  children,
  required = false
}) => <div className="w-full mb-5">
        <label htmlFor={id} className="block text-sm font-medium text-zinc-300 mb-1.5"> {label} </label>
        <select id={id} name={name || id} value={value} onChange={onChange} required={required} className="w-full p-2.5 bg-zinc-950/60 text-white rounded-md border border-orange-600/30 focus:outline-none focus:border-orange-500/80  transition-all duration-300 text-sm">
            {children}
        </select>
    </div>;
const ProblemSelector = ({
  allProblems,
  selectedProblems,
  onAdd,
  onRemove
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const filteredProblems = allProblems.filter(p => !selectedProblems.some(sp => sp._id === p._id) && p.title.toLowerCase().includes(searchTerm.toLowerCase()));
  return <div className="w-full mb-5">
            <label htmlFor="problem-search" className="block text-sm font-medium text-zinc-300 mb-1.5"> Select Problems </label>
            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><FaSearch className="text-zinc-500" size={12} /></div>
                <input type="text" id="problem-search" placeholder="Search problems..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} onFocus={() => setShowDropdown(true)} onBlur={() => setTimeout(() => setShowDropdown(false), 200)} className="w-full p-2.5 pl-9 bg-zinc-950/60 text-white rounded-md border border-orange-600/30 focus:outline-none focus:border-orange-500/80  transition-all duration-300 text-sm" />
                {showDropdown && <div className="absolute z-10 w-full mt-1 bg-zinc-950 border border-orange-700/60 rounded-lg  max-h-60 overflow-y-auto z-50">
                        {filteredProblems.length > 0 ? filteredProblems.map(prob => <button type="button" key={prob._id} onClick={() => {
          onAdd(prob);
          setSearchTerm('');
          setShowDropdown(false);
        }} className="w-full text-left px-4 py-2 text-sm text-zinc-300 hover:bg-orange-900/50 hover:text-orange-300 flex justify-between">
                                    <span>{prob.title}</span>
                                    <span className={`text-xs ${prob.difficulty === 'Easy' ? 'text-green-400' : prob.difficulty === 'Medium' ? 'text-yellow-400' : 'text-orange-400'}`}>
                                        {prob.difficulty}
                                    </span>
                                </button>) : <div className="px-4 py-2 text-sm text-zinc-500 italic">No matching problems found.</div>}
                    </div>}
            </div>
            <div className="mt-3 space-y-2">
                {selectedProblems.map((prob, index) => <div key={prob._id} className="flex items-center justify-between p-2 bg-zinc-950/50 border border-zinc-700/50 rounded-md">
                        <span className="text-sm text-white">{index + 1}. {prob.title}</span>
                        <button type="button" onClick={() => onRemove(prob._id)} className="text-orange-500 hover:text-orange-400" title="Remove"><FaTrashAlt /></button>
                    </div>)}
            </div>
        </div>;
};
const hours = Array.from({
  length: 24
}, (_, i) => i.toString().padStart(2, '0'));
const minutes = Array.from({
  length: 60
}, (_, i) => i.toString().padStart(2, '0'));
const formatDate = date => new Date(date).toISOString().split('T')[0];
const formatTime = date => new Date(date).toLocaleTimeString('en-US', {
  hour12: false,
  hour: '2-digit',
  minute: '2-digit'
});
function EditPrivateContest() {
  const {
    slug
  } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startDate: '',
    startTimeHour: '12',
    startTimeMinute: '00',
    endDate: '',
    endTimeHour: '14',
    endTimeMinute: '00'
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
        const contestRes = await axios.get(`${serverUrl}/api/contests/${slug}`, {
          withCredentials: true
        });
        const contest = contestRes.data.data ?? contestRes.data;
        if (new Date(contest.startTime) < new Date()) {
          toast.error("Contest has already started. Editing is locked.");
          navigate('/contests');
          return;
        }
        const problemsRes = await axios.get(`${serverUrl}/api/problems`, {
          withCredentials: true
        });
        const publicProblems = unwrapList(problemsRes);
        setFormData({
          title: contest.title,
          description: contest.description,
          startDate: formatDate(contest.startTime),
          startTimeHour: formatTime(contest.startTime).split(':')[0],
          startTimeMinute: formatTime(contest.startTime).split(':')[1],
          endDate: formatDate(contest.endTime),
          endTimeHour: formatTime(contest.endTime).split(':')[0],
          endTimeMinute: formatTime(contest.endTime).split(':')[1]
        });
        setAllProblems(publicProblems);
        setSelectedProblems(contest.problems.map(p => p.problem));
      } catch (err) {
        console.error(err);
        toast.error("Could not load contest details.");
        navigate('/contests');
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
  const handleAddProblem = problem => setSelectedProblems(prev => [...prev, problem]);
  const handleRemoveProblem = problemId => setSelectedProblems(prev => prev.filter(p => p._id !== problemId));
  const handleSubmit = async e => {
    e.preventDefault();
    setSaving(true);
    if (selectedProblems.length === 0) {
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
      problemIds: selectedProblems.map(p => p._id)
    };
    try {
      await axios.put(`${serverUrl}/api/contests/private/${slug}`, submissionData, {
        withCredentials: true
      });
      toast.success("Contest updated successfully!");
      navigate(`/contest/${slug}`);
    } catch (err) {
      console.error("Update Error:", err);
      toast.error(err.response?.data?.message || "Failed to update contest.");
    } finally {
      setSaving(false);
    }
  };
  const cardStyle = `bg-zinc-950 border border-orange-700/60 rounded-xl p-6 sm:p-8  mb-6`;
  const buttonStyle = `w-full bg-orange-500 text-zinc-950 font-bold rounded-lg py-3  hover:bg-orange-700 transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed`;
  if (loading) return <LoadingSpinner />;
  return <>
            
            <button onClick={() => navigate('/contests')} className="fixed top-24 left-4 z-40 text-orange-500 font-bold bg-zinc-950/80 px-4 py-2 rounded-full border border-orange-600/50 hover:text-orange-400 flex items-center gap-2 ">
                <FaArrowLeft /> <span className="hidden sm:inline">Back</span>
            </button>

            <ContestForm handleSubmit={handleSubmit} cardStyle={cardStyle} ContestInput={ContestInput} formData={formData} handleInputChange={handleInputChange} ContestTextarea={ContestTextarea} ContestSelect={ContestSelect} hours={hours} minutes={minutes} loadingProblems={loadingProblems} ProblemSelector={ProblemSelector} allProblems={allProblems} selectedProblems={selectedProblems} handleAddProblem={handleAddProblem} handleRemoveProblem={handleRemoveProblem} saving={saving} buttonStyle={buttonStyle} />
        </>;
}
export default EditPrivateContest;
