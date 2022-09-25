// //? import icons
import { useContext } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import { AuthContext } from "../../../store/auth-context";
import Button from "../../UI/Button";

import styles from "./GroceryItem.module.css";
const GroceryItem = (props) => {
  const { id, item } = props;

  const {
    items,
    onGetFilteredItems,
    onReceiveMessage,
    onIsEditing,
  } = useContext(AuthContext);

  const deleteItemHandler = (id) => {
    const filteredItem = items.filter((item) => {
      return item.id !== id;
    });
    onGetFilteredItems(filteredItem);
    //* configure message
    const newMessage = {
      type: "success",
      name: "item deleted successfully",
    };
    onReceiveMessage(newMessage);
  };
  const editItemHandler = (bool, id, item) => {
    onIsEditing(bool, id, item);
  };
  return (
    <li className={styles["grocery-item"]}>
      <p>{item}</p>
      <div className={styles["button-container"]}>
        <Button
          type="button"
          onClick={() =>
            editItemHandler(true, id, item)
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
