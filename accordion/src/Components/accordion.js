import {
  AiOutlineMinus,
  AiOutlinePlus,
} from "react-icons/ai";
import { useState } from "react";
//? styles
import styles from "./accordion.module.css";

const Accordion = (props) => {
  const { title, info } = props;
  const [Info, showInfo] = useState(false);

  const toggleInfoHandler = () => {
    showInfo((prev) => {
      return !prev;
    });
  };
  return (
    <div className={styles["accordion"]}>
      <div className={styles["question-header"]}>
        <h3>{title}</h3>
        <button
          type="button"
          onClick={toggleInfoHandler}
        >
          {!Info && (
            <AiOutlinePlus
              className={styles["icons"]}
            />
          )}
          {Info && (
            <AiOutlineMinus
              className={styles["icons"]}
            />
          )}
        </button>
      </div>
      {!Info ? (
        <p></p>
      ) : (
        <p id={styles["info"]}>{info}</p>
      )}
    </div>
  );
};

export default Accordion;
