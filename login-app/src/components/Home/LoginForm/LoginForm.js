import { useReducer, useEffect } from "react";
import { FormReducer } from "../../../Reducer";
import Button from "../../UI/Button";
import Card from "../../UI/Card";
import FormControl from "../../UI/FormControl";
import styles from "./LoginForm.module.css";

const defaultState = {
  emailValue: "",
  passwordValue: "",
  emailIsValid: null,
  passwordIsValid: null,
  formIsValid: null,
};
const LoginForm = (props) => {
  const [formState, dispatchForm] = useReducer(
    FormReducer,
    defaultState
  );
  const changeEmailHandler = (event) => {
    const value = event.target.value;
    dispatchForm({ type: "EMAIL_INPUT", value });
  };
  const changePasswordHandler = (event) => {
    const value = event.target.value;
    dispatchForm({
      type: "PASSWORD_INPUT",
      value,
    });
  };
  const blurInputHandler = (event) => {
    const inputType = event.target.type;
    if (inputType === "email") {
      dispatchForm({ type: "EMAIL_BLUR" });
    }
    if (inputType === "password") {
      dispatchForm({ type: "PASSWORD_BLUR" });
    }
  };

  const {
    emailIsValid,
    passwordIsValid,
    formIsValid,
  } = formState;

  const submitFormHandler = (event) => {
    event.preventDefault();
    const loginDetails = {
      email: formState.emailValue,
      password: formState.passwordValue,
    };
    props.onLogin(loginDetails);
  };

  useEffect(() => {
    const timeout = setTimeout(() => {
      dispatchForm({ type: "FORM_VALIDITY" });
    }, 500);
    return () => {
      clearTimeout(timeout);
    };
  }, [emailIsValid, passwordIsValid]);

  return (
    <Card className={styles["form-card"]}>
      <form onSubmit={submitFormHandler}>
        <div className={styles["form-controls"]}>
          <FormControl
            Input={{
              type: "email",
              id: "email",
              value: formState.emailValue,
              onChange: changeEmailHandler,
              onBlur: blurInputHandler,
            }}
            Label={{
              child: { label: "E-Mail" },
              properties: {
                htmlFor: "email",
              },
            }}
            className={`${
              styles["form-control"]
            } ${
              emailIsValid
                ? ""
                : styles["invalid"]
            }`}
          />
          <FormControl
            Input={{
              type: "password",
              id: "password",
              value: formState.passwordValue,
              onChange: changePasswordHandler,
              onBlur: blurInputHandler,
            }}
            Label={{
              child: { label: "Password" },
              properties: {
                htmlFor: "password",
              },
            }}
            className={`${
              styles["form-control"]
            } ${
              passwordIsValid
                ? ""
                : styles["invalid"]
            }`}
          />
        </div>
        <div className={styles["form-actions"]}>
          <Button
            className={`${
              styles["login-button"]
            } ${
              formIsValid ? "" : styles["invalid"]
            }`}
            type="submit"
          >
            Login
          </Button>
        </div>
      </form>
    </Card>
  );
};

export default LoginForm;
