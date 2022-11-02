import React, {
  useContext,
  useEffect,
  useState,
} from "react";
import useInput from "../../hooks/useInput";
import Button from "../UI/Button";
import Card from "../UI/Card";
import FormControl from "../UI/FormControl";
import styles from "./ChangePassword.module.css";
import { AuthContext } from "../../store/auth-context";
import LoadingSpinner1 from "../UI/LoadingSpinner1";
const ChangePassword = () => {
  const {
    isLoading,
    onResetPassword,
    showNavigation,
    ToggleNavigationHandler,
  } = useContext(AuthContext);
  const [error, setError] = useState("");

  const {
    inputState: passwordState,
    changeInputHandler: changePassword,
    validateInput: validatePassword,
  } = useInput();

  const {
    value: passwordValue,
    isValid: passwordIsValid,
    errorName: passwordErrorName,
  } = passwordState;
  const focusFormHandler = () => {
    if (showNavigation) {
      return ToggleNavigationHandler();
    }
    if (error) {
      setError("");
    }
  };
  const resetPasswordHandler = async (event) => {
    event.preventDefault();
    if (passwordValue.trim().length === 0) {
      setError("Please provide a password");
    }
    if (passwordIsValid) {
      const Response = await onResetPassword(
        passwordValue
      );
      
      const { error } = Response || ""; //* check if an error occurred
      if (error) {
        setError(error);
      } else {
        setError("password changed successfully");
      }
    
    }
  };

  useEffect(() => {
    const timeOut = setTimeout(() => {
      validatePassword({
        value: passwordValue,
        type: "text password",
      });
    }, 500);
    return () => {
      clearTimeout(timeOut);
    };
  }, [validatePassword, passwordValue]);

  return (
    <Card className={styles.password_card}>
      <h2>Create a new password</h2>
      <form
        className={styles.form}
        onSubmit={resetPasswordHandler}
        onFocus={focusFormHandler}
      >
        <FormControl
          Input={{
            type: "password",
            id: "password",
            placeholder: "at least 8 characters",
            onChange: changePassword,
          }}
          Label={{
            child: {
              label: "Password",
            },
            properties: {
              htmlFor: "password",
            },
          }}
          errorName={passwordErrorName}
          inputIsValid={passwordIsValid}
        />
        {error && (
          <p className="error">{error}</p>
        )}
        <section className={styles.form_actions}>
          {isLoading && (
            <div className={`${styles.loader} `}>
              <LoadingSpinner1 />
            </div>
          )}
          <Button
            disabled={isLoading ? "disabled" : ""}
            className={styles.reset_password}
          >
            Reset Password
          </Button>
        </section>
      </form>
    </Card>
  );
};

export default React.memo(ChangePassword);
