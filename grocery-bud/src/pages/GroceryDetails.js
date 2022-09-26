import { useEffect } from "react";
import { useContext } from "react";
import { useParams } from "react-router-dom";
import GroceryForm from "../Components/Groceries/GroceryForm/GroceryForm";
import GroceryItem from "../Components/Groceries/GroceryList/GroceryItem";
import { AuthContext } from "../store/auth-context";

const GroceryDetails = () => {
  //0.046315693604284336
  const params = useParams();
  const { groceryID } = params;
  const { items, onIsEditing } =
    useContext(AuthContext);
  const item = items.find(
    (item) => item.id.toString() === groceryID
  );
  console.log(item);

  useEffect(() => {
    if (item) {
      onIsEditing(true, item.id, item.item);
    }
  }, [item, onIsEditing]);

  return (
    <>
      {item && <GroceryForm />}
      {item && <GroceryItem {...item} />}
      {!item && (
        <h3 className="details__not-found">
          No item found for this id
        </h3>
      )}
    </>
  );
};

export default GroceryDetails;
