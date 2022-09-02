//* import statements
import { useContext, Fragment } from "react";
import { AuthContext } from "./store/auth-context";

import "./App.css";
import Home from "./components/Home/Home";
import Header from "./components/Header/Header";
import Login from "./components/Login/Login";

const App = () => {
  const ctx = useContext(AuthContext);

  return (
    <Fragment>
      <Header />
      {!ctx.isLoggedIn && <Login />}
      {ctx.isLoggedIn && <Home />}
    </Fragment>
  );
};

export default App;
