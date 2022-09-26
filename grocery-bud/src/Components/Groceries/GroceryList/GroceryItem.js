import {
  useHistory,
  useRouteMatch,
} from "react-router-dom";
import { useContext } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import { AuthContext } from "../../../store/auth-context";
import Button from "../../UI/Button";

import styles from "./GroceryItem.module.css";
const GroceryItem = (props) => {
  const { id, item } = props;
  const history = useHistory();
  const match = useRouteMatch();

  const {
    items,
    isEditing,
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
    history.push(`${match.url}/${id}`);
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
          disabled={isEditing ? true : false}
        >
          <FaEdit
            className={styles["icon"]}
            id={styles["edit-icon"]}
          />
        </Button>
        <Button
          type="button"
          onClick={() => deleteItemHandler(id)}
          disabled={isEditing ? true : false}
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
