import React, { createContext, useContext, useState } from "react";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  // restore from localStorage 
  const [registeredUser, setRegisteredUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("registeredUser")) || null;
    } catch {
      return null;
    }
  });

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });

  const [userInput, setUserInputState] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("userInput")) || {};
    } catch {
      return {};
    }
  });

  const setRegistered = (data) => {
    setRegisteredUser(data);
    localStorage.setItem("registeredUser", JSON.stringify(data));
  };

  const login = (data) => {
    setUser(data);
    localStorage.setItem("user", JSON.stringify(data));
    
    localStorage.setItem("lastPath", "/home");
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
   
    localStorage.setItem("lastPath", "/login");
  };

  const setUserData = (data) => {
    setUserInputState(data);
    localStorage.setItem("userInput", JSON.stringify(data));

    localStorage.setItem("lastPath", "/dashboard");
  };

  return (
    <UserContext.Provider
      value={{
        registeredUser,
        user,
        userInput,
        setRegistered,
        login,
        logout,
        setUserData,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
export default UserContext;