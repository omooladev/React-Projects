import React from "react";
import {
  Redirect,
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
  // console.log(match);
  return (
    <Switch>
      <Route path={match.path} exact>
        <Redirect to={`${match.path}/login`} />
      </Route>
      <Route path={`${match.path}/login`}>
        <Login />
      </Route>
      <Route path={`${match.path}/signup`}>
        <SignUp />
      </Route>
    </Switch>
  );
};

export default AuthPage;
