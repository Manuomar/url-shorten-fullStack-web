import React, { useState, createContext } from "react";

export const LoginContext = createContext();

export const LoginProvider = ({ children }) => {
  const [islogin, setislogin] = useState(false);
const value = {
    islogin,
    setislogin
}
  return (
    <LoginContext.Provider value={value}>
      {children}
    </LoginContext.Provider>
  );
};
