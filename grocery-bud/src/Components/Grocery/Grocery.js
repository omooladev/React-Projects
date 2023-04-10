import { useSelector } from "react-redux";
import GroceryForm from "../Groceries/GroceryForm/GroceryForm";
import GroceryItem from "../Groceries/GroceryList/GroceryItem";
const Grocery = () => {
  const editDetails = useSelector((state) => state.items.editDetails);
  console.log(editDetails);

  return (
    <>
      {<GroceryForm />}
      {<GroceryItem />}
    </>
  );
};

export default Grocery;
