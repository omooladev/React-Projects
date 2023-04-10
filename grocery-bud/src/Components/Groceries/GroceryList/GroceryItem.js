import { useHistory, useRouteMatch } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";
import styles from "./GroceryItem.module.css";
const GroceryItem = (props) => {
  const { id, itemName } = props;
  const history = useHistory();
  const match = useRouteMatch();

  // const {
  //   items,
  //   isEditing,
  //   onGetFilteredItems,
  //   onReceiveMessage,
  //   onIsEditing,
  // } = useContext(AuthContext);

  // const deleteItemHandler = (id) => {
  //   const filteredItem = items.filter((item) => {
  //     return item.id !== id;
  //   });
  //   onGetFilteredItems(filteredItem);
  //   //* configure message
  //   const newMessage = {
  //     type: "success",
  //     name: "item deleted successfully",
  //   };
  //   onReceiveMessage(newMessage);
  // };
  // const editItemHandler = (bool, id, item) => {
  //   onIsEditing(bool, id, item);
  //   history.push(`${match.url}/${id}`);
  // };
  return (
    <li className={styles["grocery-item"]}>
      <p>{itemName}</p>
      <div className={styles["button-container"]}>
        <button
          type="button"
          // onClick={() => editItemHandler(true, id, item)}
          disabled={false}
        >
          <FaEdit className={styles["icon"]} id={styles["edit-icon"]} />
        </button>
        <button
          type="button"
          // onClick={() => deleteItemHandler(id)}
          disabled={false}
        >
          <FaTrash className={styles["icon"]} id={styles["delete-icon"]} />
        </button>
      </div>
    </li>
  );
};

export default GroceryItem;
