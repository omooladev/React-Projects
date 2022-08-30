import { useState, useEffect } from "react";
import GroceryForm from "./Components/GroceryForm/GroceryForm";
import GroceryItem from "./Components/GroceryItem/GroceryItem";
import "./App.css";
import ErrorModal from "./Components/UI/ErrorModal";
const getLocalStorage = () => {
  let items = localStorage.getItem(
    "grocery-items"
  );
  if (items) {
    items = JSON.parse(items);

    return items;
  }

  return [];
};
const App = () => {
  const [showModal, setShowModal] =
    useState(false);
  const [message, setMessage] = useState({
    type: "",
    name: "",
  });
  const [isEditing, setIsEditing] =
    useState(false);
  const [items, setItems] = useState(
    getLocalStorage()
  );
  const [editInfo, setEditInfo] = useState({
    id: "",
    item: "",
  });
  const isEditingHandler = (bool, id, item) => {
    setIsEditing(bool);
    setEditInfo((prevInfo) => {
      return { ...prevInfo, id, item };
    });
  };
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
    setMessage((prevMessage) => {
      return { ...prevMessage, ...newMessage };
    });
  };

  const getErrorHandler = (error) => {
    setMessage((prevMessage) => {
      return { ...prevMessage, ...error };
    });
  };
  const getItemHandler = (item) => {
    setItems((prevItem) => {
      return [
        { id: Math.random(), item: item },
        ...prevItem,
      ];
    });
  };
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
  // const deleteItemHandler = (id) => {
  //   const newItem = items.filter((item) => {
  //     return item.id !== id;
  //   });
  //   setItems(newItem);
  //   const newMessage = {
  //     type: "success",
  //     name: "item deleted successfully",
  //   };
  //   setMessage((prevMessage) => {
  //     return { ...prevMessage, ...newMessage };
  //   });
  // };

  const clearItemsHandler = () => {
    setItems([]);
    const newMessage = {
      type: "success",
      name: "All items cleared successfully",
    };
    setMessage((prevMessage) => {
      return { ...prevMessage, ...newMessage };
    });
  };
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
      {message &&
        message.name.trim().length > 1 &&
        message.type === "success" && (
          <p id={"success"}>{message.name}</p>
        )}
      {showModal &&
        message &&
        message.name.trim().length > 1 &&
        message.type === "error" && (
          <ErrorModal
            title={message.name}
            onConfirm={() => setShowModal(false)}
          />
        )}

      <h1 id="grocery-header">Grocery Bud</h1>
      <GroceryForm
        getError={getErrorHandler}
        getItem={getItemHandler}
        isEditing={isEditing}
        editInfo={editInfo}
        onEditItem={editItemHandler}
        onEditing={(bool) => setIsEditing(bool)}
      />
      <GroceryItem
        items={items}
        // onDelete={deleteItemHandler}
        onEditing={isEditingHandler}
        onGetFilteredItems={
          getFilteredItemsHandler
        }
        onReceiveMessage={receiveMessageHandler}
      />
      {items.length > 0 && (
        <button
          type="button"
          id="clear-button"
          onClick={clearItemsHandler}
        >
          Clear Items
        </button>
      )}
    </section>
  );
};

export default App;
