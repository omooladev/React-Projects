import ReactDOM from "react-dom";
import styles from "./Modal.module.css";
const BackDrop = (props) => {
  return <div id={styles["backdrop"]}>olawole</div>;
};
const ModalOverlay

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
