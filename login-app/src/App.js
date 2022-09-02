import { useState } from "react";
import Home from "./components/Home/Home";
//* import statements
import "./App.css";
import Dashboard from "./components/Dashboard/Dashboard";
import { getLoggedIn } from "./localStorage.js";
const App = () => {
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

  return (
    <>
      <Home
        isLoggedIn={isLoggedIn}
        onLogin={loginHandler}
        onLogout={logoutHandler}
      />
      {isLoggedIn && <Dashboard />}
    </>
  );
};

export default App;
