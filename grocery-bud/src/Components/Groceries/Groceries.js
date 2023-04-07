import GroceryForm from "./GroceryForm/GroceryForm";
import GroceryList from "./GroceryList/GroceryList";
import styles from "./Groceries.module.css";
const Groceries = () => {
  return (
    <section>
      <h1 class="grocery-header">Grocery Bud</h1>
      <GroceryForm />
      <GroceryList />
    </section>
  );
};

export default Groceries;
