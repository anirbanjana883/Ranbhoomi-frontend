import { useState, useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { serverUrl } from "../../../api/axios.js";
import { setUserData } from "../../../store/userSlice.js";
import { FaArrowLeft, FaUpload } from 'react-icons/fa';
const ContestInput = ({
  id,
  label,
  value,
  onChange,
  type = "text"
}) => <div className="w-full mb-5"> 
        <label htmlFor={id} className="block text-base font-medium text-orange-400 mb-1.5
                       ">
            {label}
        </label>
        <input type={type} id={id} name={id} value={value} onChange={onChange} className="w-full p-2.5 bg-zinc-950/60 text-white rounded-md
                       border border-orange-600/30
                       focus:outline-none focus:border-orange-500/80
                       
                       transition-all duration-300 text-base
                       " />
    </div>;
const ContestTextarea = ({
  id,
  label,
  value,
  onChange
}) => <div className="w-full mb-5"> 
        <label htmlFor={id} className="block text-base font-medium text-orange-400 mb-1.5
                       ">
            {label}
        </label>
        <textarea id={id} name={id} rows="4" value={value} onChange={onChange} className="w-full p-2.5 bg-zinc-950/60 text-white rounded-md
                       border border-orange-600/30
                       focus:outline-none focus:border-orange-500/80
                       
                       transition-all duration-300 text-base resize-none
                       " />
    </div>;
function EditProfile() {
  const {
    userData
  } = useSelector(state => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    description: '',
    github: '',
    linkedin: ''
  });
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);
  useEffect(() => {
    if (userData) {
      setFormData({
        name: userData.name || '',
        username: userData.username || '',
        description: userData.description || '',
        github: userData.github || '',
        linkedin: userData.linkedin || ''
      });
      setPhotoPreview(userData.photoUrl || `https://api.dicebear.com/8.x/lorelei/svg?seed=${userData.username}`);
    }
  }, [userData]);
  const handleChange = e => {
    const {
      name,
      value
    } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const handleFileChange = e => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error("File size exceeds 5MB limit.");
        return;
      }
      setPhotoFile(file);
      setPhotoPreview(URL.createObjectURL(file));
    }
  };
  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    const data = new FormData();
    data.append('name', formData.name);
    data.append('username', formData.username);
    data.append('description', formData.description);
    data.append('github', formData.github);
    data.append('linkedin', formData.linkedin);
    if (photoFile) {
      data.append('photoUrl', photoFile);
    }
    try {
      const res = await axios.put(`${serverUrl}/api/user/updateprofile`, data, {
        withCredentials: true
      });
      dispatch(setUserData(res.data));
      toast.success("Profile updated successfully!");
      navigate(`/profile/${res.data.username}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update profile.");
    } finally {
      setLoading(false);
    }
  };
  return <>
            
            <button onClick={() => navigate(-1)} className="fixed top-24 left-6 z-40 flex items-center gap-2 bg-zinc-950/80 
                           border border-orange-600/30 
                           text-orange-500 font-bold rounded-full py-2 px-4 text-sm
                           transition-all duration-300 transform
                           hover:border-orange-600/70 
                           hover:text-orange-400 hover:scale-105">
                <FaArrowLeft />
                Back
            </button>

            
            <div className="min-h-screen text-zinc-300 pt-28 px-4 bg-zinc-950 pb-20"> 

                <div className="max-w-2xl mx-auto"> 
                    
                    <div className="bg-zinc-950 border border-orange-600/30
                                    
                                    hover:border-orange-600/60 
                                    rounded-xl p-6 sm:p-8 transition-all duration-300"> 

                        <h1 className="text-3xl font-bold text-white text-center mb-6 "> 
                            Edit Your Profile
                        </h1>

                        <form onSubmit={handleSubmit}>
                            
                            <div className="flex flex-col items-center gap-3 mb-6"> 
                                <img src={photoPreview || `https://api.dicebear.com/8.x/lorelei/svg?seed=${formData.username || 'default'}`} alt="Profile Preview" className="w-28 h-28 rounded-full border-4 border-orange-500 object-cover
                                               " />
                                <input type="file" accept="image/png, image/jpeg, image/jpg, image/webp" onChange={handleFileChange} ref={fileInputRef} hidden />
                                <button type="button" onClick={() => fileInputRef.current.click()} className="flex items-center gap-2 bg-transparent border border-orange-600/50 text-orange-500
                                               font-semibold rounded-lg py-1.5 px-3 text-sm
                                               
                                               transition-all duration-300 transform
                                               hover:bg-orange-600/10 hover:border-orange-600/80
                                               hover:text-orange-400  hover:scale-105">
                                    <FaUpload />
                                    Change Photo
                                </button>
                            </div>

                            
                            <ContestInput id="name" label="Name" value={formData.name} onChange={handleChange} />
                            <ContestInput id="username" label="Username" value={formData.username} onChange={handleChange} />
                            <ContestTextarea id="description" label="Description / Bio" value={formData.description} onChange={handleChange} />
                            <ContestInput id="github" label="GitHub URL" value={formData.github} onChange={handleChange} />
                            <ContestInput id="linkedin" label="LinkedIn URL" value={formData.linkedin} onChange={handleChange} />

                            
                            <button type="submit" disabled={loading} className="w-full mt-4 bg-orange-500 text-zinc-950 font-bold rounded-lg py-2.5 px-5 text-base\r\n                                           \r\n                                           transition-all duration-300 transform\r\n                                           hover:bg-orange-700  hover:scale-[1.02]\r\n                                           disabled:bg-zinc-700/50 disabled:text-zinc-500 -none\r\n                                           disabled:cursor-not-allowed disabled:scale-100">
                                {loading ? 'Saving...' : 'Save Changes'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </>;
}
export default EditProfile;
