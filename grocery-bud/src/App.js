import "./App.css";
import {
  Route,
  Redirect,
  Switch,
} from "react-router-dom";

import AuthContextProvider from "./store/AuthContextProvider";
import Groceries from "./pages/Groceries";
import NotFound from "./pages/NotFound";
const App = () => {
  return (
    <AuthContextProvider>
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
    </AuthContextProvider>
  );
};

export default App;
