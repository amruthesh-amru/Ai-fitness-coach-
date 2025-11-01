import { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [userDetails, setUserDetails] = useState(null);
  const [fitnessPlans, setFitnessPlans] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const savedPlan = localStorage.getItem("fitnessPlans");
    const savedDetails = localStorage.getItem("userDetails");
    if (savedPlan) {
      setFitnessPlans(JSON.parse(savedPlan));
    }
    if (savedDetails) {
      setUserDetails(JSON.parse(savedDetails));
    }
  }, []);

  useEffect(() => {
    if (fitnessPlans) {
      localStorage.setItem("fitnessPlans", JSON.stringify(fitnessPlans));
    }
  }, [fitnessPlans]);

  useEffect(() => {
    if (userDetails) {
      localStorage.setItem("userDetails", JSON.stringify(userDetails));
    }
  }, [userDetails]);

  const resetPlan = () => {
    setFitnessPlans(null);
    setUserDetails(null);
    localStorage.removeItem("fitnessPlans");
    localStorage.removeItem("userDetails");
  };

  return (
    <AppContext.Provider
      value={{
        userDetails,
        setUserDetails,
        fitnessPlans,
        setFitnessPlans,
        loading,
        setLoading,
        error,
        setError,
        resetPlan,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
