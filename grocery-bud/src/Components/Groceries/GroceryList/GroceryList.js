import { useContext } from "react";

import { AuthContext } from "../../../store/auth-context";

import GroceryItem from "./GroceryItem";
import styles from "./GroceryList.module.css";
const GroceryList = () => {
  const { items } = useContext(AuthContext);

  return (
    <>
      <ul className={styles["grocery-list"]}>
        {items.map((items) => {
          const { id } = items;
          return (
            <GroceryItem key={id} {...items} />
          );
        })}
      </ul>
    </>
  );
};

export default GroceryList;
