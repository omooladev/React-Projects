import GroceryItem from "./GroceryItem";
import styles from "./GroceryList.module.css";
const GroceryList = (props) => {
  const { items } = props;
  const deleteItemHandler = (id) => {
    const filteredItem = items.filter((item) => {
      return item.id !== id;
    });
    props.onGetFilteredItems(filteredItem);
    //* configure message
    const newMessage = {
      type: "success",
      name: "item deleted successfully",
    };
    props.onReceiveMessage(newMessage);
  };
  const editItemHandler = (bool, id, item) => {
    props.onEditing(bool, id, item);
  };

  return (
    <ul className={styles["grocery-list"]}>
      {items.map((items) => {
        const { id } = items;
        return (
          <GroceryItem
            key={id}
            {...items}
            onDeleteItem={deleteItemHandler}
            onEdit={editItemHandler}
          />
        );
      })}
    </ul>
  );
};

export default GroceryList;
