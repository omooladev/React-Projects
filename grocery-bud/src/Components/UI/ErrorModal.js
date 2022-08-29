import ReactDOM from "react-dom";
import styles from "./ErrorModal.module.css";
const BackDrop = (props) => {
  return (
    <div
      id={styles["backdrop"]}
      onClick={props.onConfirm}
    ></div>
  );
};
const ModalOverlay = (props) => {
  return (
    <div id={styles["modal-overlay"]}>
      <h2>{props.title}</h2>
      <button
        type="button"
        onClick={props.onConfirm}
      >
        ok
      </button>
    </div>
  );
};

const ErrorModal = (props) => {
  const { title, onConfirm } = props;
  return (
    <>
      {ReactDOM.createPortal(
        <BackDrop onConfirm={onConfirm} />,
        document.getElementById("backdrop")
      )}
      {ReactDOM.createPortal(
        <ModalOverlay
          title={title}
          onConfirm={onConfirm}
        />,
        document.getElementById("modal-overlay")
      )}
    </>
  );
};

export default ErrorModal;
