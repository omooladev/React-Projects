import ErrorModal from "../Components/UI/ErrorModal";
import GroceryList from "../Components/Groceries/GroceryList/GroceryList";
import GroceryForm from "../Components/Groceries/GroceryForm/GroceryForm";
import Button from "../Components/UI/Button";
import { useContext } from "react";
import { AuthContext } from "../store/auth-context";
const Layout = () => {
  const {
    items,
    message,
    showModal,
    onShowModal,
    onClearItems,
  } = useContext(AuthContext);
  return (
    <section className="container">
      {message.type === "success" && (
        <p id={"success"}>{message.name}</p>
      )}
      {showModal && message.type === "error" && (
        <ErrorModal
          title={message.name}
          onConfirm={() => onShowModal(false)}
        />
      )}
      <h1 id="grocery-header">Grocery Bud</h1>
      <GroceryForm />
      <GroceryList />
      {items.length > 0 && (
        <Button
          type="button"
          id="clear-button"
          onClick={onClearItems}
        >
          Clear Items
        </Button>
      )}
    </section>
  );
};

export default Layout;
