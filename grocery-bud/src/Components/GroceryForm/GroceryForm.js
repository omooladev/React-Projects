import { useState, useEffect } from "react";
import Button from "../UI/Button";
import Input from "../UI/Input";
//? import statements
import styles from "./GroceryForm.module.css";

const GroceryForm = (props) => {
  const { isEditing, editInfo } = props;
  //* states
  const [item, setItem] = useState("");

  // functions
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
        props.onGetError(error);
      } else {
        setItem("");
        props.onGetItem(item);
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
        <Input
          type="text"
          placeholder="e.g eggs"
          value={item}
          onChange={changeItemHandler}
          className={styles["input"]}
        />
      </div>
      <div className={styles["form-action"]}>
        <Button type="submit">
          {isEditing ? "Edit" : "Submit"}
        </Button>
      </div>
    </form>
  );
};

export default GroceryForm;
