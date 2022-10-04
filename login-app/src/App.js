//* import statements
// import { useContext, Fragment } from "react";
// import { AuthContext } from "./store/auth-context";

import "./App.css";
// import Home from "./components/Home/Home";
// import Header from "./components/Header/Header";
// import Login from "./components/Login/Login";
// import SignUp from "./components/SignUp/SignUp";
import React from "react";
import {
  Route,
  Switch,
  Redirect,
} from "react-router-dom";
import Layout from "./Layout/Layout";

const AuthPage = React.lazy(() =>
  import("./pages/AuthPage")
);

const App = () => {
  return (
    <>
      <Layout />
      <Switch>
        <Route path="/" exact>
          <Redirect to="/auth" />
        </Route>
        <Route path="/auth">
          <AuthPage />
        </Route>
      </Switch>
    </>
  );
  // <Fragment>
  //   <Header />
  //   {appCtx.isLoggedIn && <Home />}
  //   {!appCtx.isLoggedIn && !appCtx.toSignUp && (
  //     <Login />
  //   )}
  //   {!appCtx.isLoggedIn && appCtx.toSignUp && (
  //     <SignUp />
  //   )}
  // </Fragment>
};

export default App;
