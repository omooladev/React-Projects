import GroceryForm from "./GroceryForm/GroceryForm";
import GroceryList from "./GroceryList/GroceryList";
import styles from "./Groceries.module.css";
import Reply from "../UI/Reply";
const Groceries = () => {
  return (
    <section className={styles.groceries_container}>
      <Reply />
      <h1 className={styles.grocery_header}>Grocery Bud</h1>
      <GroceryForm />
      <GroceryList />
    </section>
  );
};

export default Groceries;
