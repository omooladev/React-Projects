// //? import icons
import { FaEdit, FaTrash } from "react-icons/fa";
import Button from "../UI/Button";
import styles from "./GroceryItem.module.css";
const GroceryItem = (props) => {
  const { id, item } = props;

  //   //* delete a particular item
  const deleteItemHandler = (id) => {
    props.onDeleteItem(id);
  };
  const editItemHandler = (id, item) => {
    props.onEdit(true, id, item);
  };
  return (
    <li className={styles["grocery-item"]}>
      <p>{item}</p>
      <div className={styles["button-container"]}>
        <Button
          type="button"
          onClick={() =>
            editItemHandler(id, item)
          }
        >
          <FaEdit
            className={styles["icon"]}
            id={styles["edit-icon"]}
          />
        </Button>
        <Button
          type="button"
          onClick={() => deleteItemHandler(id)}
        >
          <FaTrash
            className={styles["icon"]}
            id={styles["delete-icon"]}
          />
        </Button>
      </div>
    </li>
  );
};

export default GroceryItem;

/* <button
          type="button"
          //   onClick={() =>
          //     editItemHandler(id, item)
          //   }
        >
         
        </button>
        <button
          type="button"
          //   onClick={() => deleteItemHandler(id)}
        >
          
        </button> */
