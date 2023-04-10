import GroceryForm from "./GroceryForm/GroceryForm";
import GroceryList from "./GroceryList/GroceryList";
import styles from "./Groceries.module.css";
const Groceries = () => {
  return (
    <section className={styles.groceries_container}>
      
      <h1 className={styles.grocery_header}>Grocery Bud</h1>
      <GroceryForm />
      <GroceryList />
    </section>
  );
};

export default Groceries;
