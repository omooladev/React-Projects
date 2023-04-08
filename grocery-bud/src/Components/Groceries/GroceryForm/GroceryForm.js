import { useState, useEffect, useContext } from "react";
import { useHistory } from "react-router-dom";
import { AuthContext } from "../../../store/auth-context";
//? import statements
import styles from "./GroceryForm.module.css";
import ErrorPopUp from "../../UI/ErrorPopUp";
import { useDispatch } from "react-redux";
import { appActions } from "../../../store/app";

const GroceryForm = () => {
  const dispatch = useDispatch();
  const history = useHistory();

  const { isEditing, editInfo, onGetItem, onEditItem, onEditing } = useContext(AuthContext);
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
      setGroceryItem(editInfo.groceryItem);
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
        setGroceryItem("");
        onGetItem(groceryItem);
      }
    } else {
      onEditItem(groceryItem, editInfo.id);
      setGroceryItem("");
      onEditing(false);
      history.push("/groceries");
    }
  };

  useEffect(() => {
    if (error) {
      dispatch(appActions.makeBodyFixed({ bodyIsFixed: true }));
    }
  }, [error, dispatch]);

  return (
    <form className={styles["grocery-form"]} onSubmit={submitFormHandler}>
      {error && <ErrorPopUp />}
      <div className={styles["form-control"]}>
        <input
          type="text"
          placeholder="e.g eggs"
          value={groceryItem}
          onChange={changeItemHandler}
        />
      </div>

      <div className={styles["form-action"]}>
        <button type="submit">{isEditing ? "Edit" : "Submit"}</button>
      </div>
    </form>
  );
};

export default GroceryForm;
