import GroceryForm from "./GroceryForm/GroceryForm";
import GroceryList from "./GroceryList/GroceryList";
import styles from "./Groceries.module.css";
import Reply from "../UI/Reply";
import {  useSelector } from "react-redux";
import GroceryItem from "./GroceryList/GroceryItem";


const Groceries = () => {
  const isEditing = useSelector((state) => state.items.isEditing);
  const editDetails = useSelector((state) => state.items.editDetails);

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
