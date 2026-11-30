import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import API from '../../../api/axios';
import { setUserData } from '../../../store/userSlice';
export default function useAuthActions() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const complete = data => {
    dispatch(setUserData(data));
    const destination = location.state?.from;
    navigate(typeof destination === 'string' && destination.startsWith('/') && !destination.startsWith('//') ? destination : '/practice', {
      replace: true
    });
    toast.success('Welcome to Ranbhoomi.');
  };
  const authenticate = async (endpoint, fields) => {
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      complete((await API.post(`/auth/${endpoint}`, fields, {
        timeout: 15000
      })).data);
    } catch (err) {
      setError(err.response?.data?.message || 'Couldn’t connect. Please try again.');
    } finally {
      setBusy(false);
    }
  };
  const google = async () => {
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      const [{
        signInWithPopup
      }, {
        auth,
        provider
      }] = await Promise.all([import('firebase/auth'), import('../../../../utils/firebase')]);
      const {
        user
      } = await signInWithPopup(auth, provider);
      const idToken = await user.getIdToken();
      complete((await API.post('/auth/googleauth', {
        idToken
      }, {
        timeout: 15000
      })).data);
    } catch (err) {
      if (err.code !== 'auth/popup-closed-by-user') setError(err.response?.data?.message || 'Google sign-in couldn’t complete. Please try again.');
    } finally {
      setBusy(false);
    }
  };
  return {
    busy,
    error,
    authenticate,
    google
  };
}
