import { createContext, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const AppContext = createContext();

const AppContextProvider = (props) => {
  const currency = "$";

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [userData, setUserData] = useState(null);

  // Load user profile
  const loadUserProfileData = async () => {
    if (!token) return;

    try {
      const { data } = await axios.get(backendUrl + "/api/user/get-profile", {
        headers: { token },
      });

      if (data.success) {
        setUserData(data.userData);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Dummy payment feature
  const fakePay = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/user/fake-pay",
        { appointmentId },
        { headers: { token } }
      );

      if (data.success) {
        toast.success("Payment Successful!");
        loadUserProfileData(); // refresh appointments
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Payment failed");
    }
  };

  // Utility functions
  const calculateAge = (dob) => {
    const today = new Date();
    const birtDate = new Date(dob);
    return today.getFullYear() - birtDate.getFullYear();
  };

  const months = [
    "",
    "Jan","Feb","Mar","Apr","May","Jun",
    "Jul","Aug","Sep","Oct","Nov","Dec",
  ];

  const slotDateFormat = (slotDate) => {
    const dateArray = slotDate.split("_");
    return `${dateArray[0]} ${months[Number(dateArray[1])]} ${dateArray[2]}`;
  };

  // EXPORT ALL VALUES
  const value = {
    currency,
    calculateAge,
    slotDateFormat,

    backendUrl,
    token,
    setToken,

    userData,
    setUserData,
    loadUserProfileData,

    fakePay,
  };

  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
