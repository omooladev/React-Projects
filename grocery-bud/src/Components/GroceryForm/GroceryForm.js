import { useState, useEffect } from "react";
//? import statments
import styles from "./GroceryForm.module.css";

const GroceryForm = (props) => {
  const { isEditing, editInfo } = props;
  const [item, setItem] = useState("");

  const changeItemHandler = (event) => {
    const item = event.target.value;
    setItem(item);
  };
  useEffect(() => {
    if (isEditing) {
      setItem(editInfo.item);
    }
  }, [editInfo, isEditing]);

  const submitFormHandler = (event) => {
    event.preventDefault();
    if (!isEditing) {
      if (item.trim().length === 0) {
        const error = {
          type: "error",
          name: "please provide a value",
        };
        props.getError(error);
      } else {
        setItem("");
        props.getItem(item);
      }
    } else {
      props.onEditItem(item, editInfo.id);
      setItem("");
      props.onEditing(false);
    }
  };
  return (
    <form
      className={styles["grocery-form"]}
      onSubmit={submitFormHandler}
    >
      <div className={styles["form-controls"]}>
        <input
          type="text"
          placeholder="e.g eggs"
          value={item}
          onChange={changeItemHandler}
        />
      </div>
      <div className={styles["form-action"]}>
        <button type="submit">
          {isEditing ? "Edit" : "Submit"}
        </button>
      </div>
    </form>
  );
};

export default GroceryForm;
