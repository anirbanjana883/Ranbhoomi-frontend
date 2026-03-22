import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";
import API from "../api/axios";

const useGetCurrentUser = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const result = await API.get(`/user/getcurrentuser`);
        
        dispatch(setUserData(result.data));
      } catch (error) {
        if (error.response?.status === 401) {
          dispatch(setUserData(null)); // User is guest, this is normal
        } else {
          console.error("Error fetching user:", error);
        }
      }
    };

    fetchUser();
  }, [dispatch]);
};

export default useGetCurrentUser;