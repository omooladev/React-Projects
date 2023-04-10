import { useState, useEffect, useContext, useCallback } from "react";
import { useHistory } from "react-router-dom";
import { AuthContext } from "../../../store/auth-context";
import ErrorPopUp from "../../UI/ErrorPopUp";
import { useDispatch, useSelector } from "react-redux";
import { appActions } from "../../../store/appStore";
import styles from "./GroceryForm.module.css";
import useFixedBody from "../../../hooks/useFixedBody";

const GroceryForm = () => {
  const bodyIsFixed = useSelector((state) => state.app.bodyIsFixed);
  useFixedBody(bodyIsFixed);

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

  const submitFormHandler = useCallback(
    (event) => {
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
    },
    [history, groceryItem, editInfo, isEditing, onEditItem, onEditing, onGetItem]
  );

  const onSetError = () => {
    setError("");
  };
  const dispatchAppHandler = useCallback(
    ({ bodyIsFixed }) => {
      dispatch(appActions.makeBodyFixed({ bodyIsFixed }));
    },
    [dispatch]
  );

  useEffect(() => {
    if (error) {
      return dispatchAppHandler({ bodyIsFixed: true });
    }
    dispatchAppHandler({ bodyIsFixed: false });
    return () => {};
  }, [error, dispatchAppHandler]);
  return (
    <form className={styles["grocery-form"]} onSubmit={submitFormHandler}>
      <ErrorPopUp error={error} onSetError={onSetError} />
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
