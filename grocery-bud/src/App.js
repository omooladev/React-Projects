import "./App.css";
import {
  Route,
  Redirect,
  Switch,
} from "react-router-dom";
import React, { Suspense } from "react";

import AuthContextProvider from "./store/AuthContextProvider";
import LoadingSpinner from "./Components/UI/LoadingSpinner";
const Groceries = React.lazy(() =>
  import("./pages/Groceries")
);
const NotFound = React.lazy(() =>
  import("./pages/NotFound")
);

const App = () => {
  return (
    <AuthContextProvider>
      <Suspense
        fallback={
          <div className="centered">
            <LoadingSpinner />
          </div>
        }
      >
        <Switch>
          <Route path="/" exact>
            <Redirect to="/groceries" />
          </Route>
          <Route path="/groceries">
            <Groceries />
          </Route>
          <Route path="*">
            <NotFound />
          </Route>
        </Switch>
      </Suspense>
    </AuthContextProvider>
  );
};

export default App;
