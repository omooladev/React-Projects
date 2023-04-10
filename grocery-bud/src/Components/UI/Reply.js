import { useDispatch, useSelector } from "react-redux";
import styles from "./Reply.module.css";
import { useCallback, useEffect } from "react";
import { itemsActions } from "../../store/itemStore";
const Reply = () => {
  const dispatch = useDispatch();
  const { type, message } = useSelector((state) => state.items.reply);

  const resetReply = useCallback(() => {
    dispatch(
      itemsActions.onChangeReply({
        type: null,
        message: "",
      })
    );
  }, [dispatch]);
  useEffect(() => {
    if (message) {
      resetReply();
    }
  }, [message, resetReply]);
  return <>{type !== null && message && <p>{message}</p>}</>;
};

export default Reply;
