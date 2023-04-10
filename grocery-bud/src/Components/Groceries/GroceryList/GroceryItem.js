import { useCallback } from "react";
import { useHistory, useRouteMatch } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaEdit, FaTrash } from "react-icons/fa";
import { itemsActions } from "../../../store/itemStore";

import styles from "./GroceryItem.module.css";
const GroceryItem = (props) => {
  const { id, itemName } = props;
  const groceryItems = useSelector((state) => state.items.groceryItems);
  const isEditing = useSelector((state) => state.items.isEditing);
  const dispatch = useDispatch();
  const history = useHistory();
  const match = useRouteMatch();

  const deleteItemHandler = useCallback(
    (id) => {
      const filteredItems = groceryItems.filter((groceryItem) => {
        return groceryItem.id !== id;
      });
      dispatch(itemsActions.onDeleteGroceryItem(filteredItems));

      dispatch(
        itemsActions.onChangeReply({
          type: "success",
          message: "item deleted successfully",
        })
      );
    },
    [dispatch, groceryItems]
  );
  const editItemHandler = useCallback(
    (id, itemName) => {
      dispatch(itemsActions.onEditing({ id, itemName }));
      // history.push(`${match.url}/${id}`);
    },
    [dispatch]
  );
  return (
    <li className={styles["grocery_item"]}>
      <p>{itemName}</p>
      <div className={styles["button_container"]}>
        <button type="button" onClick={() => editItemHandler(id, itemName)} disabled={isEditing}>
          <FaEdit className={styles["icon"]} id={styles["edit-icon"]} />
        </button>
        <button type="button" onClick={() => deleteItemHandler(id)} disabled={isEditing}>
          <FaTrash className={styles["icon"]} id={styles["delete-icon"]} />
        </button>
      </div>
    </li>
  );
};

export default GroceryItem;
