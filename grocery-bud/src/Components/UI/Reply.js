import { useSelector } from "react-redux";
import styles from "./Reply.module.css";
const Reply = () => {
  const reply = useSelector((state) => state.items.reply);
  console.log(Reply);
  return;
};

export default Reply;
