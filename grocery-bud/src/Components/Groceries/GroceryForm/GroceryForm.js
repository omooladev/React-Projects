import { useState, useEffect, useContext } from "react";
import { useHistory } from "react-router-dom";
import { AuthContext } from "../../../store/auth-context";

import Button from "../../UI/Button";
//? import statements
import styles from "./GroceryForm.module.css";

const GroceryForm = () => {
  const history = useHistory();

  const { isEditing, editInfo, onGetError, onGetItem, onEditItem, onEditing } =
    useContext(AuthContext);
  //* states
  const [groceryItem, setGroceryItem] = useState("");
  const [error, setError] = useState("");

  // functions
  const changeItemHandler = (event) => {
    const groceryItem = event.target.value;
    setGroceryItem((prevItem) => {
      return groceryItem;
    });
  };
  useEffect(() => {
    if (isEditing) {
      setItem(editInfo.item);
    }
  }, [editInfo, isEditing]);

  const submitFormHandler = (event) => {
    event.preventDefault();
    if (!isEditing) {
      if (groceryItem.trim().length === 0) {
        setError((prevError) => {
          return "please provide a value";
        });
      } else {
        setItem("");
        onGetItem(item);
      }
    } else {
      onEditItem(item, editInfo.id);
      setItem("");
      onEditing(false);
      history.push("/groceries");
    }
  };
  return (
    <form className={styles["grocery-form"]} onSubmit={submitFormHandler}>
      <div className={styles["form-control"]}>
        <input type="text" placeholder="e.g eggs" value={item} onChange={changeItemHandler} />
      </div>

      <div className={styles["form-action"]}>
        <button type="submit">{isEditing ? "Edit" : "Submit"}</button>
      </div>
    </form>
  );
};

export default GroceryForm;
