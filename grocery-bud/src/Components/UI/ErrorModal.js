import ReactDOM from "react-dom";
import styles from "./ErrorModal.module.css";
const BackDrop = (props) => {
  return (
    <div id={styles["backdrop"]}>olawole</div>
  );
};

const ErrorModal = (props) => {
  return (
    <>
      {ReactDOM.createPortal(
        <BackDrop />,
        document.getElementById("backdrop")
      )}
    </>
  );
};

export default ErrorModal;
