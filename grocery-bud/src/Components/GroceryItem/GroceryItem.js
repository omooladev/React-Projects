//? import icons
import { FaEdit, FaTrash } from "react-icons/fa";
import styles from "./GroceryItem.module.css";
const GroceryItem = (props) => {
  const { items } = props;

  const deleteItemHandler = (id) => {
    props.onDelete(id);
  };
  const editItemHandler = (id, item) => {
    props.onEditing(true, id, item);
  };
  return (
    <ul className={styles["grocery-item"]}>
      {items.map((items) => {
        const { id, item } = items;
        return (
          <li key={id}>
            <p>{item}</p>
            <div
              className={
                styles["button-container"]
              }
            >
              <button
                type="button"
                onClick={() =>
                  editItemHandler(id, item)
                }
              >
                <FaEdit
                  className={styles["icon"]}
                  id={styles["edit-icon"]}
                />
              </button>
              <button
                type="button"
                onClick={() =>
                  deleteItemHandler(id)
                }
              >
                <FaTrash
                  className={styles["icon"]}
                  id={styles["delete-icon"]}
                />
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default GroceryItem;
