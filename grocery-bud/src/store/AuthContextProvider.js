import { AuthContext } from "./auth-context";
import { useState, useEffect } from "react";
import getLocalStorageItems from "../data/LocalStorageItems";
import { useCallback } from "react";
const AuthContextProvider = (props) => {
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
  //   //* get all the editing details of our item
  const isEditingHandler = useCallback(
    (bool, id, item) => {
      setIsEditing(bool);
      setEditInfo((prevInfo) => {
        return { ...prevInfo, id, item };
      });
    },
    []
  );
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
    <AuthContext.Provider
      value={{
        items,
        showModal,
        isEditing,
        message,
        editInfo,
        onIsEditing: isEditingHandler,
        onShowModal: (bool) => {
          setShowModal(bool);
        },
        onEditing: (bool) => {
          setIsEditing(bool);
        },

        onEditItem: editItemHandler,
        onGetItem: getItemHandler,
        onGetError: getErrorHandler,
        onGetFilteredItems:
          getFilteredItemsHandler,
        onReceiveMessage: receiveMessageHandler,
        onClearItems: clearItemsHandler,
      }}
    >
      {props.children}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;
