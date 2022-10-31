import {
  useRouteMatch,
  Switch,
  Route,
} from "react-router-dom";
import Account from "../components/Account/Account";
import ChangePassword from "../components/Account/ChangePassword";

const AccountPage = () => {
  const match = useRouteMatch();
  return (
    <Switch>
      <Route path={match.url} exact>
        <Account revealProfile={false} />;
      </Route>
      <Route path={`${match.url}/profile`} exact>
        <Account revealProfile={true} />;
      </Route>
      <Route
        path={`${match.url}/profile/change-password`}
        exact
      >
        <ChangePassword />
      </Route>
    </Switch>
  );
};

export default AccountPage;
