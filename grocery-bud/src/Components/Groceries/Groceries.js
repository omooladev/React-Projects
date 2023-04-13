import GroceryForm from "./GroceryForm/GroceryForm";
import GroceryList from "./GroceryList/GroceryList";
import styles from "./Groceries.module.css";
import Reply from "../UI/Reply";
import { useDispatch, useSelector } from "react-redux";
import GroceryItem from "./GroceryList/GroceryItem";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { itemsActions } from "../../store/itemStore";

const Groceries = () => {
  const { groceryID } = useParams();
  const dispatch = useDispatch();
  const isEditing = useSelector((state) => state.items.isEditing);
  const editDetails = useSelector((state) => state.items.editDetails);

  useEffect(() => {
    if (!groceryID && isEditing) {
      dispatch(
        itemsActions.onEditing({ isEditing: false, editDetails: { id: null, itemName: null } })
      );
    }
  }, [groceryID, isEditing]);
  return (
    <section className={styles.groceries_container}>
      <Reply />
      <h1 className={styles.grocery_header}>Grocery Bud</h1>
      <GroceryForm />
      {isEditing && <GroceryItem {...editDetails} />}
      {!isEditing && <GroceryList />}
    </section>
  );
};

export default Groceries;
