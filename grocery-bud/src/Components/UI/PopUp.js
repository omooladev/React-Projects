import { Fragment } from "react";
import ReactDOM from "react-dom";
import styles from "./PopUp.module.css";
import useFixedBody from "../../hooks/useFixedBody";
import { useSelector } from "react-redux";
const BackDrop = (props) => {
  return <section className={styles.backdrop} onClick={props.onClick}></section>;
};

const Modal = (props) => {
  return <section className={styles.modal}>{props.children}</section>;
};

const PopUp = (props) => {
  const bodyIsFixed = useSelector((state) => state.bodyIsFixed);
  useFixedBody(bodyIsFixed);

  const portalElement = document.getElementById("overlay");
  return (
    <Fragment>
      {ReactDOM.createPortal(<BackDrop onClick={props.onClick} />, portalElement)}
      {ReactDOM.createPortal(<Modal {...props} />, portalElement)}
    </Fragment>
  );
};

export default PopUp;
