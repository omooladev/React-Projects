import React, { useState } from "react";
import { getLoggedIn } from "../localStorage";
export const AuthContext = React.createContext({
  isLoggedIn: false,
  onLogin: () => {},
  onLogout: () => {},
});

const AuthContextProvider = (props) => {
  //*states

  const [isLoggedIn, setIsLoggedIn] =
    useState(getLoggedIn);
  //* functions
  const loginHandler = () => {
    localStorage.setItem("isLoggedIn", true);
    setIsLoggedIn(true);
  };
  const logoutHandler = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
  };
  //*default value
  const value = {
    isLoggedIn,
    onLogin: loginHandler,
    onLogout: logoutHandler,
  };
  return (
    <AuthContext.Provider value={value}>
      {props.children}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;
