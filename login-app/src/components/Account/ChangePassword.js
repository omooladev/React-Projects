import { useEffect } from "react";
import useInput from "../../hooks/useInput";
import Button from "../UI/Button";
import Card from "../UI/Card";
import FormControl from "../UI/FormControl";
import styles from "./ChangePassword.module.css";

const ChangePassword = () => {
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
  const resetPasswordHandler = (event) => {
    event.preventDefault();
    if (passwordIsValid) {
      //TODO send request to change password here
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
        <p>reply here</p>
        <Button className={styles.reset_password}>
          Reset Password
        </Button>
      </form>
    </Card>
  );
};

export default ChangePassword;
