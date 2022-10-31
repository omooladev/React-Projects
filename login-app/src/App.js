//* import statements
// import { useContext, Fragment } from "react";
// import { AuthContext } from "./store/auth-context";

import "./App.css";
// import Home from "./components/Home/Home";
// import Header from "./components/Header/Header";
// import Login from "./components/Login/Login";
// import SignUp from "./components/SignUp/SignUp";
import React, { Suspense } from "react";
import {
  Route,
  Switch,
  Redirect,
} from "react-router-dom";
import Layout from "./Layout/Layout";
import LoadingSpinner from "./components/UI/LoadingSpinner";
// import NotFound from "./pages/NotFound";

const AuthPage = React.lazy(() =>
  import("./pages/AuthPage")
);

const AccountPage = React.lazy(() =>
  import("./pages/AccountPage")
);
// const NotFound = React.lazy(() =>
//   import("./pages/NotFound")
// );

const App = () => {
  return (
    <>
      <Layout />
      <Suspense fallback={<LoadingSpinner />}>
        <Switch>
          <Route path="/" exact>
            <Redirect to="/auth" />
          </Route>
          <Route path="/auth">
            <AuthPage />
          </Route>
          <Route path="/account">
            <AccountPage />
          </Route>
          {/* <Route path="*">
          <NotFound />
        </Route> */}
        </Switch>
      </Suspense>
    </>
  );
};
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

export default App;
