import { useContext } from "react";
import {
  Route,
  useRouteMatch,
} from "react-router-dom";
import Layout from "../layout/Layout";
import { AuthContext } from "../store/auth-context";
import Button from "../Components/UI/Button";
import GroceryList from "../Components/Groceries/GroceryList/GroceryList";
import GroceryDetails from "./GroceryDetails";
import GroceryForm from "../Components/Groceries/GroceryForm/GroceryForm";
const Groceries = () => {
  const match = useRouteMatch();
  const { items, onClearItems } =
    useContext(AuthContext);
  return (
    <section className="container">
      <Layout />
      <Route path={match.url} exact>
        <GroceryForm />
        <GroceryList />
      </Route>
      <Route path={`${match.url}/:groceryID`}>
        <GroceryDetails />
      </Route>
      <Route path={match.url} exact>
        {items.length > 0 && (
          <Button
            type="button"
            id="clear-button"
            onClick={onClearItems}
          >
            Clear Items
          </Button>
        )}
      </Route>
    </section>
  );
};

export default Groceries;
