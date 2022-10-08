import React, { useState } from "react";
import styles from "./FormControl.module.css";
import {
  FaEyeSlash,
  FaEye,
} from "react-icons/fa";
import Button from "./Button";
const FormControl = (props) => {
  const [showPassword, setShowPassword] =
    useState(false);
  const {
    Input,
    Label,
    inputIsValid,
    errorName,
  } = props;
  const { child, properties } = Label;
  let label;

  const TogglePasswordHandler = () => {
    setShowPassword((prevState) => {
      return !prevState;
    });
  };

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
      {Input.type !== "password" && (
        <input {...Input} />
      )}
      {Input.type === "password" && (
        <div
          className={styles["password_container"]}
        >
          <input
            {...Input}
            type={
              showPassword ? "text" : "password"
            }
          />
          <Button
            onClick={TogglePasswordHandler}
            type="button"
          >
            {showPassword && (
              <FaEye className={styles["icon"]} />
            )}
            {!showPassword && (
              <FaEyeSlash
                className={styles["icon"]}
              />
            )}
          </Button>
        </div>
      )}
    </section>
  );
};

export default FormControl;
