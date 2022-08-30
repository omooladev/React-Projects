import { useState, useEffect } from "react";
import GroceryForm from "./Components/GroceryForm/GroceryForm";

import "./App.css";
import ErrorModal from "./Components/UI/ErrorModal";
import GroceryList from "./Components/Groceries/GroceryList";
import getLocalStorageItems from "./Components/LocalStorageItems";
import Button from "./Components/UI/Button";

const App = () => {
  //*states
  const [items, setItems] = useState(
    getLocalStorageItems()
  );
  const [showModal, setShowModal] =
    useState(false);
  const [message, setMessage] = useState({
    type: "",
    name: "",
  });
  const [isEditing, setIsEditing] =
    useState(false);
  const [editInfo, setEditInfo] = useState({
    id: "",
    item: "",
  });
  //? functions
  //* get all the editing details of our item
  const isEditingHandler = (bool, id, item) => {
    setIsEditing(bool);
    setEditInfo((prevInfo) => {
      return { ...prevInfo, id, item };
    });
  };
  //* successfully edit an item
  const editItemHandler = (newItem, id) => {
    const newItems = items.map((item) => {
      if (item.id === id) {
        return { id, item: newItem };
      }
      return item;
    });
    setItems(newItems);
    const newMessage = {
      type: "success",
      name: "Edited Item successfully",
    };
    receiveMessageHandler(newMessage);
  };

  const getErrorHandler = (error) => {
    receiveMessageHandler(error);
  };
  //* get the item submitted and output it
  const getItemHandler = (item) => {
    setItems((prevItem) => {
      return [
        { id: Math.random(), item: item },
        ...prevItem,
      ];
    });
    const newMessage = {
      type: "success",
      name: `${item} added to grocery list`,
    };
    receiveMessageHandler(newMessage);
  };
  //* get and set new items after deleting an item
  const getFilteredItemsHandler = (
    filteredItems
  ) => {
    setItems(filteredItems);
  };

  const receiveMessageHandler = (newMessage) => {
    setMessage((prevMessage) => {
      return { ...prevMessage, ...newMessage };
    });
  };
  //* clear all the grocery items
  const clearItemsHandler = () => {
    setItems([]);
    const newMessage = {
      type: "success",
      name: "All items cleared successfully",
    };
    receiveMessageHandler(newMessage);
  };
  //* side effects
  useEffect(() => {
    if (message.type === "success") {
      const timeOut = setTimeout(() => {
        setMessage((prevMessage) => {
          return {
            ...prevMessage,
            type: "",
            name: "",
          };
        });
      }, 2500);
      return () => {
        clearTimeout(timeOut);
      };
    } else if (message.type === "error") {
      setShowModal(true);
      return;
    }
  }, [message]);
  useEffect(() => {
    localStorage.setItem(
      "grocery-items",
      JSON.stringify(items)
    );
  }, [items]);
  return (
    <section className="container">
      {message.type === "success" && (
        <p id={"success"}>{message.name}</p>
      )}
      {showModal && message.type === "error" && (
        <ErrorModal
          title={message.name}
          onConfirm={() => setShowModal(false)}
        />
      )}
      <h1 id="grocery-header">Grocery Bud</h1>
      <GroceryForm
        isEditing={isEditing}
        editInfo={editInfo}
        onGetError={getErrorHandler}
        onGetItem={getItemHandler}
        onEditItem={editItemHandler}
        onEditing={(bool) => setIsEditing(bool)}
      />
      <GroceryList
        items={items}
        onEditing={isEditingHandler}
        onGetFilteredItems={
          getFilteredItemsHandler
        }
        onReceiveMessage={receiveMessageHandler}
      />
      {items.length > 0 && (
        <Button
          type="button"
          id="clear-button"
          onClick={clearItemsHandler}
        >
          Clear Items
        </Button>
      )}
    </section>
  );
};

export default App;
