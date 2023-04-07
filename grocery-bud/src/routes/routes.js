import { Suspense } from "react";
import { Switch, Route } from "react-router-dom";
import SuspenseLoader from "../Components/Loaders/SuspenseLoader";
// import GroceriesPage from "../pages/Groceries";
import NotFoundPage from "../pages/NotFound";

const Routes = () => {
  return (
    <Suspense fallback={<SuspenseLoader />}>
      <Switch>
        <Route path="*">
          <NotFoundPage />
        </Route>
      </Switch>
    </Suspense>
  );
};

export default Routes;

// {
//   /* <Switch>
//         <Route path="/" exact>
//           <Redirect to="/groceries" />
//         </Route>
//         <Route path="/groceries">
//           <GroceriesPage />
//         </Route> */
// }
