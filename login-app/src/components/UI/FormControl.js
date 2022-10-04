import React from "react";
import styles from "./FormControl.module.css";
const FormControl = (props) => {
  const { Input, Label, error, errorClassName } =
    props;
  const { child, properties } = Label;
  let label;

  if (error) {
    label = (
      <div className={errorClassName}>
        <label {...properties}>
          {child.label}
          <span> *</span>
        </label>
        <p>{error}</p>
      </div>
    );
  } else {
    label = (
      <label {...properties}>{child.label}</label>
    );
  }

  return (
    <section className={styles["form-control"]}>
      {label}
      <input {...Input} />
    </section>
  );
};

export default FormControl;
