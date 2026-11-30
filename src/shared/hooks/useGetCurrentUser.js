import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUserData } from "../../store/userSlice.js";
import API from "../../api/axios.js";
const useGetCurrentUser = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const result = await API.get(`/user/getcurrentuser`, {
          timeout: 15000
        });
        dispatch(setUserData(result.data));
      } catch (error) {
        dispatch(setUserData(null));
        if (error.response?.status !== 401) {
          console.error("Error fetching user:", error);
        }
      }
    };
    fetchUser();
  }, [dispatch]);
};
export default useGetCurrentUser;
