import {
  useReducer,
  useEffect,
  useContext,
  useCallback,
} from "react";
import FormControl from "../UI/FormControl";
import Button from "../UI/Button";
import styles from "./LoginForm.module.css";
import {
  formDefaultState,
  FormReducer,
} from "../../Reducer";
import { AuthContext } from "../../store/auth-context";
const LoginForm = () => {
  //* states
  const [formState, dispatchForm] = useReducer(
    FormReducer,
    formDefaultState
  );
  const changeEmailHandler = (event) => {
    const value = event.target.value;
    dispatchForm({
      type: "EMAIL_INPUT",
      value,
    });
  };

  const changePasswordHandler = (event) => {
    const value = event.target.value;
    dispatchForm({
      type: "PASSWORD_INPUT",
      value,
    });
  };
  const blurInputHandler = useCallback(
    (event) => {
      const inputType = event.target.type;
      if (inputType === "email") {
        dispatchForm({ type: "EMAIL_BLUR" });
      }
      if (inputType === "password") {
        dispatchForm({ type: "PASSWORD_BLUR" });
      }
    },
    []
  );

  //*validity
  const {
    emailIsValid,
    passwordIsValid,
    formIsValid,
  } = formState;

  //*context
  const authCtx = useContext(AuthContext);
  const submitFormHandler = (event) => {
    event.preventDefault();
    const loginDetails = {
      email: formState.emailValue,
      password: formState.passwordValue,
    };
    authCtx.onLogin(loginDetails);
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
    <form
      onSubmit={submitFormHandler}
      className={styles.form}
    >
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
          className={`${styles["form-control"]} ${
            emailIsValid ? "" : styles["invalid"]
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
          className={`${styles["form-control"]} ${
            passwordIsValid
              ? ""
              : styles["invalid"]
          }`}
        />
      </div>
      <div className={styles["form-actions"]}>
        <Button
          className={`${styles["login-button"]} ${
            formIsValid ? "" : styles["invalid"]
          }`}
          type="submit"
        >
          Login
        </Button>
      </div>
    </form>
  );
};

export default LoginForm;
