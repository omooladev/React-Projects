import { useHistory, useRouteMatch } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";
import styles from "./GroceryItem.module.css";
import { useDispatch, useSelector } from "react-redux";
import { itemsActions } from "../../../store/itemStore";
import { useCallback } from "react";
const GroceryItem = (props) => {
  const { id, itemName } = props;
  const groceryItems = useSelector((state) => state.items.groceryItems);
  const dispatch = useDispatch();
  const history = useHistory();
  const match = useRouteMatch();

  const deleteItemHandler = useCallback(
    (id) => {
      const filteredItems = groceryItems.filter((item) => {
        return item.id !== id;
      });
      dispatch(itemsActions.onDeleteGroceryItem(filteredItems));
      //* configure message
      const newMessage = {
        type: "success",
        name: "item deleted successfully",
      };
      // onReceiveMessage(newMessage);
    },
    [dispatch, groceryItems]
  );
  // const editItemHandler = (bool, id, item) => {
  //   onIsEditing(bool, id, item);
  //   history.push(`${match.url}/${id}`);
  // };
  return (
    <li className={styles["grocery_item"]}>
      <p>{itemName}</p>
      <div className={styles["button_container"]}>
        <button
          type="button"
          // onClick={() => editItemHandler(true, id, item)}
          disabled={false}
        >
          <FaEdit className={styles["icon"]} id={styles["edit-icon"]} />
        </button>
        <button type="button" onClick={() => deleteItemHandler(id)} disabled={false}>
          <FaTrash className={styles["icon"]} id={styles["delete-icon"]} />
        </button>
      </div>
    </li>
  );
};

export default GroceryItem;
