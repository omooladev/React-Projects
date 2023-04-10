import { useSelector } from "react-redux";
import GroceryItem from "./GroceryItem";
import styles from "./GroceryList.module.css";
const GroceryList = () => {
  const groceryItems = useSelector((state) => state.items.groceryItems);

  return (
    <ul className={styles["grocery-list"]}>
      {groceryItems.map((groceryItem) => {
        return <GroceryItem key={groceryItem.id} {...groceryItem} />;
      })}
    </ul>
  );
};

export default GroceryList;
