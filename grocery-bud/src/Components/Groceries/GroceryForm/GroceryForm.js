import {
  useState,
  useEffect,
  useContext,
} from "react";
import { useHistory } from "react-router-dom";
import { AuthContext } from "../../../store/auth-context";

import Button from "../../UI/Button";
import Input from "../../UI/Input";
//? import statements
import styles from "./GroceryForm.module.css";

const GroceryForm = () => {
  const history = useHistory();

  const {
    isEditing,
    editInfo,
    onGetError,
    onGetItem,
    onEditItem,
    onEditing,
  } = useContext(AuthContext);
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
        onGetError(error);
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
