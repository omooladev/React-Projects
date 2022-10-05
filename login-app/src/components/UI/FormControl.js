import React from "react";
import styles from "./FormControl.module.css";
const FormControl = (props) => {
  const {
    Input,
    Label,
    inputIsValid,
    errorName,
  } = props;
  const { child, properties } = Label;
  let label;

  if (errorName) {
    label = (
      <div className={styles["error"]}>
        <label {...properties}>
          {child.label}
          <span> *</span>
        </label>
        <p>{errorName}</p>
      </div>
    );
  } else {
    label = (
      <label {...properties}>{child.label}</label>
    );
  }

  return (
    <section
      className={`${styles["form-control"]} ${
        inputIsValid === null
          ? ""
          : inputIsValid
          ? ""
          : styles["invalid"]
      }`}
    >
      {label}
      <input {...Input} />
    </section>
  );
};

export default FormControl;
