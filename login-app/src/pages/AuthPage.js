import React from "react";
import {
  Route,
  Switch,
  useRouteMatch,
} from "react-router-dom";

const Login = React.lazy(() =>
  import("../components/Login/Login")
);
const SignUp = React.lazy(() =>
  import("../components/SignUp/SignUp")
);
const AuthPage = () => {
  const match = useRouteMatch();
  return (
    <Switch>
      <Route path={`${match.path}/login`} exact>
        <Login />
      </Route>
      <Route path={`${match}/signup`} exact>
        <SignUp />
      </Route>
    </Switch>
  );
};

export default AuthPage;
